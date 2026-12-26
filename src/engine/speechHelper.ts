import { getLangMeta, type LangCode } from '../data/langMeta';

type SpeechListener = (activeId: string | null) => void;
type VoicesListener = (voices: SpeechSynthesisVoice[]) => void;

let activeSpeechId: string | null = null;
let speechRunToken = 0;
const speechListeners = new Set<SpeechListener>();
const voiceListeners = new Set<VoicesListener>();
let voicesHookAttached = false;

function notifySpeech(id: string | null): void {
  activeSpeechId = id;
  speechListeners.forEach((fn) => fn(id));
}

export function subscribeActiveSpeech(listener: SpeechListener): () => void {
  speechListeners.add(listener);
  listener(activeSpeechId);
  return () => {
    speechListeners.delete(listener);
  };
}

export function getAvailableVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  try {
    return window.speechSynthesis.getVoices();
  } catch {
    return [];
  }
}

export function subscribeVoicesChanged(listener: VoicesListener): () => void {
  voiceListeners.add(listener);
  if (typeof window !== 'undefined' && 'speechSynthesis' in window && !voicesHookAttached) {
    voicesHookAttached = true;
    const synth = window.speechSynthesis;
    const emit = () => {
      const list = synth.getVoices();
      voiceListeners.forEach((fn) => fn(list));
    };
    synth.addEventListener?.('voiceschanged', emit);
    if (!synth.onvoiceschanged) {
      synth.onvoiceschanged = emit;
    }
  }
  return () => {
    voiceListeners.delete(listener);
  };
}

export interface VoiceLike {
  name: string;
  lang: string;
  localService?: boolean;
}

const QUALITY_PATTERN = /(natural|neural|google|microsoft)/i;
const FEMALE_WARM_PATTERN =
  /(female|woman|meera|aditi|kavya|heera|kalpana|priya|shruti|pallavi|swara|tanishaa|lekha|veena|vani|samantha|neerja|sapna|aarti|ananya|divya|kiran|raveena|sangeeta|nisha|sonia)/i;

export function getSpeechTagForAnyLang(lang: string): string {
  if (lang === 'or') return 'or-IN';
  return getLangMeta(lang as LangCode).speechLang;
}

/**
 * Pure, testable sentence-boundary chunker for both browser speechSynthesis
 * and cloud TTS so long text plays smoothly without mid-sentence cutoffs.
 */
export function splitSpeechTextChunks(text: string, maxLen = 450): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const sentences = cleaned.match(/[^.।?!]+[.।?!]*/g) ?? [cleaned];
  const chunks: string[] = [];
  let current = '';

  const pushWords = (part: string) => {
    const words = part.trim().split(/\s+/);
    let buf = '';
    for (const w of words) {
      if (!w) continue;
      if (w.length > maxLen) {
        if (buf) {
          chunks.push(buf);
          buf = '';
        }
        for (let i = 0; i < w.length; i += maxLen) {
          chunks.push(w.slice(i, i + maxLen));
        }
        continue;
      }
      const next = buf ? `${buf} ${w}` : w;
      if (next.length > maxLen) {
        chunks.push(buf);
        buf = w;
      } else {
        buf = next;
      }
    }
    if (buf) chunks.push(buf);
  };

  for (const raw of sentences) {
    const sentence = raw.trim();
    if (!sentence) continue;
    if (sentence.length > maxLen) {
      if (current) {
        chunks.push(current);
        current = '';
      }
      const clauses = sentence.match(/[^,;]+[,;]*/g) ?? [sentence];
      for (const rawClause of clauses) {
        const clause = rawClause.trim();
        if (!clause) continue;
        if (clause.length > maxLen) {
          if (current) {
            chunks.push(current);
            current = '';
          }
          pushWords(clause);
        } else {
          const next = current ? `${current} ${clause}` : clause;
          if (next.length > maxLen) {
            chunks.push(current);
            current = clause;
          } else {
            current = next;
          }
        }
      }
      continue;
    }

    const candidate = current ? `${current} ${sentence}` : sentence;
    if (candidate.length > maxLen) {
      chunks.push(current);
      current = sentence;
    } else {
      current = candidate;
    }
  }

  if (current) chunks.push(current);
  return chunks;
}

/**
 * Pure, testable voice selector prioritizing natural/neural/Google/Microsoft
 * and warm female Indian voices matching the requested regional language.
 */
export function pickBestVoice<T extends VoiceLike>(voices: T[], lang: LangCode | string): T | null {
  if (!voices.length) return null;
  const exactTag = getSpeechTagForAnyLang(lang).toLowerCase();
  const prefix = lang.toLowerCase();

  const candidates = voices.filter((v) => {
    const vLang = v.lang.toLowerCase().replace('_', '-');
    return vLang === exactTag || vLang.startsWith(`${prefix}-`) || vLang === prefix;
  });

  if (candidates.length === 0) return null;

  candidates.sort((a, b) => {
    const score = (v: T): number => {
      let s = 0;
      const vLang = v.lang.toLowerCase().replace('_', '-');
      if (vLang === exactTag) s += 30;
      if (vLang.includes('-in')) s += 10;
      if (QUALITY_PATTERN.test(v.name)) s += 50;
      if (/natural|neural/i.test(v.name)) s += 20;
      if (FEMALE_WARM_PATTERN.test(v.name)) s += 15;
      if (v.localService) s += 5;
      return s;
    };
    return score(b) - score(a);
  });

  return candidates[0];
}

export type SpeakOutcome = 'started' | 'no-voice' | 'unsupported';

export function speakText(
  idOrText: string,
  textOrLang: string,
  langOrOnStart?: LangCode | string | (() => void),
  maybeOnEnd?: () => void
): SpeakOutcome {
  // Support both new signature (id, text, lang) and legacy (text, lang, onStart, onEnd)
  const isNewCall = typeof langOrOnStart === 'string' && !maybeOnEnd;

  const speechId = isNewCall ? idOrText : 'legacy';
  const text = isNewCall ? textOrLang : idOrText;
  const lang = (isNewCall ? langOrOnStart : textOrLang) as string;
  const onStart = isNewCall ? undefined : (langOrOnStart as (() => void) | undefined);
  const onEnd = isNewCall ? undefined : maybeOnEnd;

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    notifySpeech(null);
    onEnd?.();
    return 'unsupported';
  }

  const synth = window.speechSynthesis;
  speechRunToken += 1;
  const myToken = speechRunToken;
  try {
    synth.cancel();
  } catch {
    // Ignore cancel errors on older engines
  }

  const voices = getAvailableVoices();
  const bestVoice = pickBestVoice(voices, lang);
  const targetLocale = bestVoice?.lang || getSpeechTagForAnyLang(lang);
  const chunks = splitSpeechTextChunks(text, 240);

  if (chunks.length === 0) {
    notifySpeech(null);
    onEnd?.();
    return 'started';
  }

  // Always speak via window.speechSynthesis when available (never bail with 'no-voice'
  // so users can hear audio immediately even when OS voice metadata doesn't advertise the locale).
  notifySpeech(speechId);
  let idx = 0;

  const speakNext = () => {
    if (speechRunToken !== myToken) return;
    if (idx >= chunks.length) {
      if (activeSpeechId === speechId) notifySpeech(null);
      onEnd?.();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(chunks[idx]);
    idx += 1;
    utterance.lang = targetLocale;
    if (bestVoice) {
      utterance.voice = bestVoice;
    }
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      if (speechRunToken !== myToken) return;
      notifySpeech(speechId);
      if (idx === 1) onStart?.();
    };
    utterance.onend = () => {
      if (speechRunToken !== myToken) return;
      speakNext();
    };
    utterance.onerror = () => {
      if (speechRunToken !== myToken) return;
      // Stop cleanly on fatal error rather than looping
      if (activeSpeechId === speechId) notifySpeech(null);
      onEnd?.();
    };

    try {
      synth.speak(utterance);
    } catch {
      if (activeSpeechId === speechId) notifySpeech(null);
      onEnd?.();
    }
  };

  speakNext();
  return 'started';
}

export function stopSpeaking(): void {
  speechRunToken += 1;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancel errors
    }
  }
  notifySpeech(null);
}

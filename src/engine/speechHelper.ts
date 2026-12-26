import { getLangMeta, type LangCode } from '../data/langMeta';

type SpeechListener = (activeId: string | null) => void;
type VoicesListener = (voices: SpeechSynthesisVoice[]) => void;

let activeSpeechId: string | null = null;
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
    // Fallback assignment for older browsers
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

function getSpeechTagForAnyLang(lang: string): string {
  if (lang === 'or') return 'or-IN';
  return getLangMeta(lang as LangCode).speechLang;
}

/**
 * Pure, testable voice selector prioritizing natural/neural/Google/Microsoft voices
 * that match the requested regional language (exact locale first, then prefix).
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
  const isNewCall =
    typeof langOrOnStart === 'string' && !maybeOnEnd;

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
  synth.cancel();

  const voices = getAvailableVoices();
  const bestVoice = pickBestVoice(voices, lang);

  // If voices are loaded and no matching voice exists for this regional language, report clearly
  if (voices.length > 0 && !bestVoice && lang !== 'en') {
    notifySpeech(null);
    onEnd?.();
    return 'no-voice';
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = bestVoice?.lang || getSpeechTagForAnyLang(lang);
  if (bestVoice) {
    utterance.voice = bestVoice;
  }
  utterance.rate = 0.92;
  utterance.pitch = 1.0;

  utterance.onstart = () => {
    notifySpeech(speechId);
    onStart?.();
  };
  utterance.onend = () => {
    if (activeSpeechId === speechId) notifySpeech(null);
    onEnd?.();
  };
  utterance.onerror = () => {
    if (activeSpeechId === speechId) notifySpeech(null);
    onEnd?.();
  };

  notifySpeech(speechId);
  synth.speak(utterance);
  return 'started';
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  notifySpeech(null);
}

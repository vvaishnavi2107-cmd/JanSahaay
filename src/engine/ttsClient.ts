import type { LangCode } from '../data/langMeta';
import { getVoicePortalPhrase } from '../data/voiceScripts';
import { getCachedTtsAudio, putCachedTtsAudio } from '../db';
import {
  speakText,
  stopSpeaking,
  subscribeActiveSpeech,
  type SpeakOutcome,
} from './speechHelper';

export interface TtsAudioEntry {
  audioChunks: string[];
  mimeType: string;
}

const MAX_MEMORY_ENTRIES = 30;
const TTS_FETCH_TIMEOUT_MS = 14000;
const memoryCache = new Map<string, TtsAudioEntry>();

type IdListener = (id: string | null) => void;

let activeTtsId: string | null = null;
let loadingTtsId: string | null = null;
let pausedTtsId: string | null = null;
let activeAudio: HTMLAudioElement | null = null;
let speechActiveId: string | null = null;
let requestToken = 0;

const activeListeners = new Set<IdListener>();
const loadingListeners = new Set<IdListener>();
const pausedListeners = new Set<IdListener>();
let speechBridgeReady = false;

const RUPEE_WORD: Record<string, string> = {
  en: 'rupees ',
  hi: 'रुपये ',
  or: 'ଟଙ୍କା ',
  kn: 'ರೂಪಾಯಿ ',
  te: 'రూపాయలు ',
  ta: 'ரூபாய் ',
  mr: 'रुपये ',
  bn: 'টাকা ',
  gu: 'રૂપિયા ',
  ml: 'രൂപ ',
  pa: 'ਰੁਪਏ ',
};

const OR_WORD: Record<string, string> = {
  en: ' or ',
  hi: ' या ',
  or: ' କିମ୍ବା ',
  kn: ' ಅಥವಾ ',
  te: ' లేదా ',
  ta: ' அல்லது ',
  mr: ' किंवा ',
  bn: ' অথবা ',
  gu: ' અથવા ',
  ml: ' അല്ലെങ്കിൽ ',
  pa: ' ਜਾਂ ',
};

const PERCENT_WORD: Record<string, string> = {
  en: ' percent',
  hi: ' प्रतिशत',
  or: ' ପ୍ରତିଶତ',
  kn: ' ಶೇಕಡಾ',
  te: ' శాతం',
  ta: ' சதவீதம்',
  mr: ' टक्के',
  bn: ' শতাংশ',
  gu: ' ટકા',
  ml: ' ശതമാനം',
  pa: ' ਪ੍ਰਤੀਸ਼ਤ',
};

const TO_WORD: Record<string, string> = {
  en: ' to ',
  hi: ' से ',
  or: ' ରୁ ',
  kn: ' ರಿಂದ ',
  te: ' నుండి ',
  ta: ' முதல் ',
  mr: ' ते ',
  bn: ' থেকে ',
  gu: ' થી ',
  ml: ' മുതൽ ',
  pa: ' ਤੋਂ ',
};

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function notifyActive(): void {
  const combined = activeTtsId ?? speechActiveId;
  activeListeners.forEach((fn) => fn(combined));
}

function notifyLoading(id: string | null): void {
  loadingTtsId = id;
  loadingListeners.forEach((fn) => fn(id));
}

function notifyPaused(id: string | null): void {
  pausedTtsId = id;
  pausedListeners.forEach((fn) => fn(id));
}

function ensureSpeechBridge(): void {
  if (speechBridgeReady) return;
  speechBridgeReady = true;
  subscribeActiveSpeech((id) => {
    speechActiveId = id;
    if (!id) notifyPaused(null);
    notifyActive();
  });
}

export function subscribeActiveAudio(listener: IdListener): () => void {
  ensureSpeechBridge();
  activeListeners.add(listener);
  listener(activeTtsId ?? speechActiveId);
  return () => {
    activeListeners.delete(listener);
  };
}

export function subscribeLoadingAudio(listener: IdListener): () => void {
  loadingListeners.add(listener);
  listener(loadingTtsId);
  return () => {
    loadingListeners.delete(listener);
  };
}

export function subscribePausedAudio(listener: IdListener): () => void {
  pausedListeners.add(listener);
  listener(pausedTtsId);
  return () => {
    pausedListeners.delete(listener);
  };
}

export function pauseConversational(): void {
  const current = activeTtsId ?? speechActiveId;
  if (!current) return;
  if (activeAudio) {
    try {
      activeAudio.pause();
      notifyPaused(current);
    } catch {
      // Ignore pause errors
    }
    return;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.pause();
      notifyPaused(current);
    } catch {
      // Ignore pause errors
    }
  }
}

export function resumeConversational(): void {
  if (activeAudio) {
    try {
      void activeAudio.play();
      notifyPaused(null);
    } catch {
      // Ignore resume errors
    }
    return;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.resume();
      notifyPaused(null);
    } catch {
      // Ignore resume errors
    }
  }
}

function speakableDate(yearStr: string, monthStr: string, dayStr: string, lang: string): string {
  const day = Number(dayStr);
  const month = Number(monthStr);
  if (!Number.isFinite(day) || !Number.isFinite(month) || month < 1 || month > 12 || day < 1 || day > 31) {
    return `${dayStr} ${monthStr} ${yearStr}`;
  }
  if (lang === 'en') {
    return `${day} ${MONTH_NAMES[month - 1]} ${yearStr}`;
  }
  return `${day}/${month}/${yearStr}`;
}

/**
 * Reformats UI copy into warm, natural spoken phrasing.
 * Removes URLs, bare .gov.in/.nic.in domains, markdown symbols, dashes, arrows,
 * and pronounces currency, percentages, and dates naturally.
 */
export function formatConversationalText(text: string, lang: LangCode | string): string {
  const rupee = RUPEE_WORD[lang] ?? 'rupees ';
  const orWord = OR_WORD[lang] ?? ' or ';
  const percentWord = PERCENT_WORD[lang] ?? ' percent';
  const toWord = TO_WORD[lang] ?? ' to ';
  const portalPhrase = getVoicePortalPhrase(lang);

  let out = text
    // Replace full URLs and www links with localized "the official portal"
    .replace(/https?:\/\/\S+/gi, portalPhrase)
    .replace(/\bwww\.\S+/gi, portalPhrase)
    // Replace bare Indian government/civic domains so TTS never spells letters/dots
    .replace(/\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:gov\.in|nic\.in|org\.in)\b(?:\/\S*)?/gi, portalPhrase)
    // Strip markdown formatting chars and symbols
    .replace(/[`*_#~^<>[\]{}]+/g, '')
    // Make ISO dates (2025-04-12) and DD/MM/YYYY dates easier to speak
    .replace(/\b(\d{4})-(\d{2})-(\d{2})\b/g, (_, y, m, d) => speakableDate(y, m, d, lang))
    .replace(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g, (_, d, m, y) => speakableDate(y, m, d, lang))
    // Make ₹ ranges sound conversational
    .replace(/₹\s*(\d[\d,]*)\s*[–—-]\s*₹?\s*(\d[\d,]*)/g, `${rupee}$1${toWord}$2`)
    .replace(/₹\s*(\d[\d,]*)/g, `${rupee}$1`)
    .replace(/₹/g, rupee)
    // Make percentages conversational
    .replace(/(\d+(?:\.\d+)?)\s*%/g, `$1${percentWord}`)
    // Turn numeric ranges like 60–79 into "60 to 79"
    .replace(/(\d+)\s*[–—]\s*(\d+)/g, `$1${toWord}$2`)
    // Turn bullets, em/en dashes, middle dots, pipes, and arrows into natural pauses
    .replace(/[↗↑↓→➜▸•·|–—]+/g, ', ')
    // Turn slashes between words into localized "or"
    .replace(/([^\s\d/])\/([^\s\d/])/g, `$1${orWord}$2`)
    // Gentle expansion of common abbreviations for smoother English pronunciation
    .replace(/\be-?KYC\b/gi, lang === 'en' ? 'e K Y C' : 'e-KYC')
    .replace(/\bIFSC\b/g, lang === 'en' ? 'I F S C' : 'IFSC')
    // Collapse repeated commas/punctuation and whitespace
    .replace(/\s*,\s*(?:,\s*)+/g, ', ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.!?;:।])/g, '$1')
    .replace(/^[\s,]+|[\s,]+$/g, '')
    .trim();

  if (out.length > 1500) {
    out = out.slice(0, 1500);
  }
  return out;
}

function setMemoryEntry(key: string, entry: TtsAudioEntry): void {
  if (memoryCache.has(key)) {
    memoryCache.delete(key);
  }
  memoryCache.set(key, entry);
  if (memoryCache.size > MAX_MEMORY_ENTRIES) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey) memoryCache.delete(oldestKey);
  }
}

function serializeChunksForDb(chunks: string[]): string {
  return chunks.length === 1 ? chunks[0] : JSON.stringify(chunks);
}

function parseChunksFromDb(raw: string): string[] {
  if (!raw) return [];
  if (raw.startsWith('[')) {
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        return parsed.filter((item): item is string => typeof item === 'string' && item.length > 0);
      }
    } catch {
      return [];
    }
  }
  return [raw];
}

async function computeCacheKey(lang: string, text: string): Promise<string> {
  const input = `v2:${lang}:${text}`;
  try {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // Fallback deterministic key if subtle crypto is unavailable
  }
  return `v2_${lang}_${text.length}_${text.slice(0, 48)}`;
}

export function stopConversational(): void {
  requestToken += 1;
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.src = '';
    } catch {
      // Ignore audio teardown errors
    }
    activeAudio = null;
  }
  activeTtsId = null;
  notifyPaused(null);
  notifyLoading(null);
  stopSpeaking();
  notifyActive();
}

export type ConversationalSpeakResult =
  | { status: 'started'; provider: 'sarvam' | 'gemini' | 'browser' }
  | { status: 'cancelled' }
  | { status: 'no-voice' | 'unsupported' };

async function playBase64AudioChunks(
  id: string,
  entry: TtsAudioEntry,
  myToken: number
): Promise<boolean> {
  if (typeof Audio === 'undefined' || entry.audioChunks.length === 0) return false;

  return new Promise<boolean>((resolve) => {
    let idx = 0;
    let resolvedStarted = false;

    const finishStarted = (ok: boolean) => {
      if (!resolvedStarted) {
        resolvedStarted = true;
        resolve(ok);
      }
    };

    const playChunk = () => {
      if (requestToken !== myToken) {
        finishStarted(false);
        return;
      }
      if (idx >= entry.audioChunks.length) {
        activeAudio = null;
        activeTtsId = null;
        notifyPaused(null);
        notifyActive();
        finishStarted(true);
        return;
      }

      const chunkBase64 = entry.audioChunks[idx];
      idx += 1;

      try {
        const audio = new Audio(`data:${entry.mimeType};base64,${chunkBase64}`);
        activeAudio = audio;
        activeTtsId = id;
        notifyLoading(null);
        notifyActive();

        audio.onended = () => {
          if (requestToken === myToken) {
            playChunk();
          }
        };
        audio.onerror = () => {
          if (requestToken === myToken) {
            activeAudio = null;
            activeTtsId = null;
            notifyPaused(null);
            notifyActive();
          }
          finishStarted(false);
        };

        const playPromise = audio.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              if (requestToken !== myToken) {
                audio.pause();
                finishStarted(false);
                return;
              }
              finishStarted(true);
            })
            .catch(() => {
              if (requestToken === myToken) {
                activeAudio = null;
                activeTtsId = null;
                notifyPaused(null);
                notifyActive();
              }
              finishStarted(false);
            });
        } else {
          finishStarted(true);
        }
      } catch {
        finishStarted(false);
      }
    };

    playChunk();
  });
}

function runBrowserFallback(
  id: string,
  formattedText: string,
  lang: LangCode | string
): ConversationalSpeakResult {
  notifyLoading(null);
  const outcome: SpeakOutcome = speakText(id, formattedText, lang as LangCode);
  if (outcome === 'started') {
    return { status: 'started', provider: 'browser' };
  }
  return { status: outcome };
}

/**
 * Plays natural regional-language audio via `/api/tts` (Sarvam Bulbul TTS with Gemini TTS fallback),
 * cached in memory & IndexedDB. Automatically falls back to the browser's `window.speechSynthesis`
 * if offline, timed out, returning 503, or errored.
 */
export async function speakConversational(
  id: string,
  text: string,
  lang: LangCode | string
): Promise<ConversationalSpeakResult> {
  ensureSpeechBridge();
  stopConversational();

  const myToken = requestToken;
  const formatted = formatConversationalText(text, lang);
  if (!formatted) {
    return { status: 'cancelled' };
  }

  // Offline? Go straight to local browser speech synthesis without waiting on network.
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return runBrowserFallback(id, formatted, lang);
  }

  notifyLoading(id);

  try {
    const cacheKey = await computeCacheKey(lang, formatted);
    if (requestToken !== myToken) return { status: 'cancelled' };

    let entry = memoryCache.get(cacheKey) ?? null;
    if (!entry) {
      const dbEntry = await getCachedTtsAudio(cacheKey);
      if (dbEntry) {
        const chunks = parseChunksFromDb(dbEntry.audioBase64);
        if (chunks.length > 0) {
          entry = { audioChunks: chunks, mimeType: dbEntry.mimeType };
          setMemoryEntry(cacheKey, entry);
        }
      }
    }

    let entryProvider: 'sarvam' | 'gemini' = 'gemini';
    if (!entry) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), TTS_FETCH_TIMEOUT_MS);

      try {
        const resp = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: formatted, lang }),
          signal: controller.signal,
        });

        if (requestToken !== myToken) return { status: 'cancelled' };

        if (resp.ok) {
          const data = (await resp.json()) as {
            audioBase64?: unknown;
            audioChunks?: unknown;
            mimeType?: unknown;
            provider?: unknown;
            fallback?: boolean;
          };

          const chunks = Array.isArray(data.audioChunks)
            ? data.audioChunks.filter(
                (item): item is string => typeof item === 'string' && item.length > 0
              )
            : typeof data.audioBase64 === 'string' && data.audioBase64.length > 0
            ? [data.audioBase64]
            : [];

          if (!data.fallback && chunks.length > 0) {
            entryProvider = data.provider === 'sarvam' ? 'sarvam' : 'gemini';
            entry = {
              audioChunks: chunks,
              mimeType: typeof data.mimeType === 'string' ? data.mimeType : 'audio/wav',
            };
            setMemoryEntry(cacheKey, entry);
            void putCachedTtsAudio(cacheKey, serializeChunksForDb(chunks), entry.mimeType);
          }
        }
      } finally {
        clearTimeout(timeout);
      }
    }

    if (requestToken !== myToken) return { status: 'cancelled' };

    if (entry) {
      const played = await playBase64AudioChunks(id, entry, myToken);
      if (requestToken !== myToken) return { status: 'cancelled' };
      if (played) {
        return { status: 'started', provider: entryProvider };
      }
    }
  } catch {
    // Timeout, network error, or 503 — fall through gracefully to browser speechSynthesis
  }

  if (requestToken !== myToken) return { status: 'cancelled' };
  return runBrowserFallback(id, formatted, lang);
}

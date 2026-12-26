import type { LangCode } from '../data/langMeta';
import { getCachedTtsAudio, putCachedTtsAudio } from '../db';
import {
  speakText,
  stopSpeaking,
  subscribeActiveSpeech,
  type SpeakOutcome,
} from './speechHelper';

export interface TtsAudioEntry {
  audioBase64: string;
  mimeType: string;
}

const MAX_MEMORY_ENTRIES = 30;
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

/**
 * Lightly reformats UI copy into warm, natural spoken phrasing.
 * Removes URLs, markdown symbols, arrows, and awkward punctuation artifacts.
 */
export function formatConversationalText(text: string, lang: LangCode | string): string {
  const rupee = RUPEE_WORD[lang] ?? 'rupees ';
  const orWord = OR_WORD[lang] ?? ' or ';

  let out = text
    // Strip URLs so voices don't spell out https://...
    .replace(/https?:\/\/\S+/gi, 'the official portal')
    // Strip markdown formatting chars
    .replace(/[`*_#]+/g, '')
    // Make ₹ ranges sound conversational (₹1,000–₹2,000 -> rupees 1,000 to 2,000)
    .replace(/₹\s*(\d[\d,]*)\s*[–—-]\s*₹?\s*(\d[\d,]*)/g, `${rupee}$1 to $2`)
    .replace(/₹\s*(\d[\d,]*)/g, `${rupee}$1`)
    .replace(/₹/g, rupee)
    // Turn bullets, middle dots, pipes, and arrows into natural pauses
    .replace(/[↗↑↓→➜▸•·|]+/g, ', ')
    // Turn slashes between words into "or"
    .replace(/([^\s\d/])\/([^\s\d/])/g, `$1${orWord}$2`)
    // Collapse repeated commas/punctuation and whitespace
    .replace(/\s*,\s*(?:,\s*)+/g, ', ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.!?;:])/g, '$1')
    .replace(/^[\s,]+|[\s,]+$/g, '')
    .trim();

  if (out.length > 1200) {
    out = out.slice(0, 1200);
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

async function computeCacheKey(lang: string, text: string): Promise<string> {
  const input = `${lang}:${text}`;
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
  return `${lang}_${text.length}_${text.slice(0, 48)}`;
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

async function playBase64Audio(
  id: string,
  entry: TtsAudioEntry,
  myToken: number
): Promise<boolean> {
  if (typeof Audio === 'undefined') return false;
  return new Promise<boolean>((resolve) => {
    try {
      const audio = new Audio(`data:${entry.mimeType};base64,${entry.audioBase64}`);
      activeAudio = audio;
      activeTtsId = id;
      notifyLoading(null);
      notifyActive();

      audio.onended = () => {
        if (requestToken === myToken) {
          activeAudio = null;
          activeTtsId = null;
          notifyActive();
        }
      };
      audio.onerror = () => {
        if (requestToken === myToken) {
          activeAudio = null;
          activeTtsId = null;
          notifyActive();
        }
        resolve(false);
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (requestToken !== myToken) {
              audio.pause();
              resolve(false);
              return;
            }
            resolve(true);
          })
          .catch(() => {
            if (requestToken === myToken) {
              activeAudio = null;
              activeTtsId = null;
              notifyActive();
            }
            resolve(false);
          });
      } else {
        resolve(true);
      }
    } catch {
      resolve(false);
    }
  });
}

function runBrowserFallback(id: string, formattedText: string, lang: LangCode | string): ConversationalSpeakResult {
  notifyLoading(null);
  const outcome: SpeakOutcome = speakText(id, formattedText, lang as LangCode);
  if (outcome === 'started') {
    return { status: 'started', provider: 'browser' };
  }
  return { status: outcome };
}

/**
 * Plays natural regional-language audio via `/api/tts` (Sarvam AI), cached in memory & IndexedDB.
 * Automatically falls back to the browser's `window.speechSynthesis` if offline, unconfigured, or errored.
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
        entry = { audioBase64: dbEntry.audioBase64, mimeType: dbEntry.mimeType };
        setMemoryEntry(cacheKey, entry);
      }
    }

    let entryProvider: 'sarvam' | 'gemini' = 'gemini';
    if (!entry) {
      const resp = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: formatted, lang }),
      });

      if (requestToken !== myToken) return { status: 'cancelled' };

      if (resp.ok) {
        const data = (await resp.json()) as {
          audioBase64?: unknown;
          mimeType?: unknown;
          provider?: unknown;
          fallback?: boolean;
        };
        if (
          !data.fallback &&
          typeof data.audioBase64 === 'string' &&
          data.audioBase64.length > 0
        ) {
          entryProvider = data.provider === 'sarvam' ? 'sarvam' : 'gemini';
          entry = {
            audioBase64: data.audioBase64,
            mimeType: typeof data.mimeType === 'string' ? data.mimeType : 'audio/wav',
          };
          setMemoryEntry(cacheKey, entry);
          void putCachedTtsAudio(cacheKey, entry.audioBase64, entry.mimeType);
        }
      }
    }

    if (requestToken !== myToken) return { status: 'cancelled' };

    if (entry) {
      const played = await playBase64Audio(id, entry, myToken);
      if (requestToken !== myToken) return { status: 'cancelled' };
      if (played) {
        return { status: 'started', provider: entryProvider };
      }
    }
  } catch {
    // Fall through gracefully to browser speechSynthesis
  }

  if (requestToken !== myToken) return { status: 'cancelled' };
  return runBrowserFallback(id, formatted, lang);
}

import { GoogleGenAI } from '@google/genai';

export const SARVAM_LANG_MAP = {
  en: 'en-IN',
  hi: 'hi-IN',
  or: 'od-IN',
  kn: 'kn-IN',
  te: 'te-IN',
  ta: 'ta-IN',
  mr: 'mr-IN',
  bn: 'bn-IN',
  gu: 'gu-IN',
  ml: 'ml-IN',
  pa: 'pa-IN',
} as const;

export const GEMINI_TTS_LANG_MAP = {
  en: 'en-IN',
  hi: 'hi-IN',
  or: 'or-IN',
  kn: 'kn-IN',
  te: 'te-IN',
  ta: 'ta-IN',
  mr: 'mr-IN',
  bn: 'bn-IN',
  gu: 'gu-IN',
  ml: 'ml-IN',
  pa: 'pa-IN',
} as const;

export const LANG_DISPLAY_NAME = {
  en: 'Indian English',
  hi: 'Hindi',
  or: 'Odia',
  kn: 'Kannada',
  te: 'Telugu',
  ta: 'Tamil',
  mr: 'Marathi',
  bn: 'Bengali',
  gu: 'Gujarati',
  ml: 'Malayalam',
  pa: 'Punjabi',
} as const;

export type SupportedTtsLang = keyof typeof GEMINI_TTS_LANG_MAP;

interface ApiRequestLike {
  method?: string;
  body?: unknown;
}

interface ApiResponseLike {
  setHeader?: (name: string, value: string) => void;
  status: (code: number) => ApiResponseLike;
  json: (body: unknown) => unknown;
}

interface TtsBody {
  text?: unknown;
  lang?: unknown;
}

const MAX_TEXT_LENGTH = 1500;
const SARVAM_CHUNK_LIMIT = 450;
const SARVAM_TTS_ENDPOINT = 'https://api.sarvam.ai/text-to-speech';
const FETCH_TIMEOUT_MS = 12000;

let cachedAudioAi: GoogleGenAI | null = null;
let cachedGeminiKey = '';

function getAudioAiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY ?? '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  if (!cachedAudioAi || cachedGeminiKey !== apiKey) {
    cachedGeminiKey = apiKey;
    cachedAudioAi = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedAudioAi;
}

function parseBody(raw: unknown): TtsBody {
  if (!raw) return {};
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw) as unknown;
      return typeof parsed === 'object' && parsed !== null ? (parsed as TtsBody) : {};
    } catch {
      return {};
    }
  }
  return typeof raw === 'object' ? (raw as TtsBody) : {};
}

export function isSupportedTtsLang(value: string): value is SupportedTtsLang {
  return Object.prototype.hasOwnProperty.call(GEMINI_TTS_LANG_MAP, value);
}

/**
 * Splits long text cleanly at sentence boundaries (. । ? !) so TTS engines
 * never truncate mid-sentence and chunks play sequentially with natural pauses.
 */
export function splitIntoSpeechChunks(text: string, maxLen: number = SARVAM_CHUNK_LIMIT): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  // Split preserving trailing sentence terminators (. । ? !)
  const sentences = cleaned.match(/[^.।?!]+[.।?!]*/g) ?? [cleaned];
  const chunks: string[] = [];
  let current = '';

  const pushOversized = (part: string) => {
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

  for (const rawSentence of sentences) {
    const sentence = rawSentence.trim();
    if (!sentence) continue;

    if (sentence.length > maxLen) {
      if (current) {
        chunks.push(current);
        current = '';
      }
      // Try splitting on commas first before falling back to word boundaries
      const clauses = sentence.match(/[^,;]+[,;]*/g) ?? [sentence];
      for (const rawClause of clauses) {
        const clause = rawClause.trim();
        if (!clause) continue;
        if (clause.length > maxLen) {
          if (current) {
            chunks.push(current);
            current = '';
          }
          pushOversized(clause);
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

async function synthesizeSarvamChunk(
  chunk: string,
  targetLang: string,
  apiKey: string
): Promise<string | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(SARVAM_TTS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-subscription-key': apiKey,
      },
      body: JSON.stringify({
        inputs: [chunk],
        target_language_code: targetLang,
        speaker: 'meera',
        model: 'bulbul:v2',
        pace: 0.95,
        enable_preprocessing: true,
      }),
      signal: controller.signal,
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as { audios?: unknown };
    const firstAudio =
      Array.isArray(payload.audios) && typeof payload.audios[0] === 'string'
        ? payload.audios[0]
        : '';

    return firstAudio || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function synthesizeWithSarvam(
  text: string,
  lang: SupportedTtsLang,
  apiKey: string
): Promise<{ audioChunks: string[]; mimeType: string; lang: string } | null> {
  // Note: Sarvam Bulbul API expects 'od-IN' for Odia, whereas BCP-47 browsers/Gemini use 'or-IN'.
  const targetLang = SARVAM_LANG_MAP[lang];
  const chunks = splitIntoSpeechChunks(text, SARVAM_CHUNK_LIMIT);
  if (chunks.length === 0) return null;

  const audioChunks: string[] = [];
  for (const chunk of chunks) {
    const audio = await synthesizeSarvamChunk(chunk, targetLang, apiKey);
    if (!audio) return null;
    audioChunks.push(audio);
  }

  return { audioChunks, mimeType: 'audio/wav', lang: targetLang };
}

async function synthesizeWithGemini(
  text: string,
  lang: SupportedTtsLang
): Promise<{ audioBase64: string; mimeType: string; lang: string } | null> {
  const audioAi = getAudioAiClient();
  if (!audioAi) return null;

  const targetLang = GEMINI_TTS_LANG_MAP[lang];
  const langName = LANG_DISPLAY_NAME[lang];
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  try {
    const createPromise = audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text,
          annotations: [
            {
              type: 'speech_metadata',
              style: `Warm, clear, natural ${langName} speaker reading a helpful public-welfare guide calmly and clearly.`,
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: targetLang,
            voice: 'Kore',
          },
        ],
      },
      store: false,
    });

    const timeoutPromise = new Promise<never>((_, reject) => {
      timeoutId = setTimeout(() => reject(new Error('Gemini TTS timeout')), FETCH_TIMEOUT_MS);
    });

    const interaction = await Promise.race([createPromise, timeoutPromise]);

    const audio = interaction.output_audio;
    if (!audio?.data) return null;

    return {
      audioBase64: audio.data,
      mimeType: audio.mime_type || 'audio/wav',
      lang: targetLang,
    };
  } catch (err) {
    console.error('[tts] Gemini TTS error:', err instanceof Error ? err.message : err);
    return null;
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

/**
 * Express / Serverless handler for POST /api/tts.
 * Synthesizes natural regional Indian speech across all 11 languages (including Odia, Kannada,
 * Tamil, Telugu, Marathi, Bengali, Hindi, Gujarati, Malayalam, Punjabi, and English).
 * Uses Sarvam AI if SARVAM_API_KEY is configured, and Gemini TTS (gemini-3.8-flash-lite-tts)
 * via GEMINI_API_KEY as the built-in cloud voice provider.
 */
export default async function handler(req: ApiRequestLike, res: ApiResponseLike) {
  res.setHeader?.('Content-Type', 'application/json; charset=utf-8');
  res.setHeader?.('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader?.('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = parseBody(req.body);
  const rawLang = typeof body.lang === 'string' ? body.lang.trim().toLowerCase() : '';
  if (!isSupportedTtsLang(rawLang)) {
    return res.status(400).json({ error: 'Unsupported language code', fallback: true });
  }

  const rawText = typeof body.text === 'string' ? body.text.trim() : '';
  if (!rawText) {
    return res.status(400).json({ error: 'Text is required', fallback: true });
  }

  const safeText = rawText.slice(0, MAX_TEXT_LENGTH);

  // 1. Prefer Sarvam AI if the operator configured SARVAM_API_KEY
  const sarvamKey = (process.env.SARVAM_API_KEY ?? '').trim();
  if (sarvamKey) {
    const sarvamAudio = await synthesizeWithSarvam(safeText, rawLang, sarvamKey);
    if (sarvamAudio && sarvamAudio.audioChunks.length > 0) {
      return res.status(200).json({
        audioBase64: sarvamAudio.audioChunks[0],
        audioChunks: sarvamAudio.audioChunks,
        mimeType: sarvamAudio.mimeType,
        provider: 'sarvam',
        lang: sarvamAudio.lang,
      });
    }
  }

  // 2. Use Gemini 3.8 Flash Lite TTS via server-side GEMINI_API_KEY
  const geminiAudio = await synthesizeWithGemini(safeText, rawLang);
  if (geminiAudio) {
    return res.status(200).json({
      audioBase64: geminiAudio.audioBase64,
      audioChunks: [geminiAudio.audioBase64],
      mimeType: geminiAudio.mimeType,
      provider: 'gemini',
      lang: geminiAudio.lang,
    });
  }

  return res.status(503).json({
    error: 'Regional voice synthesis unavailable',
    fallback: true,
  });
}

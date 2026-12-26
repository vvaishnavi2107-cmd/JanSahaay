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

const MAX_TEXT_LENGTH = 1200;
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

async function synthesizeWithSarvam(
  text: string,
  lang: SupportedTtsLang,
  apiKey: string
): Promise<{ audioBase64: string; mimeType: string; lang: string } | null> {
  const targetLang = SARVAM_LANG_MAP[lang];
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
        inputs: [text],
        target_language_code: targetLang,
        speaker: 'anushka',
        model: 'bulbul:v2',
        pace: 0.96,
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

    if (!firstAudio) return null;
    return { audioBase64: firstAudio, mimeType: 'audio/wav', lang: targetLang };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function synthesizeWithGemini(
  text: string,
  lang: SupportedTtsLang
): Promise<{ audioBase64: string; mimeType: string; lang: string } | null> {
  const audioAi = getAudioAiClient();
  if (!audioAi) return null;

  const targetLang = GEMINI_TTS_LANG_MAP[lang];
  const langName = LANG_DISPLAY_NAME[lang];

  try {
    const interaction = await audioAi.interactions.create({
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
    if (sarvamAudio) {
      return res.status(200).json({
        audioBase64: sarvamAudio.audioBase64,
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

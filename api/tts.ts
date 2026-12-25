export const SARVAM_LANG_MAP = {
  en: 'en-IN',
  hi: 'hi-IN',
  kn: 'kn-IN',
  te: 'te-IN',
  ta: 'ta-IN',
  mr: 'mr-IN',
  bn: 'bn-IN',
  gu: 'gu-IN',
  ml: 'ml-IN',
  pa: 'pa-IN',
} as const;

export type SupportedTtsLang = keyof typeof SARVAM_LANG_MAP;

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

function isSupportedLang(value: string): value is SupportedTtsLang {
  return Object.prototype.hasOwnProperty.call(SARVAM_LANG_MAP, value);
}

/**
 * Vercel Serverless Function proxy for Sarvam AI TTS (POST /api/tts).
 * Keeps SARVAM_API_KEY strictly server-side and returns a clean fallback signal
 * when unconfigured or unreachable so the client seamlessly falls back to browser speech.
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
  if (!isSupportedLang(rawLang)) {
    return res.status(400).json({ error: 'Unsupported language code', fallback: true });
  }

  const rawText = typeof body.text === 'string' ? body.text.trim() : '';
  if (!rawText) {
    return res.status(400).json({ error: 'Text is required', fallback: true });
  }

  const safeText = rawText.slice(0, MAX_TEXT_LENGTH);
  const apiKey = (process.env.SARVAM_API_KEY ?? '').trim();
  if (!apiKey) {
    return res.status(503).json({ error: 'TTS not configured', fallback: true });
  }

  const targetLang = SARVAM_LANG_MAP[rawLang];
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
        inputs: [safeText],
        target_language_code: targetLang,
        speaker: 'anushka',
        model: 'bulbul:v2',
        pace: 0.96,
        enable_preprocessing: true,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return res.status(502).json({ error: 'TTS unavailable', fallback: true });
    }

    const payload = (await response.json()) as { audios?: unknown };
    const firstAudio =
      Array.isArray(payload.audios) && typeof payload.audios[0] === 'string'
        ? payload.audios[0]
        : '';

    if (!firstAudio) {
      return res.status(502).json({ error: 'TTS unavailable', fallback: true });
    }

    return res.status(200).json({
      audioBase64: firstAudio,
      mimeType: 'audio/wav',
      provider: 'sarvam',
      lang: targetLang,
    });
  } catch {
    return res.status(502).json({ error: 'TTS unavailable', fallback: true });
  } finally {
    clearTimeout(timeout);
  }
}

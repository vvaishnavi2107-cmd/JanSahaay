// server.ts
import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// api/tts.ts
import { GoogleGenAI } from "@google/genai";
var SARVAM_LANG_MAP = {
  en: "en-IN",
  hi: "hi-IN",
  or: "od-IN",
  kn: "kn-IN",
  te: "te-IN",
  ta: "ta-IN",
  mr: "mr-IN",
  bn: "bn-IN",
  gu: "gu-IN",
  ml: "ml-IN",
  pa: "pa-IN"
};
var GEMINI_TTS_LANG_MAP = {
  en: "en-IN",
  hi: "hi-IN",
  or: "or-IN",
  kn: "kn-IN",
  te: "te-IN",
  ta: "ta-IN",
  mr: "mr-IN",
  bn: "bn-IN",
  gu: "gu-IN",
  ml: "ml-IN",
  pa: "pa-IN"
};
var LANG_DISPLAY_NAME = {
  en: "Indian English",
  hi: "Hindi",
  or: "Odia",
  kn: "Kannada",
  te: "Telugu",
  ta: "Tamil",
  mr: "Marathi",
  bn: "Bengali",
  gu: "Gujarati",
  ml: "Malayalam",
  pa: "Punjabi"
};
var MAX_TEXT_LENGTH = 1500;
var SARVAM_CHUNK_LIMIT = 450;
var SARVAM_TTS_ENDPOINT = "https://api.sarvam.ai/text-to-speech";
var FETCH_TIMEOUT_MS = 12e3;
var cachedAudioAi = null;
var cachedGeminiKey = "";
function getAudioAiClient() {
  const apiKey = (process.env.GEMINI_API_KEY ?? "").trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") return null;
  if (!cachedAudioAi || cachedGeminiKey !== apiKey) {
    cachedGeminiKey = apiKey;
    cachedAudioAi = new GoogleGenAI({
      apiKey,
      apiVersion: "v1beta",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return cachedAudioAi;
}
function parseBody(raw) {
  if (!raw) return {};
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      return typeof parsed === "object" && parsed !== null ? parsed : {};
    } catch {
      return {};
    }
  }
  return typeof raw === "object" ? raw : {};
}
function isSupportedTtsLang(value) {
  return Object.prototype.hasOwnProperty.call(GEMINI_TTS_LANG_MAP, value);
}
function splitIntoSpeechChunks(text, maxLen = SARVAM_CHUNK_LIMIT) {
  const cleaned = text.replace(/\s+/g, " ").trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];
  const sentences = cleaned.match(/[^.।?!]+[.।?!]*/g) ?? [cleaned];
  const chunks = [];
  let current = "";
  const pushOversized = (part) => {
    const words = part.trim().split(/\s+/);
    let buf = "";
    for (const w of words) {
      if (!w) continue;
      if (w.length > maxLen) {
        if (buf) {
          chunks.push(buf);
          buf = "";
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
        current = "";
      }
      const clauses = sentence.match(/[^,;]+[,;]*/g) ?? [sentence];
      for (const rawClause of clauses) {
        const clause = rawClause.trim();
        if (!clause) continue;
        if (clause.length > maxLen) {
          if (current) {
            chunks.push(current);
            current = "";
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
async function synthesizeSarvamChunk(chunk, targetLang, apiKey) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(SARVAM_TTS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-subscription-key": apiKey
      },
      body: JSON.stringify({
        inputs: [chunk],
        target_language_code: targetLang,
        speaker: "meera",
        model: "bulbul:v2",
        pace: 0.95,
        enable_preprocessing: true
      }),
      signal: controller.signal
    });
    if (!response.ok) return null;
    const payload = await response.json();
    const firstAudio = Array.isArray(payload.audios) && typeof payload.audios[0] === "string" ? payload.audios[0] : "";
    return firstAudio || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}
async function synthesizeWithSarvam(text, lang, apiKey) {
  const targetLang = SARVAM_LANG_MAP[lang];
  const chunks = splitIntoSpeechChunks(text, SARVAM_CHUNK_LIMIT);
  if (chunks.length === 0) return null;
  const audioChunks = [];
  for (const chunk of chunks) {
    const audio = await synthesizeSarvamChunk(chunk, targetLang, apiKey);
    if (!audio) return null;
    audioChunks.push(audio);
  }
  return { audioChunks, mimeType: "audio/wav", lang: targetLang };
}
async function synthesizeWithGemini(text, lang) {
  const audioAi = getAudioAiClient();
  if (!audioAi) return null;
  const targetLang = GEMINI_TTS_LANG_MAP[lang];
  const langName = LANG_DISPLAY_NAME[lang];
  let timeoutId;
  try {
    const createPromise = audioAi.interactions.create({
      model: "gemini-3.8-flash-lite-tts",
      input: [
        {
          type: "text",
          text,
          annotations: [
            {
              type: "speech_metadata",
              style: `Warm, clear, natural ${langName} speaker reading a helpful public-welfare guide calmly and clearly.`
            }
          ]
        }
      ],
      response_format: { type: "audio" },
      generation_config: {
        speech_config: [
          {
            language: targetLang,
            voice: "Kore"
          }
        ]
      },
      store: false
    });
    const timeoutPromise = new Promise((_, reject) => {
      timeoutId = setTimeout(() => reject(new Error("Gemini TTS timeout")), FETCH_TIMEOUT_MS);
    });
    const interaction = await Promise.race([createPromise, timeoutPromise]);
    const audio = interaction.output_audio;
    if (!audio?.data) return null;
    return {
      audioBase64: audio.data,
      mimeType: audio.mime_type || "audio/wav",
      lang: targetLang
    };
  } catch (err) {
    console.error("[tts] Gemini TTS error:", err instanceof Error ? err.message : err);
    return null;
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}
async function handler(req, res) {
  res.setHeader?.("Content-Type", "application/json; charset=utf-8");
  res.setHeader?.("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader?.("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const body = parseBody(req.body);
  const rawLang = typeof body.lang === "string" ? body.lang.trim().toLowerCase() : "";
  if (!isSupportedTtsLang(rawLang)) {
    return res.status(400).json({ error: "Unsupported language code", fallback: true });
  }
  const rawText = typeof body.text === "string" ? body.text.trim() : "";
  if (!rawText) {
    return res.status(400).json({ error: "Text is required", fallback: true });
  }
  const safeText = rawText.slice(0, MAX_TEXT_LENGTH);
  const sarvamKey = (process.env.SARVAM_API_KEY ?? "").trim();
  if (sarvamKey) {
    const sarvamAudio = await synthesizeWithSarvam(safeText, rawLang, sarvamKey);
    if (sarvamAudio && sarvamAudio.audioChunks.length > 0) {
      return res.status(200).json({
        audioBase64: sarvamAudio.audioChunks[0],
        audioChunks: sarvamAudio.audioChunks,
        mimeType: sarvamAudio.mimeType,
        provider: "sarvam",
        lang: sarvamAudio.lang
      });
    }
  }
  const geminiAudio = await synthesizeWithGemini(safeText, rawLang);
  if (geminiAudio) {
    return res.status(200).json({
      audioBase64: geminiAudio.audioBase64,
      audioChunks: [geminiAudio.audioBase64],
      mimeType: geminiAudio.mimeType,
      provider: "gemini",
      lang: geminiAudio.lang
    });
  }
  return res.status(503).json({
    error: "Regional voice synthesis unavailable",
    fallback: true
  });
}

// src/data/schemes.json
var schemes_default = [
  {
    id: "pmmvy",
    name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    nameHi: "\u092A\u094D\u0930\u0927\u093E\u0928\u092E\u0902\u0924\u094D\u0930\u0940 \u092E\u093E\u0924\u0943 \u0935\u0902\u0926\u0928\u093E \u092F\u094B\u091C\u0928\u093E (\u092A\u0940\u090F\u092E\u090F\u092E\u0935\u0940\u0935\u093E\u0908)",
    authority: "Ministry of Women & Child Development",
    authorityHi: "\u092E\u0939\u093F\u0932\u093E \u090F\u0935\u0902 \u092C\u093E\u0932 \u0935\u093F\u0915\u093E\u0938 \u092E\u0902\u0924\u094D\u0930\u093E\u0932\u092F",
    officialUrl: "https://pmmvy.wcd.gov.in",
    officialPortalLabel: "PMMVY 2.0 Portal",
    applySteps: [
      "Register at your nearest Anganwadi Centre (AWC), government health facility, or online on pmmvy.wcd.gov.in within 150 days of pregnancy being recorded.",
      "Keep non-sensitive documents ready: Maternal & Child Protection (MCP) card copy, delivery/ANC proof, and bank passbook front page matching your name.",
      "Save your application reference ID and track instalment status on the PMMVY 2.0 Portal or through your Anganwadi worker."
    ],
    targetCategories: ["women_children"],
    minAge: 18,
    maxAge: 55,
    genderRule: "female",
    maxIncomeBand: "5l_to_8l",
    requiresPregnant: true,
    benefit: "Rs 5,000 for first living child (in instalments) and Rs 6,000 for second girl child directly via DBT.",
    benefitHi: "\u092A\u0939\u0932\u0947 \u091C\u0940\u0935\u093F\u0924 \u092C\u091A\u094D\u091A\u0947 \u0915\u0947 \u0932\u093F\u090F \u20B95,000 (\u0915\u093F\u0936\u094D\u0924\u094B\u0902 \u092E\u0947\u0902) \u0914\u0930 \u0926\u0942\u0938\u0930\u0940 \u092C\u0947\u091F\u0940 \u0915\u0947 \u091C\u0928\u094D\u092E \u092A\u0930 \u20B96,000 \u0938\u0940\u0927\u0947 \u092C\u0948\u0902\u0915 \u0916\u093E\u0924\u0947 \u092E\u0947\u0902 (\u0921\u0940\u092C\u0940\u091F\u0940)\u0964",
    risks: [
      "NPCI Aadhaar mapper mismatch can delay instalments even after Anganwadi approval.",
      "Name spelling mismatch between bank passbook and maternal health (MCP) card causes rejection.",
      "Opening a new zero-balance account may overwrite the last-seeded DBT bank account."
    ],
    risksHi: [
      "\u0906\u0902\u0917\u0928\u0935\u093E\u0921\u093C\u0940 \u0938\u0947 \u092E\u0902\u091C\u0942\u0930\u0940 \u0915\u0947 \u092C\u093E\u0926 \u092D\u0940 \u090F\u0928\u092A\u0940\u0938\u0940\u0906\u0908 \u092E\u0948\u092A\u0930 \u0917\u0921\u093C\u092C\u0921\u093C\u0940 \u0938\u0947 \u0915\u093F\u0936\u094D\u0924 \u0930\u0941\u0915 \u0938\u0915\u0924\u0940 \u0939\u0948\u0964",
      "\u092C\u0948\u0902\u0915 \u092A\u093E\u0938\u092C\u0941\u0915 \u0914\u0930 \u092E\u093E\u0924\u0943 \u0938\u094D\u0935\u093E\u0938\u094D\u0925\u094D\u092F (\u090F\u092E\u0938\u0940\u092A\u0940) \u0915\u093E\u0930\u094D\u0921 \u092E\u0947\u0902 \u0928\u093E\u092E \u0915\u0940 \u0935\u0930\u094D\u0924\u0928\u0940 \u0905\u0932\u0917 \u0939\u094B\u0928\u0947 \u092A\u0930 \u0906\u0935\u0947\u0926\u0928 \u0905\u0938\u094D\u0935\u0940\u0915\u093E\u0930 \u0939\u094B \u0938\u0915\u0924\u093E \u0939\u0948\u0964",
      "\u0928\u092F\u093E \u0916\u093E\u0924\u093E \u0916\u0941\u0932\u0935\u093E\u0928\u0947 \u092A\u0930 \u092A\u093F\u091B\u0932\u093E \u0921\u0940\u092C\u0940\u091F\u0940 \u092C\u0948\u0902\u0915 \u0916\u093E\u0924\u093E \u092C\u0926\u0932 \u0938\u0915\u0924\u093E \u0939\u0948\u0964"
    ],
    plan: {
      when: "Register within 150 days of the last menstrual period (LMP) or as early as pregnancy is recorded.",
      how: "Fill Form 1-A / online application with your MCP card copy and keep your bank account Aadhaar-seeded (DBT enabled).",
      where: "Nearest Anganwadi Centre (AWC), Accredited Health Facility, or official state portal (pmmvy.wcd.gov.in)."
    },
    planHi: {
      when: "\u0917\u0930\u094D\u092D\u093E\u0935\u0938\u094D\u0925\u093E \u0926\u0930\u094D\u091C \u0939\u094B\u0924\u0947 \u0939\u0940 \u092F\u093E \u0905\u0902\u0924\u093F\u092E \u092E\u093E\u0939\u0935\u093E\u0930\u0940 \u0915\u0947 150 \u0926\u093F\u0928\u094B\u0902 \u0915\u0947 \u092D\u0940\u0924\u0930 \u092A\u0902\u091C\u0940\u0915\u0930\u0923 \u0915\u0930\u0947\u0902\u0964",
      how: "\u090F\u092E\u0938\u0940\u092A\u0940 \u0915\u093E\u0930\u094D\u0921 \u0915\u0947 \u0938\u093E\u0925 \u0906\u0935\u0947\u0926\u0928 \u092D\u0930\u0947\u0902 \u0914\u0930 \u0905\u092A\u0928\u0947 \u092C\u0948\u0902\u0915 \u0916\u093E\u0924\u0947 \u092E\u0947\u0902 \u0921\u0940\u092C\u0940\u091F\u0940 (\u090F\u0928\u092A\u0940\u0938\u0940\u0906\u0908 \u0938\u0940\u0921\u093F\u0902\u0917) \u091A\u093E\u0932\u0942 \u0930\u0916\u0947\u0902\u0964",
      where: "\u0928\u091C\u0926\u0940\u0915\u0940 \u0906\u0902\u0917\u0928\u0935\u093E\u0921\u093C\u0940 \u0915\u0947\u0902\u0926\u094D\u0930, \u0938\u0930\u0915\u093E\u0930\u0940 \u0938\u094D\u0935\u093E\u0938\u094D\u0925\u094D\u092F \u0915\u0947\u0902\u0926\u094D\u0930, \u092F\u093E \u0906\u0927\u093F\u0915\u093E\u0930\u093F\u0915 \u092A\u094B\u0930\u094D\u091F\u0932 (pmmvy.wcd.gov.in)\u0964"
    }
  },
  {
    id: "ssy",
    name: "Sukanya Samriddhi Yojana (SSY)",
    nameHi: "\u0938\u0941\u0915\u0928\u094D\u092F\u093E \u0938\u092E\u0943\u0926\u094D\u0927\u093F \u092F\u094B\u091C\u0928\u093E (\u090F\u0938\u090F\u0938\u0935\u093E\u0908)",
    authority: "Department of Posts / Ministry of Finance",
    authorityHi: "\u0921\u093E\u0915 \u0935\u093F\u092D\u093E\u0917 / \u0935\u093F\u0924\u094D\u0924 \u092E\u0902\u0924\u094D\u0930\u093E\u0932\u092F",
    officialUrl: "https://www.nsiindia.gov.in",
    officialPortalLabel: "NSI Official Portal",
    applySteps: [
      "Review scheme rules on nsiindia.gov.in, then visit any India Post branch or authorized commercial bank before the girl child turns 10.",
      "Keep non-sensitive documents ready: girl child's birth certificate, guardian's recent photographs, address proof copy, and minimum \u20B9250 opening deposit.",
      "Collect the stamped SSY passbook to track yearly deposits, interest credits, and maturity dates directly at your branch or post office."
    ],
    targetCategories: ["women_children"],
    minAge: 0,
    maxAge: 65,
    requiresGirlChildUnder10: true,
    benefit: "Government-backed small savings account for a girl child with high tax-free interest and maturity support for education or marriage.",
    benefitHi: "\u092C\u0947\u091F\u0940 \u0915\u0940 \u0936\u093F\u0915\u094D\u0937\u093E \u0914\u0930 \u092D\u0935\u093F\u0937\u094D\u092F \u0915\u0947 \u0932\u093F\u090F \u0938\u0930\u0915\u093E\u0930 \u0938\u092E\u0930\u094D\u0925\u093F\u0924 \u0909\u091A\u094D\u091A \u092C\u094D\u092F\u093E\u091C \u0926\u0930 \u0935 \u0915\u0930-\u092E\u0941\u0915\u094D\u0924 \u092C\u091A\u0924 \u0916\u093E\u0924\u093E\u0964",
    risks: [
      "Missing the minimum Rs 250 yearly deposit marks the account as defaulted until a small penalty is paid.",
      "More than two accounts per family (except twins/triplets) are not permitted under scheme rules."
    ],
    risksHi: [
      "\u0939\u0930 \u0935\u0930\u094D\u0937 \u0928\u094D\u092F\u0942\u0928\u0924\u092E \u20B9250 \u091C\u092E\u093E \u0928 \u0915\u0930\u0928\u0947 \u092A\u0930 \u0916\u093E\u0924\u093E \u0928\u093F\u0937\u094D\u0915\u094D\u0930\u093F\u092F \u092E\u093E\u0928\u093E \u091C\u093E \u0938\u0915\u0924\u093E \u0939\u0948\u0964",
      "\u090F\u0915 \u092A\u0930\u093F\u0935\u093E\u0930 \u092E\u0947\u0902 \u0938\u093E\u092E\u093E\u0928\u094D\u092F\u0924\u0903 \u0926\u094B \u0938\u0947 \u0905\u0927\u093F\u0915 \u0916\u093E\u0924\u0947 \u0928\u0939\u0940\u0902 \u0916\u094B\u0932\u0947 \u091C\u093E \u0938\u0915\u0924\u0947\u0964"
    ],
    plan: {
      when: "Any time from the girl child's birth until she turns 10 years old.",
      how: "Submit the birth certificate, guardian ID/address proof, and initial deposit (minimum Rs 250).",
      where: "Any Post Office branch or authorized public/private sector bank branch."
    },
    planHi: {
      when: "\u092C\u0947\u091F\u0940 \u0915\u0947 \u091C\u0928\u094D\u092E \u0938\u0947 \u0932\u0947\u0915\u0930 10 \u0935\u0930\u094D\u0937 \u0915\u0940 \u0906\u092F\u0941 \u0924\u0915 \u0915\u092D\u0940 \u092D\u0940\u0964",
      how: "\u091C\u0928\u094D\u092E \u092A\u094D\u0930\u092E\u093E\u0923 \u092A\u0924\u094D\u0930, \u0905\u092D\u093F\u092D\u093E\u0935\u0915 \u092A\u0939\u091A\u093E\u0928 \u0935 \u092A\u0924\u093E \u092A\u094D\u0930\u092E\u093E\u0923 \u0914\u0930 \u0928\u094D\u092F\u0942\u0928\u0924\u092E \u20B9250 \u091C\u092E\u093E \u0915\u0947 \u0938\u093E\u0925 \u0916\u093E\u0924\u093E \u0916\u094B\u0932\u0947\u0902\u0964",
      where: "\u0915\u093F\u0938\u0940 \u092D\u0940 \u0921\u093E\u0915\u0918\u0930 \u092F\u093E \u0905\u0927\u093F\u0915\u0943\u0924 \u092C\u0948\u0902\u0915 \u0936\u093E\u0916\u093E \u092E\u0947\u0902\u0964"
    }
  },
  {
    id: "nsp_post_matric",
    name: "NSP Post-Matric Scholarship",
    nameHi: "\u090F\u0928\u090F\u0938\u092A\u0940 \u092A\u094B\u0938\u094D\u091F-\u092E\u0948\u091F\u094D\u0930\u093F\u0915 \u091B\u093E\u0924\u094D\u0930\u0935\u0943\u0924\u094D\u0924\u093F",
    authority: "National Scholarship Portal (Central & State Ministries)",
    authorityHi: "\u0930\u093E\u0937\u094D\u091F\u094D\u0930\u0940\u092F \u091B\u093E\u0924\u094D\u0930\u0935\u0943\u0924\u094D\u0924\u093F \u092A\u094B\u0930\u094D\u091F\u0932",
    officialUrl: "https://scholarships.gov.in/",
    officialPortalLabel: "NSP Official Portal",
    applySteps: [
      "Visit scholarships.gov.in during the annual application window (typically July\u2013November) and complete One Time Registration (OTR).",
      "Keep non-sensitive documents ready: bonafide student certificate, latest mark sheet, income certificate, caste certificate (if applicable), and fee receipt.",
      "Track institute verification, district approval, and DBT payment status inside your NSP dashboard using your Application ID."
    ],
    targetCategories: ["student"],
    minAge: 14,
    maxAge: 35,
    maxIncomeBand: "2_5l_to_5l",
    benefit: "Annual tuition reimbursement plus monthly maintenance allowance sent directly to the student's Aadhaar-seeded bank account.",
    benefitHi: "\u0935\u093E\u0930\u094D\u0937\u093F\u0915 \u091F\u094D\u092F\u0942\u0936\u0928 \u0936\u0941\u0932\u094D\u0915 \u092A\u094D\u0930\u0924\u093F\u092A\u0942\u0930\u094D\u0924\u093F \u0914\u0930 \u092E\u093E\u0938\u093F\u0915 \u092D\u0924\u094D\u0924\u093E \u0938\u0940\u0927\u0947 \u091B\u093E\u0924\u094D\u0930 \u0915\u0947 \u0921\u0940\u092C\u0940\u091F\u0940 \u0916\u093E\u0924\u0947 \u092E\u0947\u0902\u0964",
    risks: [
      "Failure to complete OTR or institute verification before deadline blocks sanction.",
      "Minor accounts or accounts without NPCI DBT mapping cause PFMS payment failure ('Bank Rejected').",
      "Never pay agents promising guaranteed scholarship approval."
    ],
    risksHi: [
      "\u0938\u092E\u092F \u0938\u0940\u092E\u093E \u0938\u0947 \u092A\u0939\u0932\u0947 \u0913\u091F\u0940\u0906\u0930 \u092F\u093E \u0915\u0949\u0932\u0947\u091C \u0938\u0924\u094D\u092F\u093E\u092A\u0928 \u092A\u0942\u0930\u093E \u0928 \u0939\u094B\u0928\u0947 \u092A\u0930 \u0930\u093E\u0936\u093F \u0930\u0941\u0915 \u091C\u093E\u0924\u0940 \u0939\u0948\u0964",
      "\u092E\u093E\u0907\u0928\u0930 \u0916\u093E\u0924\u093E \u092F\u093E \u090F\u0928\u092A\u0940\u0938\u0940\u0906\u0908 \u092E\u0948\u092A\u093F\u0902\u0917 \u0928 \u0939\u094B\u0928\u0947 \u092A\u0930 \u092A\u0940\u090F\u092B\u090F\u092E\u090F\u0938 \u0938\u0947 \u092D\u0941\u0917\u0924\u093E\u0928 \u0935\u093F\u092B\u0932 \u0939\u094B \u0938\u0915\u0924\u093E \u0939\u0948\u0964",
      "\u091B\u093E\u0924\u094D\u0930\u0935\u0943\u0924\u094D\u0924\u093F \u0926\u093F\u0932\u093E\u0928\u0947 \u0915\u0947 \u0928\u093E\u092E \u092A\u0930 \u0915\u093F\u0938\u0940 \u090F\u091C\u0947\u0902\u091F \u0915\u094B \u092A\u0948\u0938\u0947 \u0915\u092D\u0940 \u0928 \u0926\u0947\u0902\u0964"
    ],
    plan: {
      when: "Apply during the annual NSP window (typically July to October/November).",
      how: "Complete One Time Registration, upload income/caste/bonafide certificates, and get your institution to verify online.",
      where: "Official portal only: scholarships.gov.in (verify domain spelling before entering details)."
    },
    planHi: {
      when: "\u0935\u093E\u0930\u094D\u0937\u093F\u0915 \u0906\u0935\u0947\u0926\u0928 \u0905\u0935\u0927\u093F (\u0906\u092E\u0924\u094C\u0930 \u092A\u0930 \u091C\u0941\u0932\u093E\u0908 \u0938\u0947 \u0928\u0935\u0902\u092C\u0930) \u0915\u0947 \u0926\u094C\u0930\u093E\u0928 \u0906\u0935\u0947\u0926\u0928 \u0915\u0930\u0947\u0902\u0964",
      how: "\u0935\u0928 \u091F\u093E\u0907\u092E \u0930\u091C\u093F\u0938\u094D\u091F\u094D\u0930\u0947\u0936\u0928 \u092A\u0942\u0930\u093E \u0915\u0930\u0947\u0902, \u0906\u092F \u0935 \u092C\u094B\u0928\u093E\u092B\u093E\u0907\u0921 \u092A\u094D\u0930\u092E\u093E\u0923 \u092A\u0924\u094D\u0930 \u0905\u092A\u0932\u094B\u0921 \u0915\u0930\u0947\u0902 \u0914\u0930 \u0938\u0902\u0938\u094D\u0925\u093E\u0928 \u0938\u0947 \u0938\u0924\u094D\u092F\u093E\u092A\u0928 \u0915\u0930\u093E\u090F\u0902\u0964",
      where: "\u0915\u0947\u0935\u0932 \u0906\u0927\u093F\u0915\u093E\u0930\u093F\u0915 \u092A\u094B\u0930\u094D\u091F\u0932: scholarships.gov.in\u0964"
    }
  },
  {
    id: "ignoaps",
    name: "Indira Gandhi National Old Age Pension (IGNOAPS)",
    nameHi: "\u0907\u0902\u0926\u093F\u0930\u093E \u0917\u093E\u0902\u0927\u0940 \u0930\u093E\u0937\u094D\u091F\u094D\u0930\u0940\u092F \u0935\u0943\u0926\u094D\u0927\u093E\u0935\u0938\u094D\u0925\u093E \u092A\u0947\u0902\u0936\u0928 \u092F\u094B\u091C\u0928\u093E",
    authority: "NSAP / Ministry of Rural Development",
    authorityHi: "\u090F\u0928\u090F\u0938\u090F\u092A\u0940 / \u0917\u094D\u0930\u093E\u092E\u0940\u0923 \u0935\u093F\u0915\u093E\u0938 \u092E\u0902\u0924\u094D\u0930\u093E\u0932\u092F",
    officialUrl: "https://www.myscheme.gov.in",
    officialPortalLabel: "myScheme Official Portal",
    applySteps: [
      "Check state-specific application links on myscheme.gov.in or apply directly at your Gram Panchayat, Block/Municipal office, or nearby CSC.",
      "Keep non-sensitive documents ready: age proof (60+ years), BPL/income eligibility certificate, passport-size photo, and passbook front page.",
      "Keep your acknowledgement slip and track monthly pension approval on your state social welfare portal; submit your annual Life Certificate on time."
    ],
    targetCategories: ["pensioner"],
    minAge: 60,
    maxAge: 120,
    maxIncomeBand: "1l_to_2_5l",
    benefit: "Monthly non-contributory pension (Central share Rs 200\u2013500/month plus state top-up often Rs 500\u20132,000+/month) via DBT.",
    benefitHi: "\u092E\u093E\u0938\u093F\u0915 \u0935\u0943\u0926\u094D\u0927\u093E\u0935\u0938\u094D\u0925\u093E \u092A\u0947\u0902\u0936\u0928 (\u0915\u0947\u0902\u0926\u094D\u0930 \u0935 \u0930\u093E\u091C\u094D\u092F \u0915\u0947 \u0905\u0902\u0936\u0926\u093E\u0928 \u0938\u0939\u093F\u0924) \u0938\u0940\u0927\u0947 \u092C\u0948\u0902\u0915 \u0916\u093E\u0924\u0947 \u092E\u0947\u0902\u0964",
    risks: [
      "Annual Digital Life Certificate (Jeevan Pramaan) not submitted on time pauses monthly credits.",
      "Dormant savings account with no withdrawals for 12+ months may freeze incoming DBT.",
      "Scammers call pensioners asking for OTPs to 'renew PPO' \u2014 never share OTPs."
    ],
    risksHi: [
      "\u0938\u092E\u092F \u092A\u0930 \u0935\u093E\u0930\u094D\u0937\u093F\u0915 \u091C\u0940\u0935\u0928 \u092A\u094D\u0930\u092E\u093E\u0923 \u092A\u0924\u094D\u0930 \u091C\u092E\u093E \u0928 \u0915\u0930\u0928\u0947 \u0938\u0947 \u092E\u093E\u0938\u093F\u0915 \u092A\u0947\u0902\u0936\u0928 \u0930\u0941\u0915 \u091C\u093E\u0924\u0940 \u0939\u0948\u0964",
      "\u0928\u093F\u0937\u094D\u0915\u094D\u0930\u093F\u092F \u092C\u0948\u0902\u0915 \u0916\u093E\u0924\u0947 \u092E\u0947\u0902 \u0921\u0940\u092C\u0940\u091F\u0940 \u092D\u0941\u0917\u0924\u093E\u0928 \u0905\u091F\u0915 \u0938\u0915\u0924\u093E \u0939\u0948\u0964",
      "\u092A\u0947\u0902\u0936\u0928 \u0928\u0935\u0940\u0928\u0940\u0915\u0930\u0923 \u0915\u0947 \u0928\u093E\u092E \u092A\u0930 \u0915\u094B\u0908 \u0915\u0949\u0932 \u0915\u0930 \u0913\u091F\u0940\u092A\u0940 \u092E\u093E\u0902\u0917\u0947 \u0924\u094B \u092C\u093F\u0932\u094D\u0915\u0941\u0932 \u0938\u093E\u091D\u093E \u0928 \u0915\u0930\u0947\u0902\u0964"
    ],
    plan: {
      when: "Apply upon reaching 60 years of age; renew Life Certificate annually.",
      how: "Submit age proof, BPL/income eligibility document, and bank passbook copy (never share ATM PIN/OTP).",
      where: "Gram Panchayat / Block office, Municipal office, CSC, or UMANG / state pension portal."
    },
    planHi: {
      when: "60 \u0935\u0930\u094D\u0937 \u0915\u0940 \u0906\u092F\u0941 \u092A\u0942\u0930\u094D\u0923 \u0939\u094B\u0928\u0947 \u092A\u0930 \u0906\u0935\u0947\u0926\u0928 \u0915\u0930\u0947\u0902 \u0914\u0930 \u0939\u0930 \u0935\u0930\u094D\u0937 \u091C\u0940\u0935\u0928 \u092A\u094D\u0930\u092E\u093E\u0923 \u092A\u0924\u094D\u0930 \u091C\u092E\u093E \u0915\u0930\u0947\u0902\u0964",
      how: "\u0906\u092F\u0941 \u092A\u094D\u0930\u092E\u093E\u0923, \u092C\u0940\u092A\u0940\u090F\u0932/\u0906\u092F \u092A\u094D\u0930\u092E\u093E\u0923 \u0914\u0930 \u092C\u0948\u0902\u0915 \u092A\u093E\u0938\u092C\u0941\u0915 \u0915\u0940 \u092A\u094D\u0930\u0924\u093F \u091C\u092E\u093E \u0915\u0930\u0947\u0902\u0964",
      where: "\u0917\u094D\u0930\u093E\u092E \u092A\u0902\u091A\u093E\u092F\u0924/\u092C\u094D\u0932\u0949\u0915 \u0915\u093E\u0930\u094D\u092F\u093E\u0932\u092F, \u0928\u0917\u0930 \u092A\u093E\u0932\u093F\u0915\u093E, \u0938\u0940\u090F\u0938\u0938\u0940, \u092F\u093E \u0930\u093E\u091C\u094D\u092F \u092A\u0947\u0902\u0936\u0928 \u092A\u094B\u0930\u094D\u091F\u0932\u0964"
    }
  },
  {
    id: "pmsym",
    name: "PM Shram Yogi Maan-Dhan (PM-SYM)",
    nameHi: "\u092A\u094D\u0930\u0927\u093E\u0928\u092E\u0902\u0924\u094D\u0930\u0940 \u0936\u094D\u0930\u092E \u092F\u094B\u0917\u0940 \u092E\u093E\u0928\u0927\u0928 \u092F\u094B\u091C\u0928\u093E (\u092A\u0940\u090F\u092E-\u090F\u0938\u0935\u093E\u0908\u090F\u092E)",
    authority: "Ministry of Labour & Employment",
    authorityHi: "\u0936\u094D\u0930\u092E \u090F\u0935\u0902 \u0930\u094B\u091C\u0917\u093E\u0930 \u092E\u0902\u0924\u094D\u0930\u093E\u0932\u092F",
    officialUrl: "https://www.labour.gov.in",
    officialPortalLabel: "Labour Ministry Portal",
    applySteps: [
      "Verify eligibility details on labour.gov.in (or e-Shram/UMANG) and enroll at your nearest Common Service Centre (CSC) if aged 18\u201340.",
      "Keep non-sensitive documents ready: e-Shram card (if held), self-declaration of unorganized work income under \u20B915,000/month, and savings passbook copy.",
      "Collect your Maan-Dhan Pension Card and verify monthly auto-debit contribution entries in your bank passbook or UMANG app."
    ],
    targetCategories: ["labourer"],
    minAge: 18,
    maxAge: 40,
    maxIncomeBand: "1l_to_2_5l",
    benefit: "Assured minimum pension of Rs 3,000/month after age 60, with matching 50:50 contribution by the Central Government.",
    benefitHi: "60 \u0935\u0930\u094D\u0937 \u0915\u0947 \u092C\u093E\u0926 \u20B93,000 \u092A\u094D\u0930\u0924\u093F\u092E\u093E\u0939 \u0938\u0941\u0928\u093F\u0936\u094D\u091A\u093F\u0924 \u092A\u0947\u0902\u0936\u0928, \u0938\u0930\u0915\u093E\u0930 \u0926\u094D\u0935\u093E\u0930\u093E \u092C\u0930\u093E\u092C\u0930 \u0905\u0902\u0936\u0926\u093E\u0928\u0964",
    risks: [
      "Auto-debit bounces from low balance interrupt contribution streaks.",
      "Already being enrolled in EPFO/ESIC/NPS makes a worker ineligible."
    ],
    risksHi: [
      "\u0916\u093E\u0924\u0947 \u092E\u0947\u0902 \u092A\u0930\u094D\u092F\u093E\u092A\u094D\u0924 \u0930\u093E\u0936\u093F \u0928 \u0939\u094B\u0928\u0947 \u092A\u0930 \u0911\u091F\u094B-\u0921\u0947\u092C\u093F\u091F \u092B\u0947\u0932 \u0939\u094B \u0938\u0915\u0924\u093E \u0939\u0948\u0964",
      "\u0908\u092A\u0940\u090F\u092B\u0913/\u0908\u090F\u0938\u0906\u0908\u0938\u0940/\u090F\u0928\u092A\u0940\u090F\u0938 \u0938\u0926\u0938\u094D\u092F \u0907\u0938 \u092F\u094B\u091C\u0928\u093E \u0915\u0947 \u092A\u093E\u0924\u094D\u0930 \u0928\u0939\u0940\u0902 \u0939\u0948\u0902\u0964"
    ],
    plan: {
      when: "Enroll while aged between 18 and 40 years with unorganized worker income below Rs 15,000/month.",
      how: "Self-enroll with e-Shram card/savings passbook details and set up modest monthly contribution (Rs 55\u2013200).",
      where: "Common Service Centre (CSC) or official portal maandhan.in."
    },
    planHi: {
      when: "18 \u0938\u0947 40 \u0935\u0930\u094D\u0937 \u0915\u0940 \u0906\u092F\u0941 \u0915\u0947 \u092C\u0940\u091A, \u092E\u093E\u0938\u093F\u0915 \u0906\u092F \u20B915,000 \u0938\u0947 \u0915\u092E \u0939\u094B\u0928\u0947 \u092A\u0930 \u092A\u0902\u091C\u0940\u0915\u0930\u0923 \u0915\u0930\u0947\u0902\u0964",
      how: "\u0908-\u0936\u094D\u0930\u092E \u0915\u093E\u0930\u094D\u0921 \u0914\u0930 \u092C\u091A\u0924 \u0916\u093E\u0924\u0947 \u0915\u0947 \u0938\u093E\u0925 \u20B955\u2013\u20B9200 \u092E\u093E\u0938\u093F\u0915 \u0905\u0902\u0936\u0926\u093E\u0928 \u091A\u0941\u0928\u0947\u0902\u0964",
      where: "\u0915\u0949\u092E\u0928 \u0938\u0930\u094D\u0935\u093F\u0938 \u0938\u0947\u0902\u091F\u0930 (\u0938\u0940\u090F\u0938\u0938\u0940) \u092F\u093E \u0906\u0927\u093F\u0915\u093E\u0930\u093F\u0915 \u092A\u094B\u0930\u094D\u091F\u0932 maandhan.in\u0964"
    }
  },
  {
    id: "mgnrega",
    name: "MGNREGA Guaranteed Wage DBT",
    nameHi: "\u092E\u0928\u0930\u0947\u0917\u093E \u092E\u091C\u0926\u0942\u0930\u0940 \u0921\u0940\u092C\u0940\u091F\u0940 \u092F\u094B\u091C\u0928\u093E",
    authority: "Ministry of Rural Development",
    authorityHi: "\u0917\u094D\u0930\u093E\u092E\u0940\u0923 \u0935\u093F\u0915\u093E\u0938 \u092E\u0902\u0924\u094D\u0930\u093E\u0932\u092F",
    officialUrl: "https://nrega.dord.gov.in",
    officialPortalLabel: "MGNREGA Official Portal",
    applySteps: [
      "Apply for a household Job Card at your local Gram Panchayat office, then request work in writing at least 14 days ahead.",
      "Keep non-sensitive documents ready: household adult details, passport-size photos, local residence proof, and passbook name matching your Job Card.",
      "Track your Job Card, muster roll attendance, and wage Fund Transfer Order (FTO) status publicly on nrega.dord.gov.in."
    ],
    targetCategories: ["labourer"],
    minAge: 18,
    maxAge: 75,
    rationPref: ["aay", "phh_bpl", "apl", "none"],
    benefit: "Legal guarantee of 100 days of wage employment per rural household per financial year, credited via Aadhaar-based DBT.",
    benefitHi: "\u092A\u094D\u0930\u0924\u094D\u092F\u0947\u0915 \u0917\u094D\u0930\u093E\u092E\u0940\u0923 \u092A\u0930\u093F\u0935\u093E\u0930 \u0915\u094B \u0935\u0930\u094D\u0937 \u092E\u0947\u0902 100 \u0926\u093F\u0928 \u0915\u0947 \u0930\u094B\u091C\u0917\u093E\u0930 \u0915\u0940 \u0917\u093E\u0930\u0902\u091F\u0940 \u0914\u0930 \u0938\u0940\u0927\u0940 \u092E\u091C\u0926\u0942\u0930\u0940 \u092D\u0941\u0917\u0924\u093E\u0928\u0964",
    risks: [
      "ABPS rejection if the worker's bank account is not mapped in NPCI.",
      "Job card spelling difference from bank records stalls FTO (Fund Transfer Order) release."
    ],
    risksHi: [
      "\u0916\u093E\u0924\u093E \u090F\u0928\u092A\u0940\u0938\u0940\u0906\u0908 \u0938\u0947 \u0932\u093F\u0902\u0915 \u0928 \u0939\u094B\u0928\u0947 \u092A\u0930 \u090F\u092C\u0940\u092A\u0940\u090F\u0938 \u092E\u091C\u0926\u0942\u0930\u0940 \u092D\u0941\u0917\u0924\u093E\u0928 \u0930\u0941\u0915 \u091C\u093E\u0924\u093E \u0939\u0948\u0964",
      "\u091C\u0949\u092C \u0915\u093E\u0930\u094D\u0921 \u0914\u0930 \u092C\u0948\u0902\u0915 \u0930\u093F\u0915\u0949\u0930\u094D\u0921 \u092E\u0947\u0902 \u0928\u093E\u092E \u0905\u0932\u0917 \u0939\u094B\u0928\u0947 \u0938\u0947 \u092D\u0941\u0917\u0924\u093E\u0928 \u0905\u091F\u0915 \u0938\u0915\u0924\u093E \u0939\u0948\u0964"
    ],
    plan: {
      when: "Request Job Card anytime; demand work at least 14 days in advance.",
      how: "Apply with household adult details at the Gram Panchayat; verify your muster roll entry and NPCI status.",
      where: "Local Gram Panchayat office (track job card status safely on nrega.dord.gov.in)."
    },
    planHi: {
      when: "\u0915\u092D\u0940 \u092D\u0940 \u091C\u0949\u092C \u0915\u093E\u0930\u094D\u0921 \u092C\u0928\u0935\u093E\u090F\u0902; \u0915\u093E\u092E \u0915\u0940 \u092E\u093E\u0902\u0917 \u0915\u092E \u0938\u0947 \u0915\u092E 14 \u0926\u093F\u0928 \u092A\u0939\u0932\u0947 \u0915\u0930\u0947\u0902\u0964",
      how: "\u0917\u094D\u0930\u093E\u092E \u092A\u0902\u091A\u093E\u092F\u0924 \u092E\u0947\u0902 \u0906\u0935\u0947\u0926\u0928 \u0926\u0947\u0902 \u0914\u0930 \u092E\u0938\u094D\u091F\u0930 \u0930\u094B\u0932 \u0935 \u090F\u0928\u092A\u0940\u0938\u0940\u0906\u0908 \u0938\u094D\u0925\u093F\u0924\u093F \u091C\u093E\u0902\u091A\u0924\u0947 \u0930\u0939\u0947\u0902\u0964",
      where: "\u0938\u094D\u0925\u093E\u0928\u0940\u092F \u0917\u094D\u0930\u093E\u092E \u092A\u0902\u091A\u093E\u092F\u0924 \u0915\u093E\u0930\u094D\u092F\u093E\u0932\u092F (\u0906\u0927\u093F\u0915\u093E\u0930\u093F\u0915 \u092A\u094B\u0930\u094D\u091F\u0932: nrega.dord.gov.in)\u0964"
    }
  },
  {
    id: "pmuy",
    name: "PM Ujjwala Yojana (LPG Subsidy DBT)",
    nameHi: "\u092A\u094D\u0930\u0927\u093E\u0928\u092E\u0902\u0924\u094D\u0930\u0940 \u0909\u091C\u094D\u091C\u094D\u0935\u0932\u093E \u092F\u094B\u091C\u0928\u093E (\u090F\u0932\u092A\u0940\u091C\u0940 \u0938\u092C\u094D\u0938\u093F\u0921\u0940)",
    authority: "Ministry of Petroleum & Natural Gas",
    authorityHi: "\u092A\u0947\u091F\u094D\u0930\u094B\u0932\u093F\u092F\u092E \u090F\u0935\u0902 \u092A\u094D\u0930\u093E\u0915\u0943\u0924\u093F\u0915 \u0917\u0948\u0938 \u092E\u0902\u0924\u094D\u0930\u093E\u0932\u092F",
    officialUrl: "https://www.pmuy.gov.in",
    officialPortalLabel: "PMUY Official Portal",
    applySteps: [
      "Apply online via pmuy.gov.in or submit a paper form at your nearest Indane, HP Gas, or Bharatgas distributor.",
      "Keep non-sensitive documents ready: BPL/AAY ration card or family composition proof, residence proof, and recent photograph of the adult woman applicant.",
      "Collect your LPG consumer number and confirm refill subsidy credits directly in your passbook after completing distributor e-KYC."
    ],
    targetCategories: ["women_children", "labourer", "general"],
    minAge: 18,
    maxAge: 100,
    genderRule: "female",
    rationPref: ["aay", "phh_bpl"],
    benefit: "Deposit-free LPG connection support plus targeted refill subsidy transferred directly to the adult woman's bank account.",
    benefitHi: "\u0928\u093F\u0903\u0936\u0941\u0932\u094D\u0915 \u090F\u0932\u092A\u0940\u091C\u0940 \u0917\u0948\u0938 \u0915\u0928\u0947\u0915\u094D\u0936\u0928 \u0938\u0939\u093E\u092F\u0924\u093E \u0914\u0930 \u0930\u093F\u092B\u093F\u0932 \u0938\u092C\u094D\u0938\u093F\u0921\u0940 \u0938\u0940\u0927\u0947 \u092E\u0939\u093F\u0932\u093E \u0915\u0947 \u0916\u093E\u0924\u0947 \u092E\u0947\u0902\u0964",
    risks: [
      "Biometric e-KYC pending with the gas distributor pauses refill subsidies.",
      "Subsidy goes to the most recently NPCI-seeded bank account \u2014 check if you opened another account."
    ],
    risksHi: [
      "\u0917\u0948\u0938 \u090F\u091C\u0947\u0902\u0938\u0940 \u092E\u0947\u0902 \u0908-\u0915\u0947\u0935\u093E\u0908\u0938\u0940 \u0932\u0902\u092C\u093F\u0924 \u0939\u094B\u0928\u0947 \u092A\u0930 \u0938\u092C\u094D\u0938\u093F\u0921\u0940 \u0930\u0941\u0915 \u0938\u0915\u0924\u0940 \u0939\u0948\u0964",
      "\u0938\u092C\u094D\u0938\u093F\u0921\u0940 \u0938\u092C\u0938\u0947 \u0939\u093E\u0932 \u0939\u0940 \u092E\u0947\u0902 \u090F\u0928\u092A\u0940\u0938\u0940\u0906\u0908 \u0938\u0947 \u091C\u0941\u0921\u093C\u0947 \u092C\u0948\u0902\u0915 \u0916\u093E\u0924\u0947 \u092E\u0947\u0902 \u091C\u093E\u0924\u0940 \u0939\u0948\u0964"
    ],
    plan: {
      when: "Open anytime for eligible adult women without an existing household LPG connection.",
      how: "Complete distributor e-KYC and verify your DBT-linked bank account once a year.",
      where: "Nearest Indane / HP / Bharatgas distributor or pmuy.gov.in."
    },
    planHi: {
      when: "\u092F\u0926\u093F \u0918\u0930 \u092E\u0947\u0902 \u092A\u0939\u0932\u0947 \u0938\u0947 \u090F\u0932\u092A\u0940\u091C\u0940 \u0915\u0928\u0947\u0915\u094D\u0936\u0928 \u0928\u0939\u0940\u0902 \u0939\u0948 \u0924\u094B \u0915\u092D\u0940 \u092D\u0940 \u0906\u0935\u0947\u0926\u0928 \u0915\u0930\u0947\u0902\u0964",
      how: "\u0917\u0948\u0938 \u090F\u091C\u0947\u0902\u0938\u0940 \u092E\u0947\u0902 \u0908-\u0915\u0947\u0935\u093E\u0908\u0938\u0940 \u092A\u0942\u0930\u093E \u0915\u0930\u0947\u0902 \u0914\u0930 \u0905\u092A\u0928\u093E \u0921\u0940\u092C\u0940\u091F\u0940 \u0916\u093E\u0924\u093E \u091C\u093E\u0902\u091A\u0947\u0902\u0964",
      where: "\u0928\u091C\u0926\u0940\u0915\u0940 \u0917\u0948\u0938 \u0935\u093F\u0924\u0930\u0915 \u092F\u093E \u0906\u0927\u093F\u0915\u093E\u0930\u093F\u0915 \u092A\u094B\u0930\u094D\u091F\u0932 pmuy.gov.in\u0964"
    }
  },
  {
    id: "pmjay",
    name: "Ayushman Bharat PM-JAY Health Cover",
    nameHi: "\u0906\u092F\u0941\u0937\u094D\u092E\u093E\u0928 \u092D\u093E\u0930\u0924 \u092A\u0940\u090F\u092E-\u091C\u0947\u090F\u0935\u093E\u0908 \u0938\u094D\u0935\u093E\u0938\u094D\u0925\u094D\u092F \u0938\u0941\u0930\u0915\u094D\u0937\u093E",
    authority: "National Health Authority",
    authorityHi: "\u0930\u093E\u0937\u094D\u091F\u094D\u0930\u0940\u092F \u0938\u094D\u0935\u093E\u0938\u094D\u0925\u094D\u092F \u092A\u094D\u0930\u093E\u0927\u093F\u0915\u0930\u0923",
    officialUrl: "https://beneficiary.nha.gov.in",
    officialPortalLabel: "PM-JAY Beneficiary Portal",
    applySteps: [
      "Check free family eligibility on beneficiary.nha.gov.in or visit the Ayushman Mitra desk at any empanelled hospital or CSC.",
      "Keep non-sensitive documents ready: state ration card / family ID card and photo ID proof showing matching family member names.",
      "Download your verified Ayushman Card for free from the official portal or collect it at the CSC / hospital desk before admission."
    ],
    targetCategories: ["women_children", "student", "pensioner", "labourer", "general"],
    minAge: 0,
    maxAge: 120,
    maxIncomeBand: "2_5l_to_5l",
    benefit: "Cashless hospital treatment cover up to Rs 5 lakh per family per year at empanelled public and private hospitals.",
    benefitHi: "\u0938\u0942\u091A\u0940\u092C\u0926\u094D\u0927 \u0938\u0930\u0915\u093E\u0930\u0940 \u0914\u0930 \u0928\u093F\u091C\u0940 \u0905\u0938\u094D\u092A\u0924\u093E\u0932\u094B\u0902 \u092E\u0947\u0902 \u092A\u094D\u0930\u0924\u093F \u092A\u0930\u093F\u0935\u093E\u0930 \u092A\u094D\u0930\u0924\u093F \u0935\u0930\u094D\u0937 \u20B95 \u0932\u093E\u0916 \u0924\u0915 \u0928\u093F\u0903\u0936\u0941\u0932\u094D\u0915 \u0915\u0948\u0936\u0932\u0947\u0938 \u0907\u0932\u093E\u091C\u0964",
    risks: [
      "Beware of fake WhatsApp links charging 'Rs 500 to download Ayushman Card' \u2014 verification is free at government centres.",
      "Family name spelling mismatch between ration card and ID slows hospital pre-authorization."
    ],
    risksHi: [
      "\u0935\u094D\u0939\u093E\u091F\u094D\u0938\u090F\u092A \u092A\u0930 '\u20B9500 \u092E\u0947\u0902 \u0906\u092F\u0941\u0937\u094D\u092E\u093E\u0928 \u0915\u093E\u0930\u094D\u0921' \u091C\u0948\u0938\u0947 \u092B\u0930\u094D\u091C\u0940 \u0932\u093F\u0902\u0915 \u0938\u0947 \u092C\u091A\u0947\u0902; \u0938\u0930\u0915\u093E\u0930\u0940 \u0915\u0947\u0902\u0926\u094D\u0930 \u092A\u0930 \u092F\u0939 \u0928\u093F\u0903\u0936\u0941\u0932\u094D\u0915 \u0939\u0948\u0964",
      "\u0930\u093E\u0936\u0928 \u0915\u093E\u0930\u094D\u0921 \u0914\u0930 \u092A\u0939\u091A\u093E\u0928 \u092A\u0924\u094D\u0930 \u092E\u0947\u0902 \u0928\u093E\u092E \u0905\u0902\u0924\u0930 \u0939\u094B\u0928\u0947 \u092A\u0930 \u0907\u0932\u093E\u091C \u0938\u094D\u0935\u0940\u0915\u0943\u0924\u093F \u092E\u0947\u0902 \u0926\u0947\u0930\u0940 \u0939\u094B\u0924\u0940 \u0939\u0948\u0964"
    ],
    plan: {
      when: "Verify family eligibility anytime before hospitalization (and note senior 70+ coverage rules where notified).",
      how: "Check eligibility with your ration card/family ID and visit the Ayushman Mitra desk for cashless admission.",
      where: "Empanelled hospital Ayushman Mitra desk, CSC, or official portal beneficiary.nha.gov.in."
    },
    planHi: {
      when: "\u0915\u092D\u0940 \u092D\u0940 \u092A\u0930\u093F\u0935\u093E\u0930 \u0915\u0940 \u092A\u093E\u0924\u094D\u0930\u0924\u093E \u091C\u093E\u0902\u091A \u0932\u0947\u0902\u0964",
      how: "\u0930\u093E\u0936\u0928 \u0915\u093E\u0930\u094D\u0921 \u092F\u093E \u092A\u0930\u093F\u0935\u093E\u0930 \u0906\u0908\u0921\u0940 \u0938\u0947 \u092A\u093E\u0924\u094D\u0930\u0924\u093E \u091C\u093E\u0902\u091A\u0947\u0902 \u0914\u0930 \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u092E\u0947\u0902 \u0906\u092F\u0941\u0937\u094D\u092E\u093E\u0928 \u092E\u093F\u0924\u094D\u0930 \u0938\u0947 \u0938\u0902\u092A\u0930\u094D\u0915 \u0915\u0930\u0947\u0902\u0964",
      where: "\u0938\u0942\u091A\u0940\u092C\u0926\u094D\u0927 \u0905\u0938\u094D\u092A\u0924\u093E\u0932 \u0915\u093E \u0906\u092F\u0941\u0937\u094D\u092E\u093E\u0928 \u092E\u093F\u0924\u094D\u0930 \u0921\u0947\u0938\u094D\u0915, \u0938\u0940\u090F\u0938\u0938\u0940, \u092F\u093E beneficiary.nha.gov.in\u0964"
    }
  },
  {
    id: "nfbs",
    name: "National Family Benefit Scheme (NFBS)",
    nameHi: "\u0930\u093E\u0937\u094D\u091F\u094D\u0930\u0940\u092F \u092A\u093E\u0930\u093F\u0935\u093E\u0930\u093F\u0915 \u0932\u093E\u092D \u092F\u094B\u091C\u0928\u093E",
    authority: "NSAP / Ministry of Rural Development",
    authorityHi: "\u090F\u0928\u090F\u0938\u090F\u092A\u0940 / \u0917\u094D\u0930\u093E\u092E\u0940\u0923 \u0935\u093F\u0915\u093E\u0938 \u092E\u0902\u0924\u094D\u0930\u093E\u0932\u092F",
    officialUrl: "https://www.myscheme.gov.in",
    officialPortalLabel: "myScheme Official Portal",
    applySteps: [
      "Check your state's NFBS application channel on myscheme.gov.in, or visit the Block / Tehsil Social Welfare Office with no middleman fees.",
      "Keep non-sensitive documents ready: official death certificate of the primary breadwinner, BPL/income proof, age proof, and surviving applicant's passbook copy.",
      "Collect a stamped submission receipt and track lump-sum grant approval status via your state e-District or Social Welfare portal."
    ],
    targetCategories: ["women_children", "pensioner", "labourer", "general"],
    minAge: 18,
    maxAge: 120,
    rationPref: ["aay", "phh_bpl"],
    benefit: "One-time lump-sum grant of Rs 20,000 via DBT to a BPL household on the death of the primary breadwinner (aged 18\u201359).",
    benefitHi: "\u092A\u0930\u093F\u0935\u093E\u0930 \u0915\u0947 \u092E\u0941\u0916\u094D\u092F \u0915\u092E\u093E\u0928\u0947 \u0935\u093E\u0932\u0947 (18\u201359 \u0935\u0930\u094D\u0937) \u0915\u0947 \u0928\u093F\u0927\u0928 \u092A\u0930 \u092C\u0940\u092A\u0940\u090F\u0932 \u092A\u0930\u093F\u0935\u093E\u0930 \u0915\u094B \u20B920,000 \u0915\u0940 \u090F\u0915\u092E\u0941\u0936\u094D\u0924 \u0938\u0939\u093E\u092F\u0924\u093E\u0964",
    risks: [
      "Delayed submission beyond state time limits may require condonation approval.",
      "Ensure the surviving head's bank account is active and NPCI-mapped before applying."
    ],
    risksHi: [
      "\u0930\u093E\u091C\u094D\u092F \u0915\u0940 \u0938\u092E\u092F \u0938\u0940\u092E\u093E \u0915\u0947 \u092C\u093E\u0926 \u0906\u0935\u0947\u0926\u0928 \u0926\u0947\u0928\u0947 \u092A\u0930 \u0905\u0924\u093F\u0930\u093F\u0915\u094D\u0924 \u0905\u0928\u0941\u092E\u094B\u0926\u0928 \u0915\u0940 \u0906\u0935\u0936\u094D\u092F\u0915\u0924\u093E \u092A\u0921\u093C \u0938\u0915\u0924\u0940 \u0939\u0948\u0964",
      "\u0906\u0935\u0947\u0926\u0928 \u0938\u0947 \u092A\u0939\u0932\u0947 \u0906\u0935\u0947\u0926\u0915 \u0915\u093E \u092C\u0948\u0902\u0915 \u0916\u093E\u0924\u093E \u0938\u0915\u094D\u0930\u093F\u092F \u0914\u0930 \u090F\u0928\u092A\u0940\u0938\u0940\u0906\u0908 \u0938\u0947 \u0932\u093F\u0902\u0915 \u0930\u0916\u0947\u0902\u0964"
    ],
    plan: {
      when: "Apply as soon as possible after obtaining the death certificate.",
      how: "Submit BPL proof, death certificate, and applicant passbook copy with no middleman fees.",
      where: "Block Development Office / Tehsil Social Welfare Office or state e-district portal."
    },
    planHi: {
      when: "\u092E\u0943\u0924\u094D\u092F\u0941 \u092A\u094D\u0930\u092E\u093E\u0923 \u092A\u0924\u094D\u0930 \u092A\u094D\u0930\u093E\u092A\u094D\u0924 \u0939\u094B\u0928\u0947 \u0915\u0947 \u0924\u0941\u0930\u0902\u0924 \u092C\u093E\u0926 \u0906\u0935\u0947\u0926\u0928 \u0915\u0930\u0947\u0902\u0964",
      how: "\u092C\u0940\u092A\u0940\u090F\u0932 \u092A\u094D\u0930\u092E\u093E\u0923, \u092E\u0943\u0924\u094D\u092F\u0941 \u092A\u094D\u0930\u092E\u093E\u0923 \u092A\u0924\u094D\u0930 \u0914\u0930 \u092A\u093E\u0938\u092C\u0941\u0915 \u092A\u094D\u0930\u0924\u093F \u0915\u0947 \u0938\u093E\u0925 \u0928\u093F\u0903\u0936\u0941\u0932\u094D\u0915 \u0906\u0935\u0947\u0926\u0928 \u0915\u0930\u0947\u0902\u0964",
      where: "\u092C\u094D\u0932\u0949\u0915 / \u0924\u0939\u0938\u0940\u0932 \u0938\u092E\u093E\u091C \u0915\u0932\u094D\u092F\u093E\u0923 \u0915\u093E\u0930\u094D\u092F\u093E\u0932\u092F \u092F\u093E \u0930\u093E\u091C\u094D\u092F \u0908-\u0921\u093F\u0938\u094D\u091F\u094D\u0930\u093F\u0915\u094D\u091F \u092A\u094B\u0930\u094D\u091F\u0932\u0964"
    }
  },
  {
    id: "pm_vishwakarma",
    name: "PM Vishwakarma Artisan Support",
    nameHi: "\u092A\u0940\u090F\u092E \u0935\u093F\u0936\u094D\u0935\u0915\u0930\u094D\u092E\u093E \u0915\u093E\u0930\u0940\u0917\u0930 \u0938\u0939\u093E\u092F\u0924\u093E \u092F\u094B\u091C\u0928\u093E",
    authority: "Ministry of Micro, Small & Medium Enterprises",
    authorityHi: "\u0938\u0942\u0915\u094D\u0937\u094D\u092E, \u0932\u0918\u0941 \u0914\u0930 \u092E\u0927\u094D\u092F\u092E \u0909\u0926\u094D\u092F\u092E \u092E\u0902\u0924\u094D\u0930\u093E\u0932\u092F",
    officialUrl: "https://www.pmvishwakarma.gov.in",
    officialPortalLabel: "PM Vishwakarma Portal",
    applySteps: [
      "Confirm your trade is in the 18 eligible artisan categories on pmvishwakarma.gov.in, then register free at your nearest Common Service Centre (CSC).",
      "Keep non-sensitive documents ready: family ration card copy, basic craft/trade proof, and passbook front page of your active savings account.",
      "Track the 3-stage verification (Gram Panchayat/ULB \u2192 District \u2192 Screening Committee) and download your PM Vishwakarma ID certificate from the portal."
    ],
    targetCategories: ["labourer", "general"],
    minAge: 18,
    maxAge: 75,
    benefit: "Skill training stipend (Rs 500/day), toolkit e-voucher up to Rs 15,000, and collateral-free enterprise credit support.",
    benefitHi: "\u092A\u094D\u0930\u0936\u093F\u0915\u094D\u0937\u0923 \u092D\u0924\u094D\u0924\u093E (\u20B9500/\u0926\u093F\u0928), \u20B915,000 \u0924\u0915 \u091F\u0942\u0932\u0915\u093F\u091F \u0938\u0939\u093E\u092F\u0924\u093E \u0914\u0930 \u092C\u093F\u0928\u093E \u0917\u093E\u0930\u0902\u091F\u0940 \u090B\u0923 \u0938\u0941\u0935\u093F\u0927\u093E\u0964",
    risks: [
      "Unofficial apps or SMS links demanding 'registration fee' are scams.",
      "Requires 3-stage verification (Gram Panchayat/ULB \u2192 District \u2192 Screening Committee)."
    ],
    risksHi: [
      "\u092A\u0902\u091C\u0940\u0915\u0930\u0923 \u0936\u0941\u0932\u094D\u0915 \u092E\u093E\u0902\u0917\u0928\u0947 \u0935\u093E\u0932\u0947 \u0905\u0928\u094C\u092A\u091A\u093E\u0930\u093F\u0915 \u0910\u092A \u092F\u093E \u090F\u0938\u090F\u092E\u090F\u0938 \u0932\u093F\u0902\u0915 \u092B\u0930\u094D\u091C\u0940 \u0939\u0948\u0902\u0964",
      "\u0907\u0938 \u092F\u094B\u091C\u0928\u093E \u092E\u0947\u0902 \u0924\u0940\u0928-\u091A\u0930\u0923\u0940\u092F \u0938\u0924\u094D\u092F\u093E\u092A\u0928 \u0939\u094B\u0924\u093E \u0939\u0948\u0964"
    ],
    plan: {
      when: "Apply anytime if engaged in one of the 18 traditional artisan/craft trades.",
      how: "Register free via biometric verification at a CSC with family ration details.",
      where: "Nearest Common Service Centre (CSC) or official portal pmvishwakarma.gov.in."
    },
    planHi: {
      when: "\u092F\u0926\u093F \u0906\u092A 18 \u092A\u093E\u0930\u0902\u092A\u0930\u093F\u0915 \u0915\u093E\u0930\u0940\u0917\u0930 \u0935\u094D\u092F\u0935\u0938\u093E\u092F\u094B\u0902 \u092E\u0947\u0902 \u0938\u0947 \u0915\u093F\u0938\u0940 \u092E\u0947\u0902 \u0915\u093E\u0930\u094D\u092F\u0930\u0924 \u0939\u0948\u0902 \u0924\u094B \u0915\u092D\u0940 \u092D\u0940 \u0906\u0935\u0947\u0926\u0928 \u0915\u0930\u0947\u0902\u0964",
      how: "\u0938\u0940\u090F\u0938\u0938\u0940 \u0915\u0947\u0902\u0926\u094D\u0930 \u092A\u0930 \u0928\u093F\u0903\u0936\u0941\u0932\u094D\u0915 \u092C\u093E\u092F\u094B\u092E\u0947\u091F\u094D\u0930\u093F\u0915 \u092A\u0902\u091C\u0940\u0915\u0930\u0923 \u0915\u0930\u093E\u090F\u0902\u0964",
      where: "\u0928\u091C\u0926\u0940\u0915\u0940 \u0938\u0940\u090F\u0938\u0938\u0940 \u092F\u093E \u0906\u0927\u093F\u0915\u093E\u0930\u093F\u0915 \u092A\u094B\u0930\u094D\u091F\u0932 pmvishwakarma.gov.in\u0964"
    }
  }
];

// api/schemes.ts
var schemes = schemes_default;
function getSchemesPayload() {
  return {
    updatedAt: "2026-12-22",
    count: schemes.length,
    schemes
  };
}
function handler2(req, res) {
  if (req.method && req.method !== "GET") {
    res.setHeader?.("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  res.setHeader?.("Content-Type", "application/json; charset=utf-8");
  res.setHeader?.("Cache-Control", "public, max-age=3600");
  return res.status(200).json(getSchemesPayload());
}

// server.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var isProduction = process.env.NODE_ENV === "production";
var PORT = Number(process.env.PORT ?? 3e3);
async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));
  app.post("/api/tts", (req, res) => {
    void handler(req, res);
  });
  app.get("/api/schemes", (req, res) => {
    handler2(req, res);
  });
  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "..", "dist");
    const fallbackDist = path.resolve(__dirname, "dist");
    const staticDir = fs.existsSync(distDir) ? distDir : fallbackDist;
    app.use(express.static(staticDir));
    app.use((_req, res) => {
      res.sendFile(path.join(staticDir, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`JanSahaay server listening on http://localhost:${PORT}`);
  });
}
void startServer();

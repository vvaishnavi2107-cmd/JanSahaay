import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import ttsHandler, { SARVAM_LANG_MAP } from '../../api/tts';
import { AUTH_VOICE_COPY } from '../data/authVoiceCopy';
import type { LangCode } from '../data/langMeta';
import { UI_COPY } from '../i18n';
import { formatConversationalText } from './ttsClient';
import {
  formatExistingPhoneNotice,
  getFriendlyAuthError,
  getVaultOwnerKeyForPhone,
  hashPhoneNumber,
  normalizeIndianPhone,
} from '../lib/firebase';

const ALL_LANGS: LangCode[] = ['en', 'hi', 'kn', 'te', 'ta', 'mr', 'bn', 'gu', 'ml', 'pa'];

function makeMockRes() {
  const headers: Record<string, string> = {};
  let statusCode = 200;
  let jsonBody: unknown = null;
  const res = {
    setHeader(name: string, value: string) {
      headers[name] = value;
    },
    status(code: number) {
      statusCode = code;
      return res;
    },
    json(body: unknown) {
      jsonBody = body;
      return res;
    },
  };
  return {
    res,
    getStatus: () => statusCode,
    getJson: () => jsonBody as Record<string, unknown>,
    getHeaders: () => headers,
  };
}

test('All 10 languages are rebranded to JanSahaay with Hybrid API badge', () => {
  for (const lang of ALL_LANGS) {
    const copy = UI_COPY[lang];
    assert.equal(copy.brand, 'JanSahaay', `brand mismatch for ${lang}`);
    assert.ok(copy.tagline.length > 0, `tagline missing for ${lang}`);
    assert.ok(!/zero servers/i.test(copy.splash.kicker3), `legacy kicker3 in ${lang}`);
    assert.ok(AUTH_VOICE_COPY[lang].phoneSignInBtn.length > 0, `auth copy missing for ${lang}`);
    assert.ok(lang in SARVAM_LANG_MAP, `SARVAM_LANG_MAP missing ${lang}`);
  }
});

test('normalizeIndianPhone validates Indian mobile numbers strictly to E.164', () => {
  assert.equal(normalizeIndianPhone('9876543210'), '+919876543210');
  assert.equal(normalizeIndianPhone('+91 98765 43210'), '+919876543210');
  assert.equal(normalizeIndianPhone('098765-43210'), '+919876543210');
  assert.equal(normalizeIndianPhone('1234567890'), null);
  assert.equal(normalizeIndianPhone('98765'), null);
});

test('hashPhoneNumber returns deterministic SHA-256 hex without leaking raw digits', async () => {
  const hash1 = await hashPhoneNumber('+919876543210');
  const hash2 = await hashPhoneNumber('+91 9876543210');
  assert.match(hash1, /^[a-f0-9]{64}$/);
  assert.equal(hash1, hash2);
  assert.ok(!hash1.includes('9876543210'));
});

test('formatConversationalText cleans URLs, currency ranges, and punctuation symbols', () => {
  const en = formatConversationalText(
    'Benefit: ₹1,000–₹2,000 · Apply at https://dbtbharat.gov.in/test • Bank/CSC ↗',
    'en'
  );
  assert.ok(en.includes('rupees 1,000 to 2,000'));
  assert.ok(en.includes('the official portal'));
  assert.ok(en.includes('Bank or CSC'));
  assert.ok(!en.includes('https://'));
  assert.ok(!en.includes('↗'));
  assert.ok(!en.includes('•'));

  const hi = formatConversationalText('लाभ ₹2,000 · बैंक/CSC', 'hi');
  assert.ok(hi.includes('रुपये 2,000'));
  assert.ok(hi.includes('या'));
});

test('api/tts rejects non-POST with 405', async () => {
  const mock = makeMockRes();
  await ttsHandler({ method: 'GET' }, mock.res);
  assert.equal(mock.getStatus(), 405);
  assert.equal(mock.getHeaders().Allow, 'POST');
});

test('api/tts validates language and empty text with 400 fallback', async () => {
  const badLang = makeMockRes();
  await ttsHandler({ method: 'POST', body: { text: 'Hello', lang: 'fr' } }, badLang.res);
  assert.equal(badLang.getStatus(), 400);
  assert.equal(badLang.getJson().fallback, true);

  const emptyText = makeMockRes();
  await ttsHandler({ method: 'POST', body: { text: '   ', lang: 'hi' } }, emptyText.res);
  assert.equal(emptyText.getStatus(), 400);
  assert.equal(emptyText.getJson().fallback, true);
});

test('api/tts returns 503 graceful fallback when SARVAM_API_KEY is unset', async () => {
  const prev = process.env.SARVAM_API_KEY;
  delete process.env.SARVAM_API_KEY;
  try {
    const mock = makeMockRes();
    await ttsHandler({ method: 'POST', body: { text: 'नमस्ते', lang: 'hi' } }, mock.res);
    assert.equal(mock.getStatus(), 503);
    assert.equal(mock.getJson().fallback, true);
  } finally {
    if (prev !== undefined) process.env.SARVAM_API_KEY = prev;
  }
});

test('formatExistingPhoneNotice and getVaultOwnerKeyForPhone enforce 1-phone = 1-profile messaging and isolation', () => {
  const notice = formatExistingPhoneNotice('Asha Devi');
  assert.equal(
    notice,
    'This phone number is already registered as Asha Devi. One profile per phone number is allowed.'
  );
  assert.equal(formatExistingPhoneNotice('   ').includes('Citizen'), true);
  assert.equal(getVaultOwnerKeyForPhone('abc123'), 'phone:abc123');
});

test('firestore.rules enforces users/{phoneHash} uniqueness, immutability, and no deletes', () => {
  const rules = fs.readFileSync('firestore.rules', 'utf8');
  assert.ok(rules.includes('match /users/{phoneHash}'));
  assert.ok(rules.includes('allow get: if request.auth != null;'));
  assert.ok(rules.includes('allow list: if false;'));
  assert.ok(rules.includes('!exists(/databases/$(database)/documents/users/$(phoneHash))'));
  assert.ok(rules.includes('request.resource.data.uid == request.auth.uid'));
  assert.ok(rules.includes('resource.data.uid == request.auth.uid'));
  assert.ok(rules.includes('request.resource.data.uid == resource.data.uid'));
  assert.ok(rules.includes('request.resource.data.phoneHash == resource.data.phoneHash'));
  assert.ok(rules.includes('allow delete: if false;'));
});

test('getFriendlyAuthError maps Firebase Phone Auth error codes cleanly', () => {
  assert.match(
    getFriendlyAuthError({ code: 'auth/invalid-verification-code' }, 'fallback'),
    /Incorrect OTP/i
  );
  assert.match(
    getFriendlyAuthError({ code: 'auth/unauthorized-domain' }, 'fallback'),
    /authorized/i
  );
  assert.match(
    getFriendlyAuthError({ code: 'auth/operation-not-allowed' }, 'fallback'),
    /not enabled/i
  );
  assert.match(
    getFriendlyAuthError({ code: 'auth/billing-not-enabled' }, 'fallback'),
    /SMS delivery/i
  );
  assert.equal(getFriendlyAuthError({ code: 'unknown' }, 'fallback'), 'fallback');
});

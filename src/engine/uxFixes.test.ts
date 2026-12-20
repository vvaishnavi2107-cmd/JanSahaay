import assert from 'node:assert/strict';
import test from 'node:test';
import { LANG_CODES } from '../data/langMeta';
import kbData from '../data/knowledgeBase.json';
import schemesData from '../data/schemes.json';
import { getLocalizedScheme } from '../data/schemesLocalized';
import { UI_COPY } from '../i18n';
import { answerOfflineFaq, type KnowledgeEntry } from './faqMatcher';
import type { SchemeEntry } from './schemeMatcher';
import { pickBestVoice } from './speechHelper';

test('pickBestVoice prioritizes Natural/Neural/Google/Microsoft voices for matching locale and returns null when missing', () => {
  const voices = [
    { name: 'Generic Hindi Voice', lang: 'hi-IN', localService: true },
    { name: 'Microsoft Swara Online (Natural)', lang: 'hi-IN', localService: false },
    { name: 'Google English India', lang: 'en-IN', localService: false },
  ];

  const hiBest = pickBestVoice(voices, 'hi');
  assert.equal(hiBest?.name, 'Microsoft Swara Online (Natural)');

  const enBest = pickBestVoice(voices, 'en');
  assert.equal(enBest?.name, 'Google English India');

  // No Kannada voice installed -> must return null instead of falling back to English
  const knBest = pickBestVoice(voices, 'kn');
  assert.equal(knBest, null);
});

test('UI_COPY provides complete non-empty localized core UI labels for all 10 languages', () => {
  for (const code of LANG_CODES) {
    const c = UI_COPY[code];
    assert.ok(c, `Missing copy for ${code}`);
    assert.ok(c.tabs.profile.trim().length > 0);
    assert.ok(c.profile.title.trim().length > 0);
    assert.ok(c.profile.safetyWarn.trim().length > 0);
    assert.ok(c.schemes.risksToggle.trim().length > 0);
    assert.ok(c.schemes.planToggle.trim().length > 0);
    assert.ok(c.voice.noVoice.trim().length > 0);
    if (code !== 'en') {
      assert.notEqual(c.profile.title, UI_COPY.en.profile.title, `${code} profile title still English`);
      assert.notEqual(c.schemes.title, UI_COPY.en.schemes.title, `${code} schemes title still English`);
      assert.notEqual(c.payment.runBtn, UI_COPY.en.payment.runBtn, `${code} payment button still English`);
      assert.notEqual(c.scam.scanBtn, UI_COPY.en.scam.scanBtn, `${code} scam button still English`);
      assert.notEqual(c.voice.listen, UI_COPY.en.voice.listen, `${code} voice listen still English`);
    }
  }
});

test('getLocalizedScheme returns full Kannada and Hindi card summaries with benefit badges', () => {
  const schemes = schemesData as SchemeEntry[];
  const pmmvy = schemes.find((s) => s.id === 'pmmvy')!;
  const kn = getLocalizedScheme(pmmvy, 'kn');
  const hi = getLocalizedScheme(pmmvy, 'hi');
  const en = getLocalizedScheme(pmmvy, 'en');

  assert.equal(en.benefitBadge, '₹5,000 – ₹6,000');
  assert.match(kn.name, /ಮಾತೃ ವಂದನಾ/);
  assert.match(kn.whoFor, /ಗರ್ಭಿಣಿ/);
  assert.match(hi.name, /मातृ वंदना/);
});

test('faqMatcher responds in Kannada when asked in Kannada', () => {
  const entries = kbData as KnowledgeEntry[];
  const reply = answerOfflineFaq('ಎನ್‌ಪಿಸಿಐ ಡಿಬಿಟಿ ಮ್ಯಾಪಿಂಗ್ ವ್ಯತ್ಯಾಸವೇನು', entries, 'kn');
  assert.equal(reply.mode, 'faq');
  assert.equal(reply.entryId, 'npci_mapper');
  assert.match(reply.text, /Annexure-I/);
  assert.match(reply.text, /ಸರ್ಕಾರಿ/);
});

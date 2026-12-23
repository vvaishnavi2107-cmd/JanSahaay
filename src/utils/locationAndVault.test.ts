import assert from 'node:assert/strict';
import test from 'node:test';
import { getSchemesPayload } from '../../api/schemes';
import { LANG_CODES } from '../data/langMeta';
import { INDIAN_STATES_UTS } from '../data/myBenefitsI18n';
import schemesData from '../data/schemes.json';
import {
  hashRecoveryAnswer,
  normalizeRecoveryAnswer,
  verifyRecoveryAnswer,
} from '../engine/vaultAuth';
import { UI_COPY } from '../i18n';
import { getDefaultLangForState, matchLocationFromCoords } from './locationMatch';

test('matchLocationFromCoords accurately maps major Indian states and languages offline', () => {
  const cases: Array<[number, number, string, string]> = [
    [12.9716, 77.5946, 'Karnataka', 'kn'], // Bengaluru
    [19.076, 72.8777, 'Maharashtra', 'mr'], // Mumbai
    [13.0827, 80.2707, 'Tamil Nadu', 'ta'], // Chennai
    [17.385, 78.4867, 'Telangana', 'te'], // Hyderabad
    [16.5062, 80.648, 'Andhra Pradesh', 'te'], // Vijayawada
    [9.9312, 76.2673, 'Kerala', 'ml'], // Kochi
    [22.5726, 88.3639, 'West Bengal', 'bn'], // Kolkata
    [23.0225, 72.5714, 'Gujarat', 'gu'], // Ahmedabad
    [30.901, 75.8573, 'Punjab', 'pa'], // Ludhiana
    [28.6139, 77.209, 'Delhi (NCT)', 'hi'], // New Delhi
    [26.8467, 80.9462, 'Uttar Pradesh', 'hi'], // Lucknow
    [25.5941, 85.1376, 'Bihar', 'hi'], // Patna
    [26.9124, 75.7873, 'Rajasthan', 'hi'], // Jaipur
    [15.4909, 73.8278, 'Goa', 'en'], // Panaji
  ];

  for (const [lat, lng, expectedState, expectedLang] of cases) {
    const res = matchLocationFromCoords(lat, lng);
    assert.equal(res.matched, true, `expected match for ${expectedState}`);
    assert.equal(res.state, expectedState);
    assert.equal(res.lang, expectedLang);
    assert.ok(
      INDIAN_STATES_UTS.includes(res.state),
      `state ${res.state} missing from INDIAN_STATES_UTS`
    );
  }

  // Out of bounds and invalid values gracefully fall back
  const outside = matchLocationFromCoords(51.5074, -0.1278);
  assert.equal(outside.matched, false);
  assert.equal(outside.lang, 'en');

  const invalid = matchLocationFromCoords(Number.NaN, Number.POSITIVE_INFINITY);
  assert.equal(invalid.matched, false);
  assert.equal(invalid.lang, 'en');

  assert.equal(getDefaultLangForState('Karnataka'), 'kn');
  assert.equal(getDefaultLangForState('Maharashtra'), 'mr');
  assert.equal(getDefaultLangForState('Unknown State'), 'en');
});

test('recovery answer normalization and SHA-256 hashing are case/whitespace insensitive', async () => {
  assert.equal(normalizeRecoveryAnswer('  St. Marys School  '), 'st. marys school');
  const hash = await hashRecoveryAnswer('  St. Marys School ');
  assert.match(hash, /^[0-9a-f]{64}$/);
  assert.ok(!hash.includes('marys'));

  assert.equal(await verifyRecoveryAnswer('st. marys school', hash), true);
  assert.equal(await verifyRecoveryAnswer('  ST. MARYS SCHOOL  ', hash), true);
  assert.equal(await verifyRecoveryAnswer('other school', hash), false);
  assert.equal(await verifyRecoveryAnswer('   ', hash), false);
});

test('UI_COPY provides complete localized locationGate, vaultRecovery, and portalUi for all 10 languages', () => {
  for (const code of LANG_CODES) {
    const c = UI_COPY[code];
    assert.ok(c.locationGate.question.trim().length > 0);
    assert.ok(c.locationGate.allowBtn.trim().length > 0);
    assert.ok(c.locationGate.chooseManuallyBtn.trim().length > 0);
    assert.ok(c.locationGate.privacyNote.trim().length > 0);
    assert.ok(c.vaultRecovery.forgotBtn.trim().length > 0);
    assert.ok(c.vaultRecovery.guestBtn.trim().length > 0);
    assert.ok(c.vaultRecovery.recoveryQuestions.first_school.trim().length > 0);
    assert.ok(c.portalUi.applyOfficialBtn.trim().length > 0);
    assert.ok(c.portalUi.npciBtn.trim().length > 0);
    if (code !== 'en') {
      assert.notEqual(c.locationGate.allowBtn, UI_COPY.en.locationGate.allowBtn);
      assert.notEqual(c.vaultRecovery.forgotBtn, UI_COPY.en.vaultRecovery.forgotBtn);
      assert.notEqual(c.portalUi.applyOfficialBtn, UI_COPY.en.portalUi.applyOfficialBtn);
    }
  }
});

test('schemes.json and api/schemes.ts share verified .gov.in official links and 3 apply steps', () => {
  const payload = getSchemesPayload();
  assert.equal(payload.count, schemesData.length);
  assert.equal(payload.schemes.length, 10);

  for (const s of payload.schemes) {
    assert.match(s.officialUrl, /^https:\/\/([a-z0-9-]+\.)*gov\.in(\/|$)/i);
    assert.ok(s.officialPortalLabel.trim().length > 0);
    assert.equal(s.applySteps.length, 3);
  }
});

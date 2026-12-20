import assert from 'node:assert/strict';
import test from 'node:test';
import type { UserProfile } from '../db';
import kbData from '../data/knowledgeBase.json';
import schemesData from '../data/schemes.json';
import { answerOfflineFaq, type KnowledgeEntry } from './faqMatcher';
import { diagnosePaymentStatus } from './paymentDiagnostics';
import { runScamShieldScan } from './scamShield';
import {
  calculateAgeFromDob,
  formatSafeProfileReport,
  matchSchemesToProfile,
  type SchemeEntry,
} from './schemeMatcher';
import { detectSensitiveData, redactForStorage } from './sensitiveGuard';

const BASE_PROFILE: UserProfile = {
  id: 'current',
  fullName: 'Sunita Devi',
  dob: '1994-05-10',
  state: 'Karnataka',
  category: 'women_children',
  incomeBand: 'below_1l',
  rationCard: 'phh_bpl',
  gender: 'female',
  maritalStatus: 'married',
  hasGirlChildUnder10: true,
  isPregnantOrLactating: true,
  isEnrolledStudent: false,
  isUnorganizedWorker: false,
  hasEshramCard: false,
  hasJobCard: false,
  npciSeededStatus: 'not_seeded',
  bankAccountAge: 'under_6m',
  updatedAt: '2026-12-20T00:00:00.000Z',
};

test('sensitiveGuard detects and redacts Aadhaar, PAN, IFSC, OTP, PIN, CVV, and bank account', () => {
  const sample =
    'Aadhaar 4512 6789 1234 PAN ABCDE1234F IFSC SBIN0001234 OTP 884210 UPI PIN 4455 CVV 912 A/c 1234567890123';
  const check = detectSensitiveData(sample);
  assert.equal(check.triggered, true);
  assert.ok(check.kinds.includes('aadhaar'));
  assert.ok(check.kinds.includes('pan'));
  assert.ok(check.kinds.includes('ifsc'));
  assert.ok(check.kinds.includes('otp'));
  assert.ok(check.kinds.includes('pin'));
  assert.ok(check.kinds.includes('cvv'));
  assert.ok(check.kinds.includes('bank_account'));

  const stored = redactForStorage(sample);
  assert.equal(stored.hadRedactions, true);
  assert.ok(!stored.text.includes('4512 6789 1234'));
  assert.ok(!stored.text.includes('ABCDE1234F'));
  assert.ok(!stored.text.includes('SBIN0001234'));
  assert.ok(!stored.text.includes('884210'));
});

test('schemeMatcher calculates age accurately and matches relevant DBT schemes', () => {
  const ref = new Date(2026, 11, 20); // Dec 20, 2026
  assert.equal(calculateAgeFromDob('1994-05-10', ref), 32);
  assert.equal(calculateAgeFromDob('1994-12-25', ref), 31);
  assert.equal(calculateAgeFromDob('2030-01-01', ref), null);

  const schemes = schemesData as SchemeEntry[];
  const results = matchSchemesToProfile(BASE_PROFILE, schemes, ref);
  const matchedIds = results.filter((r) => r.matched).map((r) => r.scheme.id);
  assert.ok(matchedIds.includes('pmmvy'));
  assert.ok(matchedIds.includes('ssy'));

  const report = formatSafeProfileReport(BASE_PROFILE);
  assert.ok(report.includes('Sunita Devi'));
  assert.ok(report.includes('Strictly excludes Aadhaar, PAN'));
});

test('paymentDiagnostics detects NPCI mismatch, overwrite, hold risk, and returns 3-step ladder', () => {
  const result = diagnosePaymentStatus(
    {
      schemeName: 'PMMVY',
      applicationDate: '2026-08-01',
      expectedAmount: 2000,
      monthsReceived: 1,
      monthsMissed: 2,
      usualCreditDate: '10th',
      smsErrorText: 'DBT failed NPCI mapper inactive account dormant hold PAN ABCDE1234F',
      openedNewAccountRecently: true,
      isAccountDormantOrNew: true,
    },
    BASE_PROFILE
  );
  assert.equal(result.riskLevel, 'high');
  assert.ok(result.flags.some((f) => f.id === 'cbs_npci_mismatch'));
  assert.ok(result.flags.some((f) => f.id === 'last_seeded_overwrite'));
  assert.ok(result.flags.some((f) => f.id === 'account_hold_risk'));
  assert.equal(result.escalationLadder.length, 3);
  assert.equal(result.hadSensitiveRedacted, true);
  assert.ok(!result.redactedSms.includes('ABCDE1234F'));
});

test('scamShield flags all 5 DBT scam categories', () => {
  assert.ok(
    runScamShieldScan('Urgent KYC update required, account blocked today')
      .categories.some((c) => c.id === 'fake_kyc')
  );
  assert.ok(
    runScamShieldScan('Scan QR and enter UPI PIN to receive refund')
      .categories.some((c) => c.id === 'upi_collect')
  );
  assert.ok(
    runScamShieldScan('PM Kisan pending subsidy Rs 6000 click link to claim fee Rs 99')
      .categories.some((c) => c.id === 'fake_dbt_refund')
  );
  assert.ok(
    runScamShieldScan('Pension PPO cancelled renew Jeevan Pramaan share OTP')
      .categories.some((c) => c.id === 'pension_scam')
  );
  assert.ok(
    runScamShieldScan('Install loan.apk for 0% interest instant loan no CIBIL')
      .categories.some((c) => c.id === 'apk_loan')
  );
});

test('faqMatcher blocks sensitive IDs, answers known DBT FAQs, and abstains cleanly', () => {
  const entries = kbData as KnowledgeEntry[];
  const sens = answerOfflineFaq('my aadhaar is 4512 6789 1234', entries, 'en');
  assert.equal(sens.mode, 'sensitive');

  const hitEn = answerOfflineFaq('what is annexure-1 bank form?', entries, 'en');
  assert.equal(hitEn.mode, 'faq');
  assert.equal(hitEn.entryId, 'annexure_1');

  const hitHi = answerOfflineFaq('एनपीसीआई डीबीटी मैपिंग क्या है', entries, 'hi');
  assert.equal(hitHi.mode, 'faq');
  assert.equal(hitHi.entryId, 'npci_mapper');

  const abstain = answerOfflineFaq('tell me the weather in mars', entries, 'en');
  assert.equal(abstain.mode, 'abstain');
});

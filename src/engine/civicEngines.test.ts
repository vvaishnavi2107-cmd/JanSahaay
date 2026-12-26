import assert from 'node:assert/strict';
import test from 'node:test';
import { CIVIC_I18N, CIVIC_LANG_CODES } from '../data/civicI18n';
import { CIVIC_SCHEMES, buildHelpDeskChecklist } from '../data/civicSchemes';
import schemesData from '../data/schemes.json';
import { EMPTY_ABOUT_YOU, evaluateAllSchemes } from './civicEligibility';
import { evaluateNames } from './nameCheck';
import { buildComplaintLetter, diagnosePaymentDelay } from './paymentCheck';
import { askOfflineAssistant } from './tfidfQa';
import { analyzeScamMessage } from './scamGuardNb';
import { isValidLocalPin, sha256Hex, verifyAccessCode } from './vaultAuth';
import { isComplaintOverdue } from '../utils/civicStore';
import {
  detectCivicLangFromCoords,
  detectPreferredCivicLangFromLocale,
} from '../utils/locationMatch';
import { getLocalizedScheme } from '../data/civicSchemeTranslations';
import { getCivicTabCopy } from '../data/civicTabCopy';
import { translateMissingPrompt } from '../data/eligibilityMissingI18n';
import {
  buildLocalizedHelpDeskChecklist,
  getLocalizedCpgramsSteps,
  getLocalizedRtiGuidance,
} from '../data/guideI18n';
import { getAccountExtraCopy } from '../data/accountI18n';
import { getEmailAuthCopy } from '../data/emailAuthI18n';
import { getVoiceScripts, VOICE_SCRIPTS } from '../data/voiceScripts';
import { pickBestVoice, splitSpeechTextChunks } from './speechHelper';
import { formatConversationalText } from './ttsClient';
import {
  GEMINI_TTS_LANG_MAP,
  SARVAM_LANG_MAP,
  isSupportedTtsLang,
  splitIntoSpeechChunks,
} from '../../api/tts';

test('All 15 merged schemes exist (preserving all 10 from schemes.json + all 6 demo schemes) with 11-step guides', () => {
  assert.equal(CIVIC_SCHEMES.length, 15);
  const ids = new Set<string>(CIVIC_SCHEMES.map((s) => s.id));
  for (const required of ['ignoaps', 'ignwps', 'igndps', 'pmkisan', 'vbgramg', 'nfsa']) {
    assert.ok(ids.has(required), `Missing demo scheme ${required}`);
  }
  for (const s of schemesData) {
    assert.ok(ids.has(s.id), `Missing original schemes.json entry ${s.id}`);
  }
  for (const s of CIVIC_SCHEMES) {
    assert.ok(s.sources.length >= 2, `Expected >=2 sources for ${s.id}`);
    assert.equal(buildHelpDeskChecklist(s).length, 11);
  }
});

test('Eligibility evaluator handles qualify, need_info, and not_qualify across merged schemes', () => {
  const seniorResults = evaluateAllSchemes({
    ...EMPTY_ABOUT_YOU,
    age: 66,
    gender: 'male',
    area: 'rural',
    isBpl: 'yes',
    isWidow: 'no',
    disability80Plus: 'no',
    ownsFarmLand: 'yes',
    paysIncomeTax: 'no',
    highPensionOrGovtPost: 'no',
    wantsManualWork: 'yes',
    hasRationCard: 'yes',
    hasGirlChildUnder10: 'yes',
    isPregnantOrLactating: 'no',
    isEnrolledStudent: 'no',
    isUnorganizedWorker: 'yes',
  });
  const byId = Object.fromEntries(seniorResults.map((r) => [r.scheme.id, r]));
  assert.equal(byId.ignoaps.status, 'qualify');
  assert.equal(byId.pmkisan.status, 'qualify');
  assert.equal(byId.mgnrega.status, 'qualify');
  assert.equal(byId.ssy.status, 'qualify');
  assert.equal(byId.pmjay.status, 'qualify');
  assert.equal(byId.ignwps.status, 'not_qualify');
  assert.equal(byId.igndps.status, 'not_qualify');
  assert.equal(byId.pmmvy.status, 'not_qualify');

  const empty = evaluateAllSchemes(EMPTY_ABOUT_YOU);
  assert.ok(empty.every((r) => r.status === 'need_info'));
});

test('Name Check blocks digits and flags mismatches below 85%', () => {
  const digitReport = evaluateNames({
    aadhaar: 'Ramesh 123',
    bank: 'Ramesh Kumar',
    card: '',
    scheme: '',
  });
  assert.equal(digitReport.hasDigits, true);

  const mismatch = evaluateNames({
    aadhaar: 'Sita Devi',
    bank: 'S. K. Mohanty',
    card: '',
    scheme: '',
  });
  assert.equal(mismatch.hasDigits, false);
  assert.equal(mismatch.needsReview, true);
  assert.ok(mismatch.overallScore < 85);

  const phonetic = evaluateNames({
    aadhaar: 'Suresh Kumar',
    bank: 'Suresh Kumaar',
    card: '',
    scheme: '',
  });
  assert.equal(phonetic.needsReview, false);
  assert.ok(phonetic.overallScore >= 85);
});

test('Payment Check computes delay, shortfall, and blocks sensitive IDs in EN/HI/Odia letters', () => {
  const diag = diagnosePaymentDelay(
    {
      schemeId: 'ignoaps',
      appliedDate: '2026-01-01',
      lastPaidDate: '',
      statusText: 'approved_unpaid',
      biometricFailed: false,
      ekycDone: 'no',
      aadhaarBankSeeded: 'no',
      bankInactiveOrMerged: false,
      nameMismatchFlag: true,
      nameMismatchNote: 'Spelling differs between Aadhaar and passbook.',
    },
    new Date('2026-05-01T00:00:00')
  );
  assert.ok(diag.daysElapsed >= 115);
  assert.ok(diag.missedCount >= 2);
  assert.ok(diag.estimatedShortfall > 0);
  assert.equal(diag.causes[0].id, 'npci_seeding');

  const blocked = buildComplaintLetter({
    lang: 'en',
    applicantName: 'Meera Devi',
    villageOrWard: 'Ward 2',
    district: 'Puri',
    schemeId: 'ignoaps',
    referenceId: 'NSAP-100',
    appliedDate: '2026-01-01',
    missedSummary: '2 cycles pending',
    topCauseTitle: 'NPCI seeding',
    extraNotes: 'My Aadhaar is 2345 6789 0123 and IFSC is SBIN0001234',
  });
  assert.equal(blocked.blocked, true);

  for (const lang of ['en', 'hi', 'or'] as const) {
    const ok = buildComplaintLetter({
      lang,
      applicantName: 'Meera Devi',
      villageOrWard: 'Ward 2',
      district: 'Puri',
      schemeId: 'pmkisan',
      referenceId: 'PMK-204',
      appliedDate: '2026-01-01',
      missedSummary: '1 installment pending',
      topCauseTitle: 'e-KYC pending',
      extraNotes: 'Visited Block Office twice.',
    });
    assert.equal(ok.blocked, false);
    assert.ok(ok.letter.length > 80);
  }
});

test('Offline TF-IDF Assistant covers all 15 schemes in EN/HI/Odia and blocks sensitive numbers', () => {
  const blocked = askOfflineAssistant('My OTP is 482910 please check status', 'en');
  assert.equal(blocked.blocked, true);

  const en = askOfflineAssistant('What is the PM-KISAN installment amount?', 'en');
  assert.equal(en.blocked, false);
  assert.ok(en.sources.some((s) => s.url.includes('pmkisan.gov.in')));

  const pmmvy = askOfflineAssistant('How much money does PMMVY pay pregnant mothers?', 'en');
  assert.equal(pmmvy.blocked, false);
  assert.ok(pmmvy.answer.includes('5,000'));

  const pmjay = askOfflineAssistant('How do I check Ayushman Bharat PM-JAY cashless hospital cover?', 'en');
  assert.equal(pmjay.blocked, false);
  assert.ok(pmjay.sources.some((s) => s.url.includes('beneficiary.nha.gov.in')));

  const hi = askOfflineAssistant('मेरा भुगतान क्यों रुका है?', 'hi');
  assert.equal(hi.blocked, false);
  assert.ok(hi.answer.includes('NPCI'));

  const or = askOfflineAssistant('ପେନସନ ପାଇଁ OTP ମାଗୁଛନ୍ତି', 'or');
  assert.equal(or.blocked, false);
  assert.ok(or.answer.includes('1930'));
});

test('Local PIN accepts both 4-digit and 6-digit PINs and rejects invalid inputs', async () => {
  assert.equal(isValidLocalPin('1234'), true);
  assert.equal(isValidLocalPin('123456'), true);
  assert.equal(isValidLocalPin('12345'), false);
  assert.equal(isValidLocalPin('abcd'), false);

  const h4 = await sha256Hex('4321');
  assert.equal(await verifyAccessCode('4321', h4), true);
  assert.equal(await verifyAccessCode('9999', h4), false);

  const h6 = await sha256Hex('654321');
  assert.equal(await verifyAccessCode('654321', h6), true);
});

test('8-language CIVIC_I18N strings and Odisha/locale detection work cleanly', () => {
  assert.equal(CIVIC_LANG_CODES.length, 8);
  for (const code of CIVIC_LANG_CODES) {
    const s = CIVIC_I18N[code];
    assert.ok(s.nav.home.length > 0);
    assert.ok(s.howToSteps.length === 7);
    assert.ok(s.audio.listen.length > 0 && s.audio.pause.length > 0 && s.audio.stop.length > 0);
    if (code !== 'en') {
      assert.notEqual(
        s.howToSteps[0].title,
        CIVIC_I18N.en.howToSteps[0].title,
        `Expected localized howToSteps for ${code}`
      );
    }
  }

  const odisha = detectCivicLangFromCoords(20.2961, 85.8245); // Bhubaneswar
  assert.equal(odisha.state, 'Odisha');
  assert.equal(odisha.lang, 'or');

  assert.equal(detectPreferredCivicLangFromLocale(['hi-IN', 'en-US']), 'hi');
  assert.equal(detectPreferredCivicLangFromLocale(['or-IN']), 'or');
  assert.equal(detectPreferredCivicLangFromLocale(['en-IN']), null);
});

test('Scam Guard flags look-alike URL, .apk, OTP/fees and respects .gov.in', () => {
  const bad = analyzeScamMessage(
    'Urgent! Pay Rs 500 processing fee and install pm-kisan.apk from http://pmkisan-gov-in.xyz and share OTP.'
  );
  assert.equal(bad.level, 'high');
  assert.ok(bad.advice.includes('1930'));
  assert.ok(bad.urlsChecked.some((u) => u.suspicious));

  const safe = analyzeScamMessage(
    'Official reminder: Check your application status on pmkisan.gov.in or visit your Block Office.'
  );
  assert.equal(safe.level, 'low');
  assert.ok(safe.urlsChecked.some((u) => u.isOfficialGov));
});

test('Overdue complaint tracker flags past dates only when open', () => {
  assert.equal(
    isComplaintOverdue(
      {
        id: '1',
        schemeId: 'ignoaps',
        office: 'Block Office',
        diaryRef: 'D-1',
        sentDate: '2026-01-01',
        promisedReplyDate: '2026-01-15',
        status: 'open',
        createdAt: '2026-01-01',
      },
      '2026-02-01'
    ),
    true
  );
  assert.equal(
    isComplaintOverdue(
      {
        id: '2',
        schemeId: 'ignoaps',
        office: 'Block Office',
        diaryRef: 'D-2',
        sentDate: '2026-01-01',
        promisedReplyDate: '2026-01-15',
        status: 'resolved',
        createdAt: '2026-01-01',
      },
      '2026-02-01'
    ),
    false
  );
});

test('TTS route maps cover all 8 app languages including Odia', () => {
  assert.equal(isSupportedTtsLang('or'), true);
  assert.equal(GEMINI_TTS_LANG_MAP.or, 'or-IN');
  assert.equal(SARVAM_LANG_MAP.or, 'od-IN');
  for (const code of CIVIC_LANG_CODES) {
    assert.equal(isSupportedTtsLang(code), true, `TTS should support ${code}`);
    assert.ok(GEMINI_TTS_LANG_MAP[code], `Gemini TTS map missing ${code}`);
    assert.ok(SARVAM_LANG_MAP[code], `Sarvam TTS map missing ${code}`);
  }
});

test('All 15 schemes are localized into all 7 non-English languages', () => {
  const nonEn = CIVIC_LANG_CODES.filter((c) => c !== 'en');
  for (const code of nonEn) {
    for (const scheme of CIVIC_SCHEMES) {
      const loc = getLocalizedScheme(scheme, code);
      assert.ok(loc.name.trim().length > 0, `Missing name for ${scheme.id} in ${code}`);
      assert.ok(loc.summary.trim().length > 0, `Missing summary for ${scheme.id} in ${code}`);
      assert.notEqual(
        loc.summary,
        scheme.summary,
        `Expected translated summary for ${scheme.id} in ${code}`
      );
      assert.ok(loc.payoutLabel.trim().length > 0, `Missing payoutLabel for ${scheme.id} in ${code}`);
    }
  }
});

test('All 8 languages have complete tab UI copy including lock, ask, scam, and account', () => {
  for (const code of CIVIC_LANG_CODES) {
    const tc = getCivicTabCopy(code);
    assert.ok(tc.schemes.subtitle(15).length > 0, `Missing schemes.subtitle for ${code}`);
    assert.ok(tc.schemes.profileTitle.length > 0, `Missing schemes.profileTitle for ${code}`);
    assert.ok(tc.schemes.viewDetailsBtn.length > 0, `Missing schemes.viewDetailsBtn for ${code}`);
    assert.ok(tc.lock.unlockPhone.length > 0, `Missing lock.unlockPhone for ${code}`);
    assert.ok(tc.ask.welcome.length > 0, `Missing ask.welcome for ${code}`);
    assert.ok(tc.scam.title.length > 0, `Missing scam.title for ${code}`);
    assert.ok(tc.account.langTitle.length > 0, `Missing account.langTitle for ${code}`);
    if (code !== 'en') {
      assert.notEqual(
        tc.schemes.viewDetailsBtn,
        getCivicTabCopy('en').schemes.viewDetailsBtn,
        `Expected localized viewDetailsBtn for ${code}`
      );
      assert.notEqual(
        tc.lock.unlockPhone,
        getCivicTabCopy('en').lock.unlockPhone,
        `Expected localized unlockPhone for ${code}`
      );
    }
  }
});

test('All eligibility missing prompts are translated across all 7 non-English languages', () => {
  const emptyResults = evaluateAllSchemes(EMPTY_ABOUT_YOU);
  const allMissing = new Set<string>();
  for (const r of emptyResults) {
    for (const m of r.missing) allMissing.add(m);
  }
  assert.ok(allMissing.size >= 15);
  for (const code of CIVIC_LANG_CODES.filter((c) => c !== 'en')) {
    for (const msg of allMissing) {
      const tr = translateMissingPrompt(msg, code);
      assert.notEqual(tr, msg, `Missing translation for "${msg}" in ${code}`);
      assert.ok(tr.trim().length > 0);
    }
  }
});

test('Payment Check causes and complaint letters localize into all 7 non-English languages', () => {
  const enDiag = diagnosePaymentDelay(
    {
      schemeId: 'ignoaps',
      appliedDate: '2026-01-01',
      lastPaidDate: '',
      statusText: 'approved_unpaid',
      biometricFailed: false,
      ekycDone: 'unsure',
      aadhaarBankSeeded: 'unsure',
      bankInactiveOrMerged: false,
      nameMismatchFlag: false,
      nameMismatchNote: '',
    },
    new Date('2026-05-01T00:00:00'),
    'en'
  );

  for (const code of CIVIC_LANG_CODES.filter((c) => c !== 'en')) {
    const diag = diagnosePaymentDelay(
      {
        schemeId: 'ignoaps',
        appliedDate: '2026-01-01',
        lastPaidDate: '',
        statusText: 'approved_unpaid',
        biometricFailed: false,
        ekycDone: 'unsure',
        aadhaarBankSeeded: 'unsure',
        bankInactiveOrMerged: false,
        nameMismatchFlag: false,
        nameMismatchNote: '',
      },
      new Date('2026-05-01T00:00:00'),
      code
    );
    assert.notEqual(diag.causes[0].title, enDiag.causes[0].title, `Expected localized cause title in ${code}`);
    assert.notEqual(diag.causes[0].evidence[0], enDiag.causes[0].evidence[0], `Expected localized evidence in ${code}`);
    assert.notEqual(diag.causes[0].action, enDiag.causes[0].action, `Expected localized action in ${code}`);

    const draft = buildComplaintLetter({
      lang: code,
      applicantName: 'Ravi',
      villageOrWard: 'Ward 1',
      district: 'Mysuru',
      schemeId: 'ignoaps',
      referenceId: 'NSAP-1',
      appliedDate: '2026-01-01',
      missedSummary: '',
      topCauseTitle: diag.causes[0].title,
      extraNotes: '',
    });
    assert.equal(draft.blocked, false);
    assert.ok(draft.letter.length > 80, `Expected full complaint letter in ${code}`);
    assert.ok(!draft.letter.includes('Respected Sir / Madam'), `Expected localized letter in ${code}`);
  }
});

test('Help Desk Guide 11 steps, CPGRAMS, RTI, Account, and Email auth copy localize into all 7 non-English languages', () => {
  const enScheme = CIVIC_SCHEMES[0];
  const enSteps = buildLocalizedHelpDeskChecklist(enScheme, 'en');
  assert.equal(enSteps.length, 11);

  for (const code of CIVIC_LANG_CODES.filter((c) => c !== 'en')) {
    const steps = buildLocalizedHelpDeskChecklist(enScheme, code);
    assert.equal(steps.length, 11, `Expected 11 steps in ${code}`);
    for (let i = 0; i < 11; i++) {
      assert.notEqual(steps[i].title, enSteps[i].title, `Step ${i + 1} title untranslated in ${code}`);
      assert.notEqual(steps[i].detail, enSteps[i].detail, `Step ${i + 1} detail untranslated in ${code}`);
    }
    assert.equal(getLocalizedCpgramsSteps(code).length, 5);
    assert.equal(getLocalizedRtiGuidance(code).length, 4);
    assert.notEqual(getLocalizedCpgramsSteps(code)[0], getLocalizedCpgramsSteps('en')[0]);
    assert.notEqual(getLocalizedRtiGuidance(code)[0], getLocalizedRtiGuidance('en')[0]);

    const ax = getAccountExtraCopy(code);
    assert.notEqual(ax.questions.first_school, getAccountExtraCopy('en').questions.first_school);
    assert.notEqual(ax.pinSaved, getAccountExtraCopy('en').pinSaved);

    const ec = getEmailAuthCopy(code);
    assert.notEqual(ec.tabPhone, getEmailAuthCopy('en').tabPhone);
    assert.notEqual(ec.tabEmail, getEmailAuthCopy('en').tabEmail);
    assert.notEqual(ec.signInBtn, getEmailAuthCopy('en').signInBtn);
    assert.notEqual(ec.createAccountBtn, getEmailAuthCopy('en').createAccountBtn);
    assert.notEqual(ec.forgotPasswordLink, getEmailAuthCopy('en').forgotPasswordLink);
  }
});

test('splitIntoSpeechChunks and splitSpeechTextChunks break cleanly at . । ? ! boundaries', () => {
  const mixed =
    'पहली बात यह है कि आपका आवेदन स्वीकार हो गया है। दूसरी बात, कृपया बैंक में आधार सीडिंग जांच लें? ' +
    'यदि फिर भी पैसा नहीं आता है तो आप लिखित शिकायत दर्ज करा सकते हैं! ' +
    'You can also visit your Block office for help. Bring your passbook and receipt copy.';
  const serverChunks = splitIntoSpeechChunks(mixed, 90);
  assert.ok(serverChunks.length >= 3);
  for (const chunk of serverChunks) {
    assert.ok(chunk.length <= 90, `Chunk exceeded 90 chars: ${chunk.length}`);
    assert.ok(chunk.length > 0);
  }
  assert.ok(serverChunks.join(' ').includes('पहली बात'));
  assert.ok(serverChunks.join(' ').includes('receipt copy.'));

  const clientChunks = splitSpeechTextChunks(mixed, 100);
  assert.ok(clientChunks.length >= 3);
  for (const chunk of clientChunks) {
    assert.ok(chunk.length <= 100);
  }
});

test('formatConversationalText strips symbols/markdown and replaces URLs with localized portal phrase', () => {
  const en = formatConversationalText(
    '*Check* status at https://pmkisan.gov.in • or pmkisan.gov.in — ₹2,000 (100%) by 2026-04-12',
    'en'
  );
  assert.ok(!en.includes('https://'));
  assert.ok(!en.includes('pmkisan.gov.in'));
  assert.ok(!en.includes('*'));
  assert.ok(!en.includes('•'));
  assert.ok(!en.includes('—'));
  assert.ok(en.includes('the official portal'));
  assert.ok(en.includes('rupees 2,000'));
  assert.ok(en.includes('100 percent'));
  assert.ok(en.includes('12 April 2026'));

  const kn = formatConversationalText('Status: https://pmkisan.gov.in — ₹2,000 • 85%', 'kn');
  assert.ok(!kn.includes('https://'));
  assert.ok(kn.includes('ಅಧಿಕೃತ ಪೋರ್ಟಲ್'));
  assert.ok(kn.includes('ರೂಪಾಯಿ 2,000'));
  assert.ok(kn.includes('ಶೇಕಡಾ'));
});

test('pickBestVoice prefers matching natural/Google/Microsoft female voices', () => {
  const voices = [
    { name: 'Generic Male Voice', lang: 'en-US', localService: true },
    { name: 'Indian Hindi Male', lang: 'hi-IN', localService: true },
    { name: 'Google हिन्दी', lang: 'hi-IN', localService: false },
    { name: 'Microsoft Swara Online (Natural) - Hindi (India)', lang: 'hi-IN', localService: false },
    { name: 'Google ಕನ್ನಡ', lang: 'kn-IN', localService: false },
  ];
  assert.equal(
    pickBestVoice(voices, 'hi')?.name,
    'Microsoft Swara Online (Natural) - Hindi (India)'
  );
  assert.equal(pickBestVoice(voices, 'kn')?.name, 'Google ಕನ್ನಡ');
  assert.equal(pickBestVoice(voices, 'or'), null);
});

test('voiceScripts covers all 8 languages with warm conversational phrasing', () => {
  for (const code of CIVIC_LANG_CODES) {
    assert.ok(code in VOICE_SCRIPTS, `Missing voice script pack for ${code}`);
    const vs = getVoiceScripts(code);
    assert.ok(vs.portalPhrase.length > 0);
    assert.ok(vs.homeOverview.length > 40);
    assert.ok(!vs.homeOverview.includes('http'));
    const scheme = vs.schemeSummary('PM-KISAN', 'qualify', '₹6,000');
    const pay = vs.paymentCheckSummary('PM-KISAN', 45, 1, 'DBT', 'Visit bank');
    const guide = vs.guideSummary('PM-KISAN', 2, 11);
    const scam = vs.scamSummary('high', 90, 'Do not click.', 'Fake link');
    assert.ok(scheme.length > 20 && pay.length > 20 && guide.length > 20 && scam.length > 20);
    if (code !== 'en') {
      assert.notEqual(vs.homeOverview, VOICE_SCRIPTS.en.homeOverview);
      assert.notEqual(vs.portalPhrase, VOICE_SCRIPTS.en.portalPhrase);
    }
  }
});

import { SCHEME_BY_ID, type CivicLang, type CivicSchemeId } from '../data/civicSchemes';
import { getLocalizedScheme } from '../data/civicSchemeTranslations';
import { buildRegionalLetter, getPaymentCheckStrings } from '../data/paymentCheckI18n';
import { detectSensitiveData, type SensitiveKind } from './sensitiveGuard';

export type CauseLayer = 'biometric' | 'admin' | 'payment';

export interface PaymentCheckInput {
  schemeId: CivicSchemeId;
  appliedDate: string; // YYYY-MM-DD
  lastPaidDate: string; // YYYY-MM-DD or ''
  statusText: 'pending' | 'approved_unpaid' | 'stopped' | 'rejected' | 'ekyc_pending';
  biometricFailed: boolean;
  ekycDone: 'yes' | 'no' | 'unsure';
  aadhaarBankSeeded: 'yes' | 'no' | 'unsure';
  bankInactiveOrMerged: boolean;
  nameMismatchFlag: boolean;
  nameMismatchNote: string;
}

export interface RankedCause {
  id: string;
  layer: CauseLayer;
  title: string;
  matchPct: number;
  evidence: string[];
  action: string;
}

export interface PaymentDiagnosis {
  schemeId: CivicSchemeId;
  schemeName: string;
  expectedFirstMinDays: number;
  expectedFirstMaxDays: number;
  daysElapsed: number;
  withinWindow: boolean;
  missedCount: number;
  estimatedShortfall: number;
  causes: RankedCause[];
}

function diffDays(fromIso: string, toDate: Date): number {
  if (!fromIso) return 0;
  const from = new Date(`${fromIso}T00:00:00`);
  if (Number.isNaN(from.getTime())) return 0;
  const ms = toDate.getTime() - from.getTime();
  return Math.max(0, Math.floor(ms / (1000 * 60 * 60 * 24)));
}

export function diagnosePaymentDelay(
  input: PaymentCheckInput,
  today: Date = new Date(),
  lang: CivicLang = 'en'
): PaymentDiagnosis {
  const scheme = SCHEME_BY_ID[input.schemeId];
  const s = getPaymentCheckStrings(lang);
  const c = s.causes;
  const baseDate = input.lastPaidDate || input.appliedDate;
  const daysElapsed = diffDays(baseDate, today);

  const isFirstPayment = !input.lastPaidDate;
  const expectedWindow = isFirstPayment ? scheme.firstPayWindowMaxDays : scheme.cycleDays;
  const withinWindow = daysElapsed <= expectedWindow && input.statusText !== 'rejected' && input.statusText !== 'stopped';

  let missedCount = 0;
  if (daysElapsed > expectedWindow) {
    missedCount = Math.max(1, Math.floor((daysElapsed - (isFirstPayment ? scheme.firstPayWindowMinDays : 0)) / scheme.cycleDays));
  }
  const estimatedShortfall = scheme.payoutAmount > 0 ? missedCount * scheme.payoutAmount : 0;

  const causes: RankedCause[] = [];

  // Payment layer: Aadhaar-bank NPCI seeding
  {
    let score = 28;
    const ev: string[] = [];
    if (input.aadhaarBankSeeded === 'no') {
      score = 94;
      ev.push(c.npci_seeding.evNo);
    } else if (input.aadhaarBankSeeded === 'unsure') {
      score = 72;
      ev.push(c.npci_seeding.evUnsure);
    } else {
      score = 22;
      ev.push(c.npci_seeding.evYes);
    }
    if (input.statusText === 'approved_unpaid') {
      score = Math.min(96, score + 12);
      ev.push(c.npci_seeding.evApprovedUnpaid);
    }
    causes.push({
      id: 'npci_seeding',
      layer: 'payment',
      title: c.npci_seeding.title,
      matchPct: score,
      evidence: ev,
      action: c.npci_seeding.action,
    });
  }

  // Biometric / e-KYC layer
  {
    let score = 24;
    const ev: string[] = [];
    if (input.biometricFailed) {
      score = Math.max(score, 88);
      ev.push(c.biometric_ekyc.evBioFailed);
    }
    if (input.ekycDone === 'no' || input.statusText === 'ekyc_pending') {
      score = Math.max(score, 90);
      ev.push(c.biometric_ekyc.evEkycNo);
    } else if (input.ekycDone === 'unsure') {
      score = Math.max(score, 58);
      ev.push(c.biometric_ekyc.evEkycUnsure);
    } else {
      ev.push(c.biometric_ekyc.evEkycYes);
    }
    causes.push({
      id: 'biometric_ekyc',
      layer: 'biometric',
      title: c.biometric_ekyc.title,
      matchPct: score,
      evidence: ev,
      action: c.biometric_ekyc.action,
    });
  }

  // Admin layer: Name mismatch
  {
    let score = input.nameMismatchFlag ? 86 : 26;
    const ev: string[] = [];
    if (input.nameMismatchFlag) {
      ev.push(input.nameMismatchNote || c.name_mismatch.evFlaggedDefault);
    } else {
      ev.push(c.name_mismatch.evNotFlagged);
    }
    causes.push({
      id: 'name_mismatch',
      layer: 'admin',
      title: c.name_mismatch.title,
      matchPct: score,
      evidence: ev,
      action: c.name_mismatch.action,
    });
  }

  // Payment layer: Inactive / merged bank account
  {
    let score = input.bankInactiveOrMerged ? 84 : 18;
    const ev: string[] = input.bankInactiveOrMerged
      ? [c.bank_inactive.evYes]
      : [c.bank_inactive.evNo];
    causes.push({
      id: 'bank_inactive',
      layer: 'payment',
      title: c.bank_inactive.title,
      matchPct: score,
      evidence: ev,
      action: c.bank_inactive.action,
    });
  }

  // Admin layer: Processing backlog / missing local approval
  {
    let score = 20;
    const ev: string[] = [];
    if (input.statusText === 'pending') {
      score = withinWindow ? 68 : 82;
      ev.push(c.admin_hold.evPending(daysElapsed, scheme.firstPayWindowMinDays, scheme.firstPayWindowMaxDays));
    } else if (input.statusText === 'rejected') {
      score = 92;
      ev.push(c.admin_hold.evRejected);
    } else if (input.statusText === 'stopped') {
      score = 80;
      ev.push(c.admin_hold.evStopped);
    } else {
      ev.push(c.admin_hold.evElapsed(daysElapsed));
    }
    causes.push({
      id: 'admin_hold',
      layer: 'admin',
      title: input.statusText === 'rejected' ? c.admin_hold.titleRejected : c.admin_hold.titleDefault,
      matchPct: score,
      evidence: ev,
      action: c.admin_hold.action(scheme.officeContact),
    });
  }

  causes.sort((a, b) => b.matchPct - a.matchPct);

  return {
    schemeId: input.schemeId,
    schemeName: getLocalizedScheme(scheme, lang).name,
    expectedFirstMinDays: scheme.firstPayWindowMinDays,
    expectedFirstMaxDays: scheme.firstPayWindowMaxDays,
    daysElapsed,
    withinWindow,
    missedCount,
    estimatedShortfall,
    causes,
  };
}

export interface LetterDraftInput {
  lang: CivicLang;
  applicantName: string;
  villageOrWard: string;
  district: string;
  schemeId: CivicSchemeId;
  referenceId: string;
  appliedDate: string;
  missedSummary: string;
  topCauseTitle: string;
  extraNotes: string;
}

export interface LetterDraftResult {
  blocked: boolean;
  kinds: SensitiveKind[];
  letter: string;
}

/**
 * Generates a factual complaint letter in English, Hindi, or Odia.
 * Strictly blocks Aadhaar, phone, bank account, IFSC, PAN, OTP, PIN, or CVV numbers.
 */
export function buildComplaintLetter(input: LetterDraftInput): LetterDraftResult {
  const combined = [
    input.applicantName,
    input.villageOrWard,
    input.district,
    input.referenceId,
    input.extraNotes,
  ].join(' ');

  const check = detectSensitiveData(combined);
  if (check.triggered) {
    return { blocked: true, kinds: check.kinds, letter: '' };
  }

  const scheme = SCHEME_BY_ID[input.schemeId];
  const todayStr = new Date().toISOString().slice(0, 10);
  const name = input.applicantName.trim() || '[Your Name]';
  const place = input.villageOrWard.trim() || '[Village / Ward]';
  const dist = input.district.trim() || '[District]';
  const ref = input.referenceId.trim() || '[Application / Card ID]';
  const applied = input.appliedDate || '[Date]';
  const extra = input.extraNotes.trim();

  if (input.lang === 'hi') {
    const letter = [
      `दिनांक: ${todayStr}`,
      `प्रति,`,
      `${scheme.officeContact}`,
      `जिला: ${dist}`,
      ``,
      `विषय: ${scheme.nameLocal.hi} (${scheme.shortName}) के लंबित भुगतान / लाभ की जांच हेतु आवेदन`,
      ``,
      `महोदय / महोदया,`,
      ``,
      `मैं, ${name}, निवासी ${place}, जिला ${dist}, आपका ध्यान अपने लंबित ${scheme.shortName} लाभ की ओर दिलाना चाहता/चाहती हूँ।`,
      `आवेदन / पंजीकरण संख्या: ${ref}`,
      `आवेदन / अंतिम भुगतान तिथि: ${applied}`,
      input.missedSummary ? `अनुमानित लंबित स्थिति: ${input.missedSummary}` : '',
      ``,
      `जांच के दौरान मुख्य संभावित कारण: ${input.topCauseTitle}`,
      extra ? `अतिरिक्त विवरण: ${extra}` : '',
      ``,
      `कृपया मेरे आवेदन और भुगतान स्थिति की जांच करें और यदि कोई दस्तावेज़ सुधार या ई-केवाईसी लंबित है तो लिखित जानकारी देने की कृपा करें। कृपया इस आवेदन की प्राप्ति रसीद / डायरी संख्या प्रदान करें।`,
      ``,
      `सादर,`,
      `${name}`,
      `${place}, ${dist}`,
      ``,
      `नोट: इस पत्र में सुरक्षा कारणों से आधार, मोबाइल, बैंक खाता संख्या, आईएफएससी, पैन या ओटीपी शामिल नहीं किया गया है।`,
    ]
      .filter((line) => line !== undefined)
      .join('\n')
      .replace(/\n{3,}/g, '\n\n');
    return { blocked: false, kinds: [], letter };
  }

  if (input.lang === 'or') {
    const letter = [
      `ତାରିଖ: ${todayStr}`,
      `ମାନ୍ୟବର,`,
      `${scheme.officeContact}`,
      `ଜିଲ୍ଲା: ${dist}`,
      ``,
      `ବିଷୟ: ${scheme.nameLocal.or} (${scheme.shortName}) ବକେୟା ସହାୟତା / ପେମେଣ୍ଟ ଯାଞ୍ଚ ପାଇଁ ଆବେଦନ`,
      ``,
      `ମହାଶୟ / ମହାଶୟା,`,
      ``,
      `ମୁଁ, ${name}, ଗ୍ରାମ/ୱାର୍ଡ ${place}, ଜିଲ୍ଲା ${dist}, ମୋର ବକେୟା ${scheme.shortName} ସହାୟତା ସମ୍ପର୍କରେ ଆପଣଙ୍କ ଦୃଷ୍ଟି ଆକର୍ଷଣ କରୁଛି।`,
      `ଆବେଦନ / କାର୍ଡ ନମ୍ବର: ${ref}`,
      `ଆବେଦନ / ଶେଷ ପେମେଣ୍ଟ ତାରିଖ: ${applied}`,
      input.missedSummary ? `ଅନୁମାନିତ ବକେୟା ସ୍ଥିତି: ${input.missedSummary}` : '',
      ``,
      `ସମ୍ଭାବ୍ୟ ମୁଖ୍ୟ କାରଣ: ${input.topCauseTitle}`,
      extra ? `ଅତିରିକ୍ତ ବିବରଣୀ: ${extra}` : '',
      ``,
      `ଦୟାକରି ମୋର ଆବେଦନ ଓ ପେମେଣ୍ଟ ସ୍ଥିତି ଯାଞ୍ଚ କରି କୌଣସି ତ୍ରୁଟି କିମ୍ବା ଇ-କେୱାଇସି ବକେୟା ଥିଲେ ଲିଖିତ ଭାବେ ଜଣାନ୍ତୁ। ଏହି ଆବେଦନର ରସିଦ / ଡାଏରୀ ନମ୍ବର ଦେବାକୁ ଅନୁରୋଧ।`,
      ``,
      `ଇତି,`,
      `${name}`,
      `${place}, ${dist}`,
      ``,
      `ଟିପ୍ପଣୀ: ସୁରକ୍ଷା ପାଇଁ ଏହି ଚିଠିରେ ଆଧାର, ଫୋନ ନମ୍ବର, ବ୍ୟାଙ୍କ ଖାତା, IFSC, PAN କିମ୍ବା OTP ଦିଆଯାଇନାହିଁ।`,
    ]
      .filter((line) => line !== undefined)
      .join('\n')
      .replace(/\n{3,}/g, '\n\n');
    return { blocked: false, kinds: [], letter };
  }

  if (input.lang === 'kn' || input.lang === 'ta' || input.lang === 'te' || input.lang === 'mr' || input.lang === 'bn') {
    const letter = buildRegionalLetter({
      lang: input.lang,
      todayStr,
      scheme,
      name,
      place,
      dist,
      ref,
      applied,
      missedSummary: input.missedSummary,
      topCauseTitle: input.topCauseTitle,
      extra,
    });
    return { blocked: false, kinds: [], letter };
  }

  const letter = [
    `Date: ${todayStr}`,
    `To,`,
    `${scheme.officeContact}`,
    `District: ${dist}`,
    ``,
    `Subject: Request to review delayed ${scheme.name} (${scheme.shortName}) benefit`,
    ``,
    `Respected Sir / Madam,`,
    ``,
    `I, ${name}, residing at ${place}, District ${dist}, respectfully request a status check on my pending ${scheme.shortName} benefit.`,
    `Application / Card ID: ${ref}`,
    `Applied / Last Paid Date: ${applied}`,
    input.missedSummary ? `Delay Summary: ${input.missedSummary}` : '',
    ``,
    `Most likely issue identified: ${input.topCauseTitle}`,
    extra ? `Additional note: ${extra}` : '',
    ``,
    `Please verify my record and share in writing if any e-KYC, name correction, or bank seeding update is pending. Kindly provide a stamped acknowledgment / diary number with the expected reply date.`,
    ``,
    `Sincerely,`,
    `${name}`,
    `${place}, ${dist}`,
    ``,
    `Note: For safety, no Aadhaar, phone, bank account, IFSC, PAN, or OTP details are included in this letter.`,
  ]
    .filter((line) => line !== undefined)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');

  return { blocked: false, kinds: [], letter };
}

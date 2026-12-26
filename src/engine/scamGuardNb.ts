export type ScamRiskLevel = 'low' | 'medium' | 'high';

export interface ScamAnalysisResult {
  level: ScamRiskLevel;
  score: number; // 0-100
  nbScamProb: number; // 0-100
  reasons: string[];
  urlsChecked: Array<{
    host: string;
    isOfficialGov: boolean;
    suspicious: boolean;
    reason?: string;
  }>;
  advice: string;
}

const NB_SAMPLES: Array<{ label: 'scam' | 'safe'; text: string }> = [
  { label: 'scam', text: 'share otp immediately to release pending pension pm kisan subsidy money' },
  { label: 'scam', text: 'pay processing fee registration charge 500 via upi to unlock dbt benefit' },
  { label: 'scam', text: 'download pm-kisan-update.apk app outside play store to verify kyc' },
  { label: 'scam', text: 'install anydesk teamviewer quicksupport for pension bank verification call' },
  { label: 'scam', text: 'urgent final notice account blocked today click link within 2 hours' },
  { label: 'scam', text: 'congratulations you won lottery prize gift 50000 click link enter upi pin' },
  { label: 'scam', text: 'double your pension subsidy call agent send atm pin cvv number now' },
  { label: 'scam', text: 'kyc suspended pmkisan-gov-in.xyz update aadhaar pan immediately' },
  { label: 'safe', text: 'official reminder check application status on pmkisan.gov.in or nsap.nic.in' },
  { label: 'safe', text: 'bank never asks for otp pin cvv or advance fee over phone or sms' },
  { label: 'safe', text: 'visit your gram panchayat or block office with passbook copy for verification' },
  { label: 'safe', text: 'your grievance registration number has been recorded on pgportal.gov.in' },
  { label: 'safe', text: 'dbt subsidy credit depends on npci aadhaar seeding confirmed at bank branch' },
  { label: 'safe', text: 'collect monthly ration grain at your assigned fair price shop' },
];

const nbModel = (() => {
  const vocab = new Set<string>();
  const counts = { scam: new Map<string, number>(), safe: new Map<string, number>() };
  const totals = { scam: 0, safe: 0 };
  for (const s of NB_SAMPLES) {
    for (const w of s.text.split(/\s+/)) {
      if (w.length < 2) continue;
      vocab.add(w);
      counts[s.label].set(w, (counts[s.label].get(w) ?? 0) + 1);
      totals[s.label] += 1;
    }
  }
  return { vocab, counts, totals, V: vocab.size };
})();

function runNaiveBayes(text: string): number {
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && nbModel.vocab.has(t));

  if (tokens.length === 0) return 22;

  let logScam = Math.log(8 / 14);
  let logSafe = Math.log(6 / 14);
  for (const t of tokens) {
    const pScam = ((nbModel.counts.scam.get(t) ?? 0) + 1) / (nbModel.totals.scam + nbModel.V);
    const pSafe = ((nbModel.counts.safe.get(t) ?? 0) + 1) / (nbModel.totals.safe + nbModel.V);
    logScam += Math.log(pScam);
    logSafe += Math.log(pSafe);
  }
  const diff = Math.max(-8, Math.min(8, logScam - logSafe));
  return Math.round((1 / (1 + Math.exp(-diff))) * 100);
}

const URL_RE = /(?:https?:\/\/|www\.)?([a-z0-9-]+(?:\.[a-z0-9-]+)+)(?:\/[^\s]*)?/gi;
const OFFICIAL_GOV_SUFFIXES = ['.gov.in', '.nic.in'];
const KNOWN_FAKE_TLDS = ['.xyz', '.top', '.click', '.shop', '.online', '.info', '.site', '.club', '.apk', '.live', '.link'];
const BRAND_IMPERSONATION = /(pmkisan|pm-kisan|nsap|nfsa|nrega|dbt|aadhaar|uidai|npci|epfo|cpgrams|sbi|pnb|hdfc|icici|gov-in|nic-in)/i;

function extractHosts(text: string): ScamAnalysisResult['urlsChecked'] {
  const results: ScamAnalysisResult['urlsChecked'] = [];
  const seen = new Set<string>();
  let match: RegExpExecArray | null;
  const re = new RegExp(URL_RE.source, 'gi');

  while ((match = re.exec(text)) !== null) {
    const host = match[1].toLowerCase().replace(/^www\./, '');
    if (seen.has(host)) continue;
    // Skip ordinary decimal numbers or initials like "v.2"
    if (!/[a-z]/.test(host) || host.split('.').some((part) => part.length === 0)) continue;
    const tld = host.slice(host.lastIndexOf('.'));
    if (tld.length < 2 || /^\d+$/.test(tld.slice(1))) continue;

    seen.add(host);
    const isOfficialGov = OFFICIAL_GOV_SUFFIXES.some((s) => host.endsWith(s));
    let suspicious = false;
    let reason: string | undefined;

    if (!isOfficialGov) {
      if (host.endsWith('.apk') || /\.apk\b/i.test(match[0])) {
        suspicious = true;
        reason = 'Links to an .apk installer outside official app stores.';
      } else if (BRAND_IMPERSONATION.test(host)) {
        suspicious = true;
        reason = 'Looks like a government/bank portal, but does NOT end in .gov.in or .nic.in.';
      } else if (KNOWN_FAKE_TLDS.includes(tld)) {
        suspicious = true;
        reason = `Uses a risky domain ending (${tld}) commonly used in scam links.`;
      } else if (/bit\.ly|tinyurl\.com|rb\.gy|t\.ly|wa\.me/i.test(host)) {
        suspicious = true;
        reason = 'Shortened link hides the true destination website.';
      }
    }

    results.push({ host, isOfficialGov, suspicious, reason });
  }
  return results;
}

export function analyzeScamMessage(raw: string): ScamAnalysisResult {
  const text = raw.trim();
  if (!text) {
    return {
      level: 'low',
      score: 0,
      nbScamProb: 0,
      reasons: [],
      urlsChecked: [],
      advice: 'Paste an SMS, WhatsApp message, or link to inspect it.',
    };
  }

  let ruleScore = 0;
  const reasons: string[] = [];

  if (/\b(otp|one[\s-]*time\s*pass|upi\s*pin|atm\s*pin|mpin|cvv)\b|ओटीपी|पिन|ଓଟିପି|ପିନ/i.test(text)) {
    ruleScore += 42;
    reasons.push('Asks for an OTP, UPI/ATM PIN, or CVV—real scheme offices never ask for these.');
  }
  if (/\b(processing\s*fee|release\s*(?:money|fund|pension|amount)|pay\s*(?:rs|₹|\d+)\s*(?:first|now|fee|charge)|registration\s*fee|tax\s*charge|advance\s*fee)\b/i.test(text)) {
    ruleScore += 38;
    reasons.push('Asks you to pay a fee or deposit first to release scheme money.');
  }
  if (/\.apk\b|install\s+app\s+outside|apk\s+file|download\s+apk/i.test(text)) {
    ruleScore += 45;
    reasons.push('Asks you to download or install an .apk file, which can steal SMS/OTPs.');
  }
  if (/\b(anydesk|teamviewer|quicksupport|rustdesk|screen\s*share|remote\s*access)\b/i.test(text)) {
    ruleScore += 45;
    reasons.push('Mentions a remote-access / screen-share app often used to empty bank accounts.');
  }
  if (/\b(urgent|final\s*warning|immediately|within\s*\d+\s*(?:hour|hr|min)|blocked\s*today|suspended\s*today|last\s*chance)\b/i.test(text)) {
    ruleScore += 20;
    reasons.push('Uses urgency or threat of account blockage to pressure quick action.');
  }
  if (/\b(won|lottery|lucky\s*draw|prize|jackpot|free\s*cash|congratulations\s+you)\b/i.test(text)) {
    ruleScore += 28;
    reasons.push('Promises a prize, lottery, or unexpected free cash.');
  }

  const urlsChecked = extractHosts(text);
  for (const u of urlsChecked) {
    if (u.suspicious) {
      ruleScore += 35;
      reasons.push(`${u.host}: ${u.reason}`);
    }
  }

  const nbScamProb = runNaiveBayes(text);
  // Combine rule engine + Naive Bayes classifier cleanly
  const score = Math.min(100, Math.round(Math.max(ruleScore, ruleScore * 0.65 + nbScamProb * 0.45)));

  const level: ScamRiskLevel = score >= 60 ? 'high' : score >= 30 ? 'medium' : 'low';
  const advice =
    level === 'high'
      ? 'High risk. Do NOT click links, install apps, pay money, or share OTP/PIN. Call 1930 immediately or report on cybercrime.gov.in if you lost money or shared details.'
      : level === 'medium'
        ? 'Be careful. Verify independently by opening the official .gov.in or .nic.in site directly, or call your bank/Panchayat desk before acting.'
        : 'No strong scam signals found, but still never share OTP, PIN, or advance fees.';

  return {
    level,
    score,
    nbScamProb,
    reasons,
    urlsChecked,
    advice,
  };
}

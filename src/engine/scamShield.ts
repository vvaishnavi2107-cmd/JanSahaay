import { analyzeMessage, type ScanResult } from './analyzer';
import { redactForStorage } from './sensitiveGuard';

export interface ScamCategoryFlag {
  id: 'fake_kyc' | 'upi_collect' | 'fake_dbt_refund' | 'pension_scam' | 'apk_loan';
  label: string;
  explanation: string;
}

export interface ExtendedScamResult extends ScanResult {
  categories: ScamCategoryFlag[];
  redactedPreview: string;
  hadSensitiveRedacted: boolean;
}

export function runScamShieldScan(rawMessage: string): ExtendedScamResult {
  const safe = redactForStorage(rawMessage);
  const base = analyzeMessage(rawMessage);
  const lower = rawMessage.toLowerCase();
  const categories: ScamCategoryFlag[] = [];
  let bonus = 0;

  if (/(kyc|re-?kyc|account\s*(?:blocked|suspended|deactivated)|pan\s*update|verify\s*aadhaar)/i.test(lower)) {
    categories.push({
      id: 'fake_kyc',
      label: 'Fake KYC / Account Block Alert',
      explanation:
        'Scammers threaten urgent account suspension to push you onto fake KYC phishing links. Always verify directly at your bank branch.',
    });
    bonus += 18;
  }

  if (/(upi\s*pin|collect\s*request|scan\s*qr|approve\s*(?:to\s*)?receive|enter\s*pin\s*to\s*(?:get|receive|claim))/i.test(lower)) {
    categories.push({
      id: 'upi_collect',
      label: 'UPI Collect / Receive-Money PIN Trap',
      explanation:
        'UPI PIN is strictly for sending money. Entering your PIN or scanning a QR code to "receive" money will immediately deduct funds.',
    });
    bonus += 24;
  }

  if (/(dbt|subsidy|pm\s*kisan|ayushman|ration|scholarship|refund|yojana|gruha\s*lakshmi|ladli\s*behna).*(claim|click|link|verify|Rs\.?\s*\d+|₹\s*\d+|apply\s*now|fee|form)/i.test(lower)) {
    categories.push({
      id: 'fake_dbt_refund',
      label: 'Fake DBT / Subsidy / Refund Link',
      explanation:
        'Government schemes never send random WhatsApp/SMS links charging registration fees or promising instant cash refunds.',
    });
    bonus += 22;
  }

  if (/(pension|jeevan\s*pramaan|life\s*cert|ppo\s*(?:number|cancelled|renew)|senior\s*citizen.*otp)/i.test(lower)) {
    categories.push({
      id: 'pension_scam',
      label: 'Pension / Life Certificate Impersonation',
      explanation:
        'Renew annual Life Certificates only via your bank branch, Post Office, CSC, or official Jeevan Pramaan app—never over OTP phone calls.',
    });
    bonus += 22;
  }

  if (/(\.apk|download\s*app|install\s*app|instant\s*loan|no\s*cibil|0%\s*interest|processing\s*fee)/i.test(lower)) {
    categories.push({
      id: 'apk_loan',
      label: 'Malicious APK / Fake Instant Loan Offer',
      explanation:
        'Never install APK files sent over WhatsApp or SMS, and never pay upfront processing fees to unlock a loan.',
    });
    bonus += 22;
  }

  const adjustedScore = Math.max(base.riskScore, Math.min(100, Math.round(base.riskScore * 0.65 + bonus)));
  const finalScore = categories.length >= 2 ? Math.max(adjustedScore, 76) : adjustedScore;
  const verdict: ExtendedScamResult['verdict'] =
    finalScore >= 65 ? 'bad' : finalScore >= 35 ? 'warn' : 'good';

  return {
    ...base,
    riskScore: finalScore,
    verdict,
    categories,
    redactedPreview: safe.text,
    hadSensitiveRedacted: safe.hadRedactions,
  };
}

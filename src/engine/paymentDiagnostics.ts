import type { UserProfile } from '../db';
import { redactForStorage } from './sensitiveGuard';

export interface PaymentDiagnosticInput {
  schemeName: string;
  applicationDate: string;
  expectedAmount: number;
  monthsReceived: number;
  monthsMissed: number;
  usualCreditDate: string;
  smsErrorText: string;
  openedNewAccountRecently?: boolean;
  isAccountDormantOrNew?: boolean;
}

export interface DiagnosticFlag {
  id: string;
  severity: 'bad' | 'warn' | 'good';
  title: string;
  summary: string;
}

export interface EscalationStep {
  step: number;
  level: string;
  action: string;
  timeline: string;
}

export interface PaymentDiagnosticResult {
  riskLevel: 'high' | 'medium' | 'low';
  flags: DiagnosticFlag[];
  escalationLadder: EscalationStep[];
  redactedSms: string;
  hadSensitiveRedacted: boolean;
}

export function diagnosePaymentStatus(
  input: PaymentDiagnosticInput,
  profile: UserProfile | null
): PaymentDiagnosticResult {
  const safeSms = redactForStorage(input.smsErrorText);
  const sms = safeSms.text.toLowerCase();
  const flags: DiagnosticFlag[] = [];

  // 1. CBS vs. NPCI Mapper mismatch risk
  const hasNpciKeyword =
    /npci|mapper|seed|abps|aadhaar.*not|dbt.*fail|inactive\s*aadhaar|deseed|pfms|uidai|rejected.*bank/i.test(
      sms
    );
  const profileUnsureSeeding =
    profile?.npciSeededStatus === 'not_seeded' || profile?.npciSeededStatus === 'unsure';

  if (hasNpciKeyword || profile?.npciSeededStatus === 'not_seeded') {
    flags.push({
      id: 'cbs_npci_mismatch',
      severity: 'bad',
      title: 'CBS vs. NPCI Mapper Mismatch Risk',
      summary:
        'Your ID may be linked inside the bank branch software (CBS) for KYC only, without being active on the NPCI DBT mapper. Ask the branch for the free Annexure-I Aadhaar Seeding / DBT Consent Form.',
    });
  } else if (profileUnsureSeeding && input.monthsMissed >= 1) {
    flags.push({
      id: 'cbs_npci_check',
      severity: 'warn',
      title: 'Verify NPCI DBT Mapper Status',
      summary:
        'Since NPCI seeding is unconfirmed and payments are missed, verify with your branch that your chosen account is active on the NPCI mapper.',
    });
  }

  // 2. Last-seeded bank account overwrite risk
  const hasOverwriteKeyword = /other\s*bank|different\s*bank|merged|closed|overwrite|old\s*account/i.test(
    sms
  );
  if (input.openedNewAccountRecently || hasOverwriteKeyword || profile?.bankAccountAge === 'under_6m') {
    flags.push({
      id: 'last_seeded_overwrite',
      severity: 'warn',
      title: 'Last-Seeded Bank Account Overwrite Risk',
      summary:
        'NPCI always sends DBT funds to the MOST RECENTLY seeded bank account. If you opened a new account or completed e-KYC elsewhere recently, check passbooks of all your accounts before assuming money was unpaid.',
    });
  }

  // 3. Unusual-transaction / dormant / KYC hold risk
  const hasHoldKeyword =
    /hold|freeze|frozen|dormant|inoperative|limit|kyc|debit\s*freeze|unusual|suspicious|re-?kyc|life\s*cert/i.test(
      sms
    );
  if (hasHoldKeyword || input.isAccountDormantOrNew) {
    flags.push({
      id: 'account_hold_risk',
      severity: 'bad',
      title: 'Unusual-Transaction / Dormant KYC Hold Risk',
      summary:
        'Incoming DBT credits may be held if the account is dormant, missing annual re-KYC/Life Certificate, or flagged for an unusual-transaction review. Visit the home branch with passbook to clear the hold.',
    });
  }

  // 4. Missed installment / fraud-alert check
  if (/otp|pin|fee|penalty|pay\s*rs|click\s*link|whatsapp|\.apk|\.xyz/i.test(sms)) {
    flags.push({
      id: 'scam_sms_warning',
      severity: 'bad',
      title: 'Possible Scam SMS Detected Inside Error Text',
      summary:
        'Real DBT error messages never ask you to share an OTP, enter a UPI PIN, install an .apk, or pay a release fee. Scan the full message inside Scam Shield immediately.',
    });
  } else if (input.monthsMissed >= 2) {
    flags.push({
      id: 'repeated_missed',
      severity: 'warn',
      title: `${input.monthsMissed} Consecutive Missed Installments`,
      summary:
        'Two or more missed credits usually indicate a seeding rejection, pending scheme e-KYC, or annual verification requirement rather than a short banking delay.',
    });
  }

  if (flags.length === 0) {
    flags.push({
      id: 'no_major_risk',
      severity: 'good',
      title: 'No High-Risk Banking Flags Detected',
      summary:
        'No NPCI mismatch, overwrite, or hold warning appeared in your inputs. Keep checking passbook entries after your usual credit date and keep annual e-KYC up to date.',
    });
  }

  const hasBad = flags.some((f) => f.severity === 'bad');
  const hasWarn = flags.some((f) => f.severity === 'warn');
  const riskLevel: PaymentDiagnosticResult['riskLevel'] = hasBad
    ? 'high'
    : hasWarn
      ? 'medium'
      : 'low';

  const escalationLadder: EscalationStep[] = [
    {
      step: 1,
      level: 'Bank Branch — Annexure-I Form',
      action:
        'Take your passbook and ask for the free Annexure-I Aadhaar Seeding / DBT Consent Form. Collect a stamped acknowledgement receipt (never share OTP or PIN).',
      timeline: 'Day 1 – 7 working days',
    },
    {
      step: 2,
      level: 'Bank Nodal Officer & Grievance Portal',
      action:
        'If DBT still shows rejected after 7 working days, escalate in writing to the Bank Nodal Officer, RBI CMS (cms.rbi.org.in), or the scheme’s state/CPGRAMS portal.',
      timeline: 'Day 8 – 21',
    },
    {
      step: 3,
      level: 'Official Helpline / 1930 (If Fraud Suspected)',
      action:
        'Use only official scheme helplines listed on .gov.in portals. If any caller or SMS demanded fees, OTP, or UPI PIN to release payment, call 1930 immediately.',
      timeline: 'Immediate for fraud',
    },
  ];

  return {
    riskLevel,
    flags,
    escalationLadder,
    redactedSms: safeSms.text,
    hadSensitiveRedacted: safeSms.hadRedactions,
  };
}

/**
 * Generates a downloadable PNG "CSC / Bank Action Card" purely client-side via HTML5 Canvas.
 * Strictly omits sensitive IDs (Aadhaar, PAN, bank account number, IFSC, OTP, PIN).
 */
export function renderActionCardDataUrl(
  input: PaymentDiagnosticInput,
  result: PaymentDiagnosticResult,
  profile: UserProfile | null
): string {
  const width = 920;
  const height = 560;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Obsidian background
  ctx.fillStyle = '#0B0908';
  ctx.fillRect(0, 0, width, height);

  // Subtle warm top corner glow
  const glow = ctx.createRadialGradient(140, 40, 10, 140, 40, 420);
  glow.addColorStop(0, 'rgba(217, 138, 78, 0.18)');
  glow.addColorStop(1, 'rgba(11, 9, 8, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Crisp 0px outer hairline frame
  ctx.strokeStyle = '#D98A4E';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, width - 40, height - 40);

  ctx.fillStyle = '#E6B980';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText('MY_BENEFITS  ·  CSC / BANK DBT ACTION CARD', 48, 62);

  ctx.fillStyle = '#FAF6F0';
  ctx.font = '700 30px "Playfair Display", Georgia, serif';
  ctx.fillText(input.schemeName || 'DBT Benefit Payment Check', 48, 106);

  ctx.fillStyle = 'rgba(250, 246, 240, 0.72)';
  ctx.font = '13px "JetBrains Mono", monospace';
  const nameLine = `Applicant: ${profile?.fullName || 'Not provided'}   |   State: ${profile?.state || 'India'}   |   Date: ${new Date().toISOString().slice(0, 10)}`;
  ctx.fillText(nameLine, 48, 138);

  // Divider
  ctx.strokeStyle = 'rgba(230, 185, 128, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(48, 158);
  ctx.lineTo(width - 48, 158);
  ctx.stroke();

  // Metrics strip
  ctx.fillStyle = '#18120F';
  ctx.fillRect(48, 178, width - 96, 68);
  ctx.strokeRect(48, 178, width - 96, 68);

  ctx.fillStyle = '#E6B980';
  ctx.font = '12px "JetBrains Mono", monospace';
  ctx.fillText('RISK LEVEL', 70, 204);
  ctx.fillText('EXPECTED / MO', 260, 204);
  ctx.fillText('RECEIVED / MISSED', 460, 204);
  ctx.fillText('USUAL CREDIT DATE', 690, 204);

  ctx.fillStyle = '#FAF6F0';
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.fillText(result.riskLevel.toUpperCase(), 70, 232);
  ctx.fillText(`Rs ${input.expectedAmount || 0}`, 260, 232);
  ctx.fillText(`${input.monthsReceived} / ${input.monthsMissed}`, 460, 232);
  ctx.fillText(input.usualCreditDate || 'Not set', 690, 232);

  // Findings list
  ctx.fillStyle = '#E6B980';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText('DIAGNOSTIC CHECKLIST TO ASK BRANCH / CSC:', 48, 286);

  let y = 316;
  for (const flag of result.flags.slice(0, 3)) {
    ctx.fillStyle = flag.severity === 'bad' ? '#D98A4E' : '#E6B980';
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText(`• ${flag.title}`, 56, y);
    y += 22;
    ctx.fillStyle = 'rgba(250, 246, 240, 0.78)';
    ctx.font = '12px "JetBrains Mono", monospace';
    const shortLine =
      flag.summary.length > 94 ? `${flag.summary.slice(0, 91)}...` : flag.summary;
    ctx.fillText(shortLine, 70, y);
    y += 30;
  }

  // Request strip
  ctx.strokeStyle = 'rgba(217, 138, 78, 0.45)';
  ctx.beginPath();
  ctx.moveTo(48, 466);
  ctx.lineTo(width - 48, 466);
  ctx.stroke();

  ctx.fillStyle = '#FAF6F0';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText(
    'Please verify: (1) NPCI Mapper DBT status via free Annexure-I form  (2) Last-seeded bank  (3) KYC/hold.',
    48,
    494
  );

  ctx.fillStyle = 'rgba(250, 246, 240, 0.56)';
  ctx.font = '11px "JetBrains Mono", monospace';
  ctx.fillText(
    'Generated offline on-device. Contains NO Aadhaar, PAN, Bank Account, IFSC, OTP, PIN, or CVV.',
    48,
    522
  );

  return canvas.toDataURL('image/png');
}

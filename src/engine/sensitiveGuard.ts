import { normalizeDigits } from './normalize';

export type SensitiveKind =
  | 'otp'
  | 'pin'
  | 'cvv'
  | 'aadhaar'
  | 'pan'
  | 'ifsc'
  | 'bank_account'
  | 'phone';

export interface SensitiveCheckResult {
  triggered: boolean;
  kinds: SensitiveKind[];
  redactedText: string;
}

const OTP_TERMS =
  'otp|one[\\s-]*time\\s*pass(?:word|code)?|ओटीपी|ಓಟಿಪಿ|ఓటీపీ|ఓటిపి|ஓடிபி|ਓਟੀਪੀ|ओ\\.टी\\.पी|ഒടിപി|ওটিপি|ઓટીપી';
const PIN_TERMS =
  'upi\\s*pin|atm\\s*pin|mpin|tpin|pin|पिन|ಪಿನ್|పిన్|பின்|ਪਿੰਨ|പിൻ|পিন|પિન';
const CVV_TERMS =
  'cvv|cvc|security\\s*code|सीवीवी|ಸಿವಿವಿ|సివివి|சிவிவி|ਸੀਵੀਵੀ|സിവിവി|সিভিভি|સીવીવી';
const ACCT_TERMS =
  'a\\/c|acct|account|acc|खाता|ಖಾತೆ|ఖాతా|கணக்கு|ਖਾਤਾ|खाते|അക്കൗണ്ട്|অ্যাকাউন্ট|একাউন্ট|ખાતું|ખાતા';
const CONNECTOR_TERMS =
  'is|was|equals?|=|:|-|को|ಹೀಗಿದೆ|అయితే|ஆகும்|ਹੈ|आहे|ആണ്|হল|છે';

/**
 * Checks user text for sensitive personal/financial IDs BEFORE saving, scanning, or answering FAQs.
 * Covers Aadhaar, PAN, IFSC, Bank Account, OTP, PIN, CVV, and standalone phone numbers across 10 scripts.
 */
export function detectSensitiveData(rawInput: string): SensitiveCheckResult {
  const normalized = normalizeDigits(rawInput);
  const kinds = new Set<SensitiveKind>();
  let redacted = normalizeDigits(rawInput);

  const looksLikeForwardedSms =
    /(?:^|\s)(?:from|sender|प्रेषक|ಇಂದ)\s*:/i.test(normalized) ||
    ((/https?:\/\/|hxxps?:\/\/|bit\.ly|tinyurl|wa\.me|\.apk|\.xyz|\.top|\.click|\.loan|dbt|subsidy|pension/i.test(
      normalized
    ) ||
      /\b(?:pre[\s-]*approved|processing\s*fee|cibil|guaranteed|emi\s+of|loan\s+a\/c|0%\s*interest|rbi\s*approved|kyc\s*update)\b/i.test(
        normalized
      )) &&
      normalized.trim().split(/\s+/).length >= 8);

  // 1. OTP value
  const otpRe = new RegExp(
    `(?:(?:^|[^\\p{L}\\p{N}])(?:${OTP_TERMS}))\\s*(?:${CONNECTOR_TERMS})?\\s*\\d{4,8}(?=$|[^\\p{N}])|(?<=^|[^\\p{N}])\\d{4,8}\\s*(?:is\\s+my\\s+)?(?:${OTP_TERMS})`,
    'giu'
  );
  if (otpRe.test(normalized)) {
    kinds.add('otp');
    redacted = redacted.replace(otpRe, ' [OTP removed]');
  }

  // 2. PIN / MPIN / UPI PIN / ATM PIN value
  const pinRe = new RegExp(
    `(?:(?:^|[^\\p{L}\\p{N}])(?:${PIN_TERMS}))\\s*(?:${CONNECTOR_TERMS})?\\s*\\d{4,6}(?=$|[^\\p{N}])|(?<=^|[^\\p{N}])\\d{4,6}\\s*(?:is\\s+my\\s+)?(?:${PIN_TERMS})`,
    'giu'
  );
  if (pinRe.test(normalized)) {
    kinds.add('pin');
    redacted = redacted.replace(pinRe, ' [PIN removed]');
  }

  // 3. CVV / CVC value
  const cvvRe = new RegExp(
    `(?:(?:^|[^\\p{L}\\p{N}])(?:${CVV_TERMS}))\\s*(?:${CONNECTOR_TERMS})?\\s*\\d{3,4}(?=$|[^\\p{N}])`,
    'giu'
  );
  if (cvvRe.test(normalized)) {
    kinds.add('cvv');
    redacted = redacted.replace(cvvRe, ' [CVV removed]');
  }

  // 4. Aadhaar number (12 digits, plain or grouped 4-4-4, starting with 2-9)
  const aadhaarRe = /\b[2-9]\d{3}[\s-]\d{4}[\s-]\d{4}\b|\b[2-9]\d{11}\b/g;
  if (aadhaarRe.test(normalized)) {
    kinds.add('aadhaar');
    redacted = redacted.replace(aadhaarRe, '[Aadhaar removed]');
  }

  // 5. PAN number (10 chars: AAAAA9999A)
  const panRe = /\b[A-Z]{5}\d{4}[A-Z]\b/gi;
  if (panRe.test(normalized)) {
    kinds.add('pan');
    redacted = redacted.replace(panRe, '[PAN removed]');
  }

  // 6. IFSC code (11 chars: AAAA0XXXXXX)
  const ifscRe = /\b[A-Z]{4}0[A-Z0-9]{6}\b/gi;
  if (ifscRe.test(normalized)) {
    kinds.add('ifsc');
    redacted = redacted.replace(ifscRe, '[IFSC removed]');
  }

  // 7. Bank account number (9 to 18 digits)
  const acctLabeledRe = new RegExp(
    `(?:(?:^|[^\\p{L}\\p{N}])(?:${ACCT_TERMS})(?:\\s*(?:no|num|number|#|नंबर|ಸಂಖ್ಯೆ|సంఖ్య|எண்|ਨੰਬਰ|क्रमांक|നമ്പർ|নম্বর|નંબર))?\\s*(?:${CONNECTOR_TERMS})?\\s*)\\d{9,18}(?=$|[^\\p{N}])`,
    'giu'
  );
  const longDigitsRe = /\b\d{11,18}\b/g;
  if (acctLabeledRe.test(normalized)) {
    kinds.add('bank_account');
    redacted = redacted.replace(acctLabeledRe, ' [account number removed]');
  } else {
    const matches = normalized.match(longDigitsRe) ?? [];
    const nonAadhaarLong = matches.filter(
      (d) => !(d.length === 12 && /^[2-9]/.test(d) && kinds.has('aadhaar'))
    );
    const realAcct = nonAadhaarLong.filter((d) => !/^91[6-9]\d{9}$/.test(d));
    if (realAcct.length > 0) {
      kinds.add('bank_account');
      redacted = redacted.replace(/\b\d{11,18}\b/g, '[account number removed]');
    }
  }

  // 8. Standalone phone number
  const phoneRe = /(?:\+?91[\s-]*)?[6-9]\d{4}[\s-]?\d{5}\b/g;
  if (!looksLikeForwardedSms && phoneRe.test(normalized)) {
    kinds.add('phone');
    redacted = redacted.replace(phoneRe, '[phone removed]');
  }

  // Standalone pure 4-6 digit reply like "482910" (exclude 1930 helpline)
  if (/^\s*\d{4,6}\s*$/.test(normalized) && normalized.trim() !== '1930') {
    kinds.add('otp');
    redacted = '[code removed]';
  }

  redacted = redacted.trim();
  if (kinds.size > 0 && (redacted === rawInput.trim() || !redacted)) {
    redacted = '[sensitive details removed for your safety]';
  }

  return {
    triggered: kinds.size > 0,
    kinds: [...kinds],
    redactedText: redacted,
  };
}

/**
 * Guaranteed storage-safe sanitizer before writing any text to IndexedDB.
 * Strips Aadhaar, PAN, IFSC, bank account numbers, OTP, PIN, and CVV patterns.
 */
export function redactForStorage(rawInput: string): {
  text: string;
  hadRedactions: boolean;
  kinds: SensitiveKind[];
} {
  if (!rawInput.trim()) {
    return { text: '', hadRedactions: false, kinds: [] };
  }
  const check = detectSensitiveData(rawInput);
  return {
    text: check.redactedText.slice(0, 320),
    hadRedactions: check.triggered,
    kinds: check.kinds,
  };
}

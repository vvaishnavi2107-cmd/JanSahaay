export const LOCK_HASH_KEY = 'my_benefits_lock_hash';
export const THEME_STORAGE_KEY = 'my_benefits_theme';
export const LANG_STORAGE_KEY = 'my_benefits_lang';
export const RECOVERY_QUESTION_KEY = 'my_benefits_recovery_q';
export const RECOVERY_HASH_KEY = 'my_benefits_recovery_hash';

export const RECOVERY_QUESTION_IDS = [
  'first_school',
  'favorite_place',
  'childhood_nickname',
  'mothers_maiden_place',
] as const;

export type RecoveryQuestionId = (typeof RECOVERY_QUESTION_IDS)[number];

export interface StoredRecoveryConfig {
  questionId: RecoveryQuestionId;
  answerHash: string;
}

/**
 * Generates a cryptographically strong 6-digit offline local access code
 * using Web Crypto API (zero SMS server, strictly on-device).
 */
export function generateSixDigitCode(): string {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  const num = arr[0] % 1_000_000;
  return String(num).padStart(6, '0');
}

/**
 * Hashes a secret string with SHA-256 via Web Crypto API.
 */
export async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(`my_benefits_vault_v1:${input.trim()}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Normalizes a recovery answer (trim + lowercase) before SHA-256 hashing.
 */
export function normalizeRecoveryAnswer(answer: string): string {
  return answer.trim().toLowerCase();
}

export async function hashRecoveryAnswer(answer: string): Promise<string> {
  const normalized = normalizeRecoveryAnswer(answer);
  const bytes = new TextEncoder().encode(`my_benefits_recovery_v1:${normalized}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function getStoredLockHash(): string | null {
  try {
    return window.localStorage.getItem(LOCK_HASH_KEY);
  } catch {
    return null;
  }
}

export function storeLockHash(hash: string): void {
  try {
    window.localStorage.setItem(LOCK_HASH_KEY, hash);
  } catch {
    // Ignore storage errors
  }
}

export function isRecoveryQuestionId(value: string | null): value is RecoveryQuestionId {
  return (
    value !== null &&
    (RECOVERY_QUESTION_IDS as readonly string[]).includes(value)
  );
}

export function getStoredRecoveryConfig(): StoredRecoveryConfig | null {
  try {
    const q = window.localStorage.getItem(RECOVERY_QUESTION_KEY);
    const h = window.localStorage.getItem(RECOVERY_HASH_KEY);
    if (isRecoveryQuestionId(q) && h && h.length === 64) {
      return { questionId: q, answerHash: h };
    }
    return null;
  } catch {
    return null;
  }
}

export function storeRecoveryConfig(questionId: RecoveryQuestionId, answerHash: string): void {
  try {
    window.localStorage.setItem(RECOVERY_QUESTION_KEY, questionId);
    window.localStorage.setItem(RECOVERY_HASH_KEY, answerHash);
  } catch {
    // Ignore storage errors
  }
}

export function clearRecoveryConfig(): void {
  try {
    window.localStorage.removeItem(RECOVERY_QUESTION_KEY);
    window.localStorage.removeItem(RECOVERY_HASH_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function clearLockHash(): void {
  try {
    window.localStorage.removeItem(LOCK_HASH_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function isValidLocalPin(pin: string): boolean {
  return /^\d{4}$|^\d{6}$/.test(pin.trim());
}

export async function setPinAndRecovery(
  pin: string,
  questionId?: RecoveryQuestionId,
  answer?: string
): Promise<void> {
  if (!isValidLocalPin(pin)) {
    throw new Error('PIN must be 4 or 6 digits');
  }
  const pinHash = await sha256Hex(pin.trim());
  storeLockHash(pinHash);
  if (questionId && answer && normalizeRecoveryAnswer(answer).length > 0) {
    const ansHash = await hashRecoveryAnswer(answer);
    storeRecoveryConfig(questionId, ansHash);
  }
}

export async function verifyAccessCode(code: string, expectedHash: string): Promise<boolean> {
  if (!isValidLocalPin(code)) return false;
  const candidate = await sha256Hex(code.trim());
  return candidate === expectedHash;
}

export async function verifyRecoveryAnswer(
  answer: string,
  expectedHash: string
): Promise<boolean> {
  const normalized = normalizeRecoveryAnswer(answer);
  if (!normalized || !expectedHash) return false;
  const candidate = await hashRecoveryAnswer(normalized);
  return candidate === expectedHash;
}

export const LOCK_HASH_KEY = 'my_benefits_lock_hash';
export const THEME_STORAGE_KEY = 'my_benefits_theme';
export const LANG_STORAGE_KEY = 'my_benefits_lang';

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
 * Hashes a 6-digit code with SHA-256 via Web Crypto API.
 */
export async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(`my_benefits_vault_v1:${input.trim()}`);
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

export async function verifyAccessCode(code: string, expectedHash: string): Promise<boolean> {
  if (!/^\d{6}$/.test(code.trim())) return false;
  const candidate = await sha256Hex(code.trim());
  return candidate === expectedHash;
}

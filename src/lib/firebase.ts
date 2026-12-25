import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  RecaptchaVerifier,
  getAuth,
  onAuthStateChanged,
  signInWithPhoneNumber,
  signOut,
  type Auth,
  type ConfirmationResult,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getFirestore,
  increment,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Firestore,
} from 'firebase/firestore';

export interface PublicStats {
  totalUsers: number;
  totalSchemeChecks: number;
}

export interface FirebaseUserMetaInput {
  uid: string;
  name: string;
  phoneE164: string;
  state: string;
  lang: string;
}

function readEnv(key: string): string {
  const meta = import.meta as unknown as { env?: Record<string, string | undefined> };
  const val = meta.env?.[key];
  if (typeof val !== 'string') return '';
  const trimmed = val.trim();
  if (!trimmed || trimmed.startsWith('MY_') || trimmed.includes('YOUR_')) return '';
  return trimmed;
}

const FIREBASE_CONFIG = {
  apiKey: readEnv('VITE_FIREBASE_API_KEY'),
  authDomain: readEnv('VITE_FIREBASE_AUTH_DOMAIN'),
  projectId: readEnv('VITE_FIREBASE_PROJECT_ID'),
  appId: readEnv('VITE_FIREBASE_APP_ID'),
};

export const isFirebaseConfigured = Boolean(
  FIREBASE_CONFIG.apiKey &&
    FIREBASE_CONFIG.authDomain &&
    FIREBASE_CONFIG.projectId &&
    FIREBASE_CONFIG.appId
);

let appInstance: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;

if (isFirebaseConfigured) {
  try {
    appInstance = initializeApp(FIREBASE_CONFIG);
    authInstance = getAuth(appInstance);
    dbInstance = getFirestore(appInstance);
  } catch {
    appInstance = null;
    authInstance = null;
    dbInstance = null;
  }
}

export const firebaseApp = appInstance;
export const firebaseAuth = authInstance;
export const firebaseDb = dbInstance;

/**
 * Normalizes a 10-digit Indian mobile number into strict E.164 format (+91XXXXXXXXXX).
 * Returns null if the input is not a valid Indian mobile number.
 */
export function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  const ten =
    digits.length === 12 && digits.startsWith('91')
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith('0')
        ? digits.slice(1)
        : digits;

  if (!/^[6-9]\d{9}$/.test(ten)) return null;
  return `+91${ten}`;
}

/**
 * SHA-256 hash of a normalized phone number so raw phone digits are never stored in Firestore.
 */
export async function hashPhoneNumber(phoneE164: string): Promise<string> {
  const normalized = phoneE164.replace(/\s+/g, '').trim();
  const data = new TextEncoder().encode(`jansahaay_phone_v1:${normalized}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

let recaptchaInstance: RecaptchaVerifier | null = null;

export function clearRecaptcha(): void {
  if (recaptchaInstance) {
    try {
      recaptchaInstance.clear();
    } catch {
      // Ignore cleanup errors if container already detached
    }
    recaptchaInstance = null;
  }
}

export function createInvisibleRecaptcha(containerId: string): RecaptchaVerifier {
  if (!authInstance) {
    throw new Error('Firebase Auth is not configured.');
  }
  clearRecaptcha();
  recaptchaInstance = new RecaptchaVerifier(authInstance, containerId, {
    size: 'invisible',
  });
  return recaptchaInstance;
}

export async function sendPhoneOtp(
  phoneE164: string,
  containerId: string
): Promise<ConfirmationResult> {
  if (!authInstance) {
    throw new Error('Firebase Auth is not configured.');
  }
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    throw new Error('You appear to be offline.');
  }
  const verifier = createInvisibleRecaptcha(containerId);
  try {
    return await signInWithPhoneNumber(authInstance, phoneE164, verifier);
  } catch (err) {
    clearRecaptcha();
    throw err;
  }
}

export async function verifyPhoneOtp(
  confirmation: ConfirmationResult,
  otpCode: string
): Promise<User> {
  const cleaned = otpCode.replace(/\D/g, '').slice(0, 6);
  if (cleaned.length !== 6) {
    throw new Error('Enter a valid 6-digit OTP.');
  }
  const credential = await confirmation.confirm(cleaned);
  return credential.user;
}

/**
 * Stores strictly non-sensitive metadata under users/{uid}.
 * Never stores Aadhaar, PAN, bank details, raw phone numbers, or SMS text.
 * Increments stats/public.totalUsers atomically on first sign-up.
 */
export async function upsertUserProfileMeta(input: FirebaseUserMetaInput): Promise<{
  isNewUser: boolean;
}> {
  if (!dbInstance) return { isNewUser: false };

  const safeName = input.name.trim().slice(0, 80) || 'Citizen';
  const safeState = input.state.trim().slice(0, 64) || 'Karnataka';
  const safeLang = input.lang.trim().slice(0, 8) || 'en';
  const phoneHash = await hashPhoneNumber(input.phoneE164);

  const userRef = doc(dbInstance, 'users', input.uid);
  const existing = await getDoc(userRef);

  if (!existing.exists()) {
    await setDoc(userRef, {
      name: safeName,
      phoneHash,
      state: safeState,
      lang: safeLang,
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
    });

    // Atomically increment public counter on first sign-up
    const statsRef = doc(dbInstance, 'stats', 'public');
    try {
      await setDoc(statsRef, { totalUsers: increment(1) }, { merge: true });
    } catch {
      // Do not block sign-in if counter rules restrict anonymous bootstrap
    }
    return { isNewUser: true };
  }

  await updateDoc(userRef, {
    name: safeName,
    state: safeState,
    lang: safeLang,
    lastLoginAt: serverTimestamp(),
  });
  return { isNewUser: false };
}

export async function incrementSchemeCheckCount(): Promise<void> {
  if (!dbInstance || !authInstance?.currentUser) return;
  if (typeof navigator !== 'undefined' && !navigator.onLine) return;

  try {
    const statsRef = doc(dbInstance, 'stats', 'public');
    await setDoc(statsRef, { totalSchemeChecks: increment(1) }, { merge: true });
  } catch {
    // Non-blocking counter update
  }
}

export async function fetchPublicStats(): Promise<PublicStats | null> {
  if (!dbInstance) return null;
  if (typeof navigator !== 'undefined' && !navigator.onLine) return null;

  try {
    const snap = await getDoc(doc(dbInstance, 'stats', 'public'));
    if (!snap.exists()) return null;
    const data = snap.data() as Partial<PublicStats>;
    const totalUsers = typeof data.totalUsers === 'number' && data.totalUsers >= 0 ? data.totalUsers : 0;
    const totalSchemeChecks =
      typeof data.totalSchemeChecks === 'number' && data.totalSchemeChecks >= 0
        ? data.totalSchemeChecks
        : 0;
    return { totalUsers, totalSchemeChecks };
  } catch {
    return null;
  }
}

export function subscribeFirebaseAuth(callback: (user: User | null) => void): () => void {
  if (!authInstance) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(authInstance, callback);
}

export async function signOutFirebase(): Promise<void> {
  clearRecaptcha();
  if (!authInstance) return;
  try {
    await signOut(authInstance);
  } catch {
    // Ignore sign-out errors while offline
  }
}

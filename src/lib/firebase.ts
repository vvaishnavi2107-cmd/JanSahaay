import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  RecaptchaVerifier,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signOut,
  updateProfile,
  type Auth,
  type ConfirmationResult,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getFirestore,
  increment,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Firestore,
} from 'firebase/firestore';

export interface PublicStats {
  totalUsers: number;
  totalSchemeChecks: number;
}

export interface VerifiedPhoneProfile {
  uid: string;
  name: string;
  phoneHash: string;
  state: string;
  lang: string;
}

export interface CreatePhoneProfileInput {
  uid: string;
  name: string;
  phoneE164: string;
  state: string;
  lang: string;
}

export type PhoneProfileResolution =
  | {
      status: 'existing';
      profile: VerifiedPhoneProfile;
      notice: string;
    }
  | {
      status: 'created';
      profile: VerifiedPhoneProfile;
    };

function cleanEnv(val: string | undefined): string {
  if (typeof val !== 'string') return '';
  const trimmed = val.trim();
  if (!trimmed || trimmed.startsWith('MY_') || trimmed.includes('YOUR_')) return '';
  return trimmed;
}

const FIREBASE_CONFIG = {
  apiKey: cleanEnv(import.meta.env.VITE_FIREBASE_API_KEY),
  authDomain: cleanEnv(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN),
  projectId: cleanEnv(import.meta.env.VITE_FIREBASE_PROJECT_ID),
  appId: cleanEnv(import.meta.env.VITE_FIREBASE_APP_ID),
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
 * Normalizes an Indian mobile number strictly into E.164 format (+91XXXXXXXXXX).
 * Returns null if the input is not a valid 10-digit Indian mobile number.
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
 * SHA-256 hash of a normalized E.164 phone number so raw phone digits are never stored in Firestore.
 * Used as the immutable Firestore document ID in `users/{phoneHash}` and as the local vault scope key.
 */
export async function hashPhoneNumber(phoneE164: string): Promise<string> {
  const normalized = phoneE164.replace(/\s+/g, '').trim();
  const data = new TextEncoder().encode(`jansahaay_phone_v1:${normalized}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Builds the clear duplicate-phone notice shown when logging into an existing profile.
 */
export function formatExistingPhoneNotice(existingName: string): string {
  const safeName = existingName.trim() || 'Citizen';
  return `This phone number is already registered as ${safeName}. One profile per phone number is allowed.`;
}

/**
 * Derives the isolated IndexedDB vault owner key bound to the verified phoneHash.
 */
export function getVaultOwnerKeyForPhone(phoneHash: string): string {
  return `phone:${phoneHash}`;
}

let recaptchaInstance: RecaptchaVerifier | null = null;

export function getFriendlyAuthError(err: unknown, fallback: string): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err && typeof err.code === 'string'
      ? err.code
      : '';

  switch (code) {
    case 'auth/invalid-phone-number':
      return 'Enter a valid 10-digit Indian mobile number.';
    case 'auth/missing-phone-number':
      return 'Please enter your mobile number.';
    case 'auth/invalid-verification-code':
      return 'That 6-digit OTP is incorrect. Please check and try again.';
    case 'auth/code-expired':
      return 'This OTP expired. Please request a new one.';
    case 'auth/too-many-requests':
      return 'Too many OTP attempts. Please wait a few minutes before trying again.';
    case 'auth/quota-exceeded':
      return 'SMS limit reached for today. Please try again later.';
    case 'auth/captcha-check-failed':
      return 'Verification check failed. Please refresh and try again.';
    case 'auth/invalid-email':
      return 'Enter a valid email address.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please try again or reset it.';
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please check and try again.';
    case 'auth/user-not-found':
      return 'No account found with that email. Try creating an account.';
    case 'auth/email-already-in-use':
      return 'An account already exists with this email. Try signing in instead.';
    case 'auth/weak-password':
      return 'Password is too weak. Use at least 6 characters.';
    case 'auth/missing-password':
      return 'Please enter your password.';
    case 'auth/user-disabled':
      return 'This account has been disabled.';
    case 'auth/unauthorized-domain':
      return 'This domain is not yet allowed for sign-in in Firebase Console.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled in Firebase Authentication yet.';
    case 'auth/network-request-failed':
      return 'Could not reach the sign-in service. Check your internet connection.';
    default: {
      if (err instanceof Error && err.message) return err.message;
      return fallback;
    }
  }
}

export async function hashEmailAddress(email: string): Promise<string> {
  const normalized = email.trim().toLowerCase();
  const data = new TextEncoder().encode(`jansahaay_email_v1:${normalized}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function getVaultOwnerKeyForEmail(emailHash: string): string {
  return `email:${emailHash}`;
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  if (!authInstance) {
    throw new Error('Firebase Auth is not configured.');
  }
  const credential = await signInWithEmailAndPassword(authInstance, email.trim(), password);
  return credential.user;
}

export async function createAccountWithEmail(
  email: string,
  password: string,
  fullName: string
): Promise<User> {
  if (!authInstance) {
    throw new Error('Firebase Auth is not configured.');
  }
  const credential = await createUserWithEmailAndPassword(authInstance, email.trim(), password);
  const trimmedName = fullName.trim();
  if (trimmedName) {
    try {
      await updateProfile(credential.user, { displayName: trimmedName });
    } catch {
      // Non-blocking displayName update
    }
  }
  return credential.user;
}

export async function sendEmailPasswordReset(email: string): Promise<void> {
  if (!authInstance) {
    throw new Error('Firebase Auth is not configured.');
  }
  await sendPasswordResetEmail(authInstance, email.trim());
}

export function clearRecaptcha(containerId?: string): void {
  if (recaptchaInstance) {
    try {
      recaptchaInstance.clear();
    } catch {
      // Ignore cleanup errors if container already detached
    }
    recaptchaInstance = null;
  }
  if (containerId && typeof document !== 'undefined') {
    const el = document.getElementById(containerId);
    if (el) el.innerHTML = '';
  }
}

export function createInvisibleRecaptcha(containerId: string): RecaptchaVerifier {
  if (!authInstance) {
    throw new Error('Firebase Auth is not configured.');
  }
  clearRecaptcha(containerId);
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
    await verifier.render();
    return await signInWithPhoneNumber(authInstance, phoneE164, verifier);
  } catch (err) {
    clearRecaptcha(containerId);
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

function mapDocToProfile(phoneHash: string, data: Record<string, unknown>): VerifiedPhoneProfile {
  return {
    uid: typeof data.uid === 'string' ? data.uid : '',
    name: typeof data.name === 'string' && data.name.trim() ? data.name.trim() : 'Citizen',
    phoneHash,
    state: typeof data.state === 'string' && data.state.trim() ? data.state.trim() : 'Karnataka',
    lang: typeof data.lang === 'string' && data.lang.trim() ? data.lang.trim() : 'en',
  };
}

/**
 * Checks whether `users/{phoneHash}` already exists in Firestore.
 * Never modifies existing records.
 */
export async function lookupPhoneProfile(
  phoneHash: string
): Promise<VerifiedPhoneProfile | null> {
  if (!dbInstance) return null;
  const userRef = doc(dbInstance, 'users', phoneHash);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return null;
  return mapDocToProfile(phoneHash, snap.data() as Record<string, unknown>);
}

/**
 * Updates `lastLoginAt` ONLY if the caller owns the existing document (`uid` matches).
 * Never alters `name`, `uid`, `phoneHash`, or `createdAt`.
 */
export async function touchPhoneProfileLogin(phoneHash: string, uid: string): Promise<void> {
  if (!dbInstance || !uid) return;
  try {
    const userRef = doc(dbInstance, 'users', phoneHash);
    const snap = await getDoc(userRef);
    if (!snap.exists()) return;
    const data = snap.data() as Record<string, unknown>;
    if (data.uid === uid) {
      await updateDoc(userRef, { lastLoginAt: serverTimestamp() });
    }
  } catch {
    // Non-blocking login timestamp refresh
  }
}

/**
 * Atomically enforces "1 Phone Number = 1 Unique Profile" using `users/{phoneHash}` as doc ID.
 * - If `users/{phoneHash}` ALREADY exists: returns `{ status: 'existing', profile, notice }`
 *   without overwriting `name` or `uid`.
 * - If `users/{phoneHash}` does NOT exist: creates the document with
 *   `{ uid, name, phoneHash, state, lang, createdAt, lastLoginAt }` and increments `stats/public.totalUsers`.
 */
export async function createOrResolvePhoneProfile(
  input: CreatePhoneProfileInput
): Promise<PhoneProfileResolution> {
  const safeName = input.name.trim().slice(0, 80) || 'Citizen';
  const safeState = input.state.trim().slice(0, 64) || 'Karnataka';
  const safeLang = input.lang.trim().slice(0, 8) || 'en';
  const phoneHash = await hashPhoneNumber(input.phoneE164);

  if (!dbInstance) {
    throw new Error('Firestore is not configured.');
  }

  const userRef = doc(dbInstance, 'users', phoneHash);

  const result = await runTransaction<PhoneProfileResolution>(dbInstance, async (tx) => {
    const snap = await tx.get(userRef);
    if (snap.exists()) {
      const existingProfile = mapDocToProfile(phoneHash, snap.data() as Record<string, unknown>);
      return {
        status: 'existing',
        profile: existingProfile,
        notice: formatExistingPhoneNotice(existingProfile.name),
      };
    }

    tx.set(userRef, {
      uid: input.uid,
      name: safeName,
      phoneHash,
      state: safeState,
      lang: safeLang,
      createdAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
    });

    return {
      status: 'created',
      profile: {
        uid: input.uid,
        name: safeName,
        phoneHash,
        state: safeState,
        lang: safeLang,
      },
    };
  });

  if (result.status === 'created') {
    const statsRef = doc(dbInstance, 'stats', 'public');
    try {
      await setDoc(statsRef, { totalUsers: increment(1) }, { merge: true });
    } catch {
      // Do not block sign-in if counter rules restrict initial creation
    }
  } else if (result.profile.uid === input.uid) {
    void touchPhoneProfileLogin(phoneHash, input.uid);
  }

  return result;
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

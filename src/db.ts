export type BenefitCategory =
  | 'women_children'
  | 'student'
  | 'pensioner'
  | 'labourer'
  | 'general';

export type IncomeBand =
  | 'below_1l'
  | '1l_to_2_5l'
  | '2_5l_to_5l'
  | '5l_to_8l'
  | 'above_8l';

export type RationCardType = 'aay' | 'phh_bpl' | 'apl' | 'none';

export interface UserProfile {
  id: string; // 'current' for offline local vault, or 'uid:<firebaseUid>' for isolated Phone OTP profiles
  ownerKey?: string;
  fullName: string;
  dob: string; // YYYY-MM-DD
  state: string;
  category: BenefitCategory;
  incomeBand: IncomeBand;
  rationCard: RationCardType;
  // Collapsible Scheme-Specific Details (strictly NO Aadhaar/PAN/Bank/IFSC/OTP/PIN/CVV)
  gender: 'female' | 'male' | 'other' | 'prefer_not';
  maritalStatus: 'single' | 'married' | 'widowed' | 'separated' | 'na';
  hasGirlChildUnder10: boolean;
  isPregnantOrLactating: boolean;
  isEnrolledStudent: boolean;
  isUnorganizedWorker: boolean;
  hasEshramCard: boolean;
  hasJobCard: boolean;
  npciSeededStatus: 'confirmed' | 'unsure' | 'not_seeded';
  bankAccountAge: 'under_6m' | '6m_to_2y' | 'over_2y' | 'unsure';
  updatedAt: string;
}

export interface PaymentCheckRecord {
  id?: number;
  ownerKey?: string;
  createdAt: string;
  schemeName: string;
  applicationDate: string;
  expectedAmount: number;
  monthsReceived: number;
  monthsMissed: number;
  usualCreditDate: string;
  smsErrorText: string; // Always redacted before storing
  riskLevel: 'high' | 'medium' | 'low';
  flags: Array<{ id: string; severity: 'bad' | 'warn' | 'good'; title: string; summary: string }>;
}

export interface ScamScanRecord {
  id?: number;
  ownerKey?: string;
  createdAt: string;
  redactedPreview: string; // Sensitive IDs ALWAYS stripped before storing
  riskScore: number;
  verdict: 'good' | 'warn' | 'bad';
  scamCategories: string[];
  hadSensitiveRedacted: boolean;
}

export interface TtsCacheRecord {
  key: string;
  audioBase64: string;
  mimeType: string;
  cachedAt: number;
}

// Keep existing DB name & store names intact so saved offline vaults keep working seamlessly.
const DB_NAME = 'my_benefits_db';
const DB_VERSION = 2;
const STORE_PROFILE = 'profile';
const STORE_PAYMENTS = 'payment_checks';
const STORE_SCAMS = 'scam_scans';
const STORE_TTS_CACHE = 'tts_cache';
const TTS_TTL_MS = 24 * 60 * 60 * 1000;

let activeOwnerKey = 'local';
let dbPromise: Promise<IDBDatabase> | null = null;

/**
 * Binds subsequent IndexedDB reads/writes to either the default offline vault ('local')
 * or an authenticated user's isolated vault ('uid:<firebaseUid>').
 */
export function setActiveVaultOwner(ownerKey: string): void {
  activeOwnerKey = ownerKey.trim() || 'local';
}

export function getActiveVaultOwner(): string {
  return activeOwnerKey;
}

function getProfileStorageKey(): string {
  return activeOwnerKey === 'local' ? 'current' : activeOwnerKey;
}

function matchesActiveOwner(recordOwnerKey: string | undefined): boolean {
  if (activeOwnerKey === 'local') {
    return !recordOwnerKey || recordOwnerKey === 'local';
  }
  return recordOwnerKey === activeOwnerKey;
}

function openDatabase(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_PROFILE)) {
        db.createObjectStore(STORE_PROFILE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_PAYMENTS)) {
        db.createObjectStore(STORE_PAYMENTS, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(STORE_SCAMS)) {
        db.createObjectStore(STORE_SCAMS, { keyPath: 'id', autoIncrement: true });
      }
      if (!db.objectStoreNames.contains(STORE_TTS_CACHE)) {
        db.createObjectStore(STORE_TTS_CACHE, { keyPath: 'key' });
      }
    };

    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        dbPromise = null;
      };
      resolve(db);
    };

    request.onerror = () => {
      dbPromise = null;
      reject(request.error ?? new Error('Failed to open local vault database.'));
    };
  });

  return dbPromise;
}

export async function saveProfile(
  profile: Omit<UserProfile, 'id' | 'updatedAt' | 'ownerKey'>
): Promise<UserProfile> {
  const db = await openDatabase();
  const record: UserProfile = {
    ...profile,
    id: getProfileStorageKey(),
    ownerKey: activeOwnerKey,
    updatedAt: new Date().toISOString(),
  };

  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_PROFILE, 'readwrite');
    tx.objectStore(STORE_PROFILE).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to save profile.'));
  });

  return record;
}

export async function getProfile(): Promise<UserProfile | null> {
  const db = await openDatabase();
  const key = getProfileStorageKey();
  return new Promise<UserProfile | null>((resolve, reject) => {
    const tx = db.transaction(STORE_PROFILE, 'readonly');
    const req = tx.objectStore(STORE_PROFILE).get(key);
    req.onsuccess = () => resolve((req.result as UserProfile | undefined) ?? null);
    req.onerror = () => reject(req.error ?? new Error('Failed to read profile.'));
  });
}

export async function addPaymentCheck(
  entry: Omit<PaymentCheckRecord, 'id' | 'ownerKey'>
): Promise<number> {
  const db = await openDatabase();
  const scoped: Omit<PaymentCheckRecord, 'id'> = {
    ...entry,
    ownerKey: activeOwnerKey,
  };
  return new Promise<number>((resolve, reject) => {
    const tx = db.transaction(STORE_PAYMENTS, 'readwrite');
    const req = tx.objectStore(STORE_PAYMENTS).add(scoped);
    req.onsuccess = () => resolve(Number(req.result));
    req.onerror = () => reject(req.error ?? new Error('Failed to store payment check.'));
  });
}

export async function getPaymentChecks(): Promise<PaymentCheckRecord[]> {
  const db = await openDatabase();
  return new Promise<PaymentCheckRecord[]>((resolve, reject) => {
    const tx = db.transaction(STORE_PAYMENTS, 'readonly');
    const req = tx.objectStore(STORE_PAYMENTS).getAll();
    req.onsuccess = () => {
      const list = ((req.result as PaymentCheckRecord[] | undefined) ?? []).filter((r) =>
        matchesActiveOwner(r.ownerKey)
      );
      list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      resolve(list);
    };
    req.onerror = () => reject(req.error ?? new Error('Failed to load payment checks.'));
  });
}

export async function addScamScan(
  entry: Omit<ScamScanRecord, 'id' | 'ownerKey'>
): Promise<number> {
  const db = await openDatabase();
  const scoped: Omit<ScamScanRecord, 'id'> = {
    ...entry,
    ownerKey: activeOwnerKey,
  };
  return new Promise<number>((resolve, reject) => {
    const tx = db.transaction(STORE_SCAMS, 'readwrite');
    const req = tx.objectStore(STORE_SCAMS).add(scoped);
    req.onsuccess = () => resolve(Number(req.result));
    req.onerror = () => reject(req.error ?? new Error('Failed to store scam scan.'));
  });
}

export async function getScamScans(): Promise<ScamScanRecord[]> {
  const db = await openDatabase();
  return new Promise<ScamScanRecord[]>((resolve, reject) => {
    const tx = db.transaction(STORE_SCAMS, 'readonly');
    const req = tx.objectStore(STORE_SCAMS).getAll();
    req.onsuccess = () => {
      const list = ((req.result as ScamScanRecord[] | undefined) ?? []).filter((r) =>
        matchesActiveOwner(r.ownerKey)
      );
      list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      resolve(list);
    };
    req.onerror = () => reject(req.error ?? new Error('Failed to load scam scan history.'));
  });
}

export async function getCachedTtsAudio(key: string): Promise<TtsCacheRecord | null> {
  try {
    const db = await openDatabase();
    return await new Promise<TtsCacheRecord | null>((resolve) => {
      const tx = db.transaction(STORE_TTS_CACHE, 'readonly');
      const req = tx.objectStore(STORE_TTS_CACHE).get(key);
      req.onsuccess = () => {
        const rec = req.result as TtsCacheRecord | undefined;
        if (!rec || Date.now() - rec.cachedAt > TTS_TTL_MS) {
          resolve(null);
          return;
        }
        resolve(rec);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function putCachedTtsAudio(
  key: string,
  audioBase64: string,
  mimeType: string
): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_TTS_CACHE, 'readwrite');
      const store = tx.objectStore(STORE_TTS_CACHE);
      store.put({
        key,
        audioBase64,
        mimeType,
        cachedAt: Date.now(),
      } satisfies TtsCacheRecord);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Ignore cache write errors in restricted storage contexts
  }
}

export async function clearAllLocalData(): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(
        [STORE_PROFILE, STORE_PAYMENTS, STORE_SCAMS, STORE_TTS_CACHE],
        'readwrite'
      );
      tx.objectStore(STORE_PROFILE).clear();
      tx.objectStore(STORE_PAYMENTS).clear();
      tx.objectStore(STORE_SCAMS).clear();
      tx.objectStore(STORE_TTS_CACHE).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to clear local database.'));
    });
  } catch {
    if (typeof indexedDB !== 'undefined') {
      await new Promise<void>((resolve) => {
        const del = indexedDB.deleteDatabase(DB_NAME);
        del.onsuccess = () => resolve();
        del.onerror = () => resolve();
        del.onblocked = () => resolve();
      });
    }
    dbPromise = null;
  }

  try {
    window.localStorage.removeItem('my_benefits_lock_hash');
    window.localStorage.removeItem('my_benefits_recovery_q');
    window.localStorage.removeItem('my_benefits_recovery_hash');
    window.localStorage.removeItem('my_benefits_state');
    window.localStorage.removeItem('my_benefits_location_done');
    window.localStorage.removeItem('my_benefits_theme');
    window.localStorage.removeItem('my_benefits_lang');
  } catch {
    // Ignore storage restriction errors.
  }
}

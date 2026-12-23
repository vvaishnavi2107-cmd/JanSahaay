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
  id: 'current';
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
  createdAt: string;
  redactedPreview: string; // Sensitive IDs ALWAYS stripped before storing
  riskScore: number;
  verdict: 'good' | 'warn' | 'bad';
  scamCategories: string[];
  hadSensitiveRedacted: boolean;
}

const DB_NAME = 'my_benefits_db';
const DB_VERSION = 1;
const STORE_PROFILE = 'profile';
const STORE_PAYMENTS = 'payment_checks';
const STORE_SCAMS = 'scam_scans';

let dbPromise: Promise<IDBDatabase> | null = null;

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

export async function saveProfile(profile: Omit<UserProfile, 'id' | 'updatedAt'>): Promise<UserProfile> {
  const db = await openDatabase();
  const record: UserProfile = {
    ...profile,
    id: 'current',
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
  return new Promise<UserProfile | null>((resolve, reject) => {
    const tx = db.transaction(STORE_PROFILE, 'readonly');
    const req = tx.objectStore(STORE_PROFILE).get('current');
    req.onsuccess = () => resolve((req.result as UserProfile | undefined) ?? null);
    req.onerror = () => reject(req.error ?? new Error('Failed to read profile.'));
  });
}

export async function addPaymentCheck(entry: Omit<PaymentCheckRecord, 'id'>): Promise<number> {
  const db = await openDatabase();
  return new Promise<number>((resolve, reject) => {
    const tx = db.transaction(STORE_PAYMENTS, 'readwrite');
    const req = tx.objectStore(STORE_PAYMENTS).add(entry);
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
      const list = (req.result as PaymentCheckRecord[] | undefined) ?? [];
      list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      resolve(list);
    };
    req.onerror = () => reject(req.error ?? new Error('Failed to load payment checks.'));
  });
}

export async function addScamScan(entry: Omit<ScamScanRecord, 'id'>): Promise<number> {
  const db = await openDatabase();
  return new Promise<number>((resolve, reject) => {
    const tx = db.transaction(STORE_SCAMS, 'readwrite');
    const req = tx.objectStore(STORE_SCAMS).add(entry);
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
      const list = (req.result as ScamScanRecord[] | undefined) ?? [];
      list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      resolve(list);
    };
    req.onerror = () => reject(req.error ?? new Error('Failed to load scam scan history.'));
  });
}

export async function clearAllLocalData(): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_PROFILE, STORE_PAYMENTS, STORE_SCAMS], 'readwrite');
      tx.objectStore(STORE_PROFILE).clear();
      tx.objectStore(STORE_PAYMENTS).clear();
      tx.objectStore(STORE_SCAMS).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to clear local database.'));
    });
  } catch {
    // Fallback to deleting DB directly if opening failed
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

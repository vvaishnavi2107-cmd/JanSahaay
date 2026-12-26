import { EMPTY_ABOUT_YOU, type AboutYouProfile } from '../engine/civicEligibility';
import { isCivicLang } from '../data/civicI18n';
import type { CivicLang, CivicSchemeId } from '../data/civicSchemes';
import type { NameFields } from '../engine/nameCheck';

export const CIVIC_STORE_KEY = 'jansahaay_civic_v1';

export interface SavedPaymentCheck {
  id: string;
  createdAt: string;
  schemeId: CivicSchemeId;
  schemeName: string;
  daysElapsed: number;
  missedCount: number;
  shortfall: number;
  topCause: string;
}

export interface SentComplaintRecord {
  id: string;
  schemeId: CivicSchemeId;
  office: string;
  diaryRef: string;
  sentDate: string; // YYYY-MM-DD
  promisedReplyDate: string; // YYYY-MM-DD
  status: 'open' | 'resolved';
  createdAt: string;
}

export interface ActivityEntry {
  id: string;
  at: string;
  summary: string;
}

export interface CivicState {
  profile: AboutYouProfile;
  theme: 'light' | 'dark';
  lang: CivicLang;
  autoReadAnswers: boolean;
  autoDetectDismissed: boolean;
  detectedState: string | null;
  localLockEnabled: boolean;
  savedChecks: SavedPaymentCheck[];
  complaints: SentComplaintRecord[];
  names: NameFields;
  nameMismatchFlag: boolean;
  nameMismatchNote: string;
  guideProgress: Record<string, number[]>; // schemeId -> checked step numbers
  activity: ActivityEntry[];
  signedInPhoneName: string | null;
}

export function createDefaultCivicState(): CivicState {
  return {
    profile: { ...EMPTY_ABOUT_YOU },
    theme: 'dark',
    lang: 'en',
    autoReadAnswers: false,
    autoDetectDismissed: false,
    detectedState: null,
    localLockEnabled: false,
    savedChecks: [],
    complaints: [],
    names: { aadhaar: '', bank: '', card: '', scheme: '' },
    nameMismatchFlag: false,
    nameMismatchNote: '',
    guideProgress: {},
    activity: [],
    signedInPhoneName: null,
  };
}

export function loadCivicState(): CivicState {
  if (typeof window === 'undefined') return createDefaultCivicState();
  try {
    const raw = window.localStorage.getItem(CIVIC_STORE_KEY);
    if (!raw) return createDefaultCivicState();
    const parsed = JSON.parse(raw) as Partial<CivicState>;
    const defaults = createDefaultCivicState();
    return {
      ...defaults,
      ...parsed,
      profile: { ...defaults.profile, ...(parsed.profile ?? {}) },
      names: { ...defaults.names, ...(parsed.names ?? {}) },
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      lang: isCivicLang(parsed.lang) ? parsed.lang : 'en',
      autoReadAnswers: Boolean(parsed.autoReadAnswers),
      autoDetectDismissed: Boolean(parsed.autoDetectDismissed),
      detectedState: typeof parsed.detectedState === 'string' ? parsed.detectedState : null,
      localLockEnabled: Boolean(parsed.localLockEnabled),
      savedChecks: Array.isArray(parsed.savedChecks) ? parsed.savedChecks.slice(0, 20) : [],
      complaints: Array.isArray(parsed.complaints) ? parsed.complaints.slice(0, 30) : [],
      guideProgress:
        parsed.guideProgress && typeof parsed.guideProgress === 'object' ? parsed.guideProgress : {},
      activity: Array.isArray(parsed.activity) ? parsed.activity.slice(0, 30) : [],
      signedInPhoneName:
        typeof parsed.signedInPhoneName === 'string' ? parsed.signedInPhoneName : null,
    };
  } catch {
    return createDefaultCivicState();
  }
}

export function saveCivicState(state: CivicState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CIVIC_STORE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function wipeCivicState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CIVIC_STORE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function isComplaintOverdue(
  c: SentComplaintRecord,
  todayIso: string = new Date().toISOString().slice(0, 10)
): boolean {
  if (c.status === 'resolved' || !c.promisedReplyDate) return false;
  return c.promisedReplyDate < todayIso;
}

export function addActivity(
  list: ActivityEntry[],
  summary: string
): ActivityEntry[] {
  const entry: ActivityEntry = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    at: new Date().toISOString(),
    summary,
  };
  return [entry, ...list].slice(0, 30);
}

export function exportCivicDataJson(state: CivicState): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      app: 'JanSahaay',
      data: state,
    },
    null,
    2
  );
}

import type { LangCode } from '../data/langMeta';

export const STATE_STORAGE_KEY = 'my_benefits_state';
export const LOCATION_GATE_DONE_KEY = 'my_benefits_location_done';

export interface LocationMatchResult {
  state: string;
  lang: LangCode;
  matched: boolean;
}

interface StateBoundingBox {
  state: string;
  lang: LangCode;
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}

/**
 * Lightweight 100% offline approximate bounding boxes for Indian states & UTs.
 * Ordered more-specific first so border/coastal metros (Bengaluru, Mumbai,
 * Surat, Hyderabad, Chennai, Kochi, Kolkata, Chandigarh, Delhi) map accurately.
 * Coordinates are processed strictly in memory and discarded immediately.
 */
const STATE_BOXES: StateBoundingBox[] = [
  // Small UTs & coastal states first to avoid overlap with larger neighbors
  { state: 'Chandigarh', lang: 'pa', minLat: 30.69, maxLat: 30.80, minLng: 76.72, maxLng: 76.85 },
  { state: 'Delhi (NCT)', lang: 'hi', minLat: 28.40, maxLat: 28.89, minLng: 76.83, maxLng: 77.35 },
  { state: 'Goa', lang: 'en', minLat: 14.89, maxLat: 15.80, minLng: 73.68, maxLng: 74.35 },
  { state: 'Puducherry', lang: 'ta', minLat: 11.82, maxLat: 12.04, minLng: 79.71, maxLng: 79.88 },
  { state: 'Dadra & Nagar Haveli and Daman & Diu', lang: 'gu', minLat: 20.08, maxLat: 20.47, minLng: 72.78, maxLng: 73.22 },
  { state: 'Lakshadweep', lang: 'ml', minLat: 8.20, maxLat: 11.75, minLng: 72.00, maxLng: 74.00 },
  { state: 'Andaman & Nicobar Islands', lang: 'en', minLat: 6.70, maxLat: 13.70, minLng: 92.20, maxLng: 94.00 },

  // Kerala -> Malayalam (ml)
  { state: 'Kerala', lang: 'ml', minLat: 8.17, maxLat: 12.78, minLng: 74.85, maxLng: 76.45 },
  { state: 'Kerala', lang: 'ml', minLat: 8.17, maxLat: 10.60, minLng: 76.45, maxLng: 77.15 },

  // Karnataka -> Kannada (kn) (placed before Tamil Nadu to protect Bengaluru/Mysuru/Mangaluru)
  { state: 'Karnataka', lang: 'kn', minLat: 12.10, maxLat: 15.20, minLng: 74.05, maxLng: 77.82 },
  { state: 'Karnataka', lang: 'kn', minLat: 11.65, maxLat: 12.10, minLng: 76.10, maxLng: 77.25 },
  { state: 'Karnataka', lang: 'kn', minLat: 15.20, maxLat: 18.46, minLng: 74.35, maxLng: 77.55 },

  // Tamil Nadu -> Tamil (ta)
  { state: 'Tamil Nadu', lang: 'ta', minLat: 8.07, maxLat: 13.56, minLng: 76.23, maxLng: 80.35 },

  // Coastal & Rayalaseema Andhra Pradesh before Telangana (protects Vijayawada, Guntur, Visakhapatnam, Tirupati)
  { state: 'Andhra Pradesh', lang: 'te', minLat: 12.62, maxLat: 16.90, minLng: 79.85, maxLng: 84.78 },
  { state: 'Andhra Pradesh', lang: 'te', minLat: 16.90, maxLat: 19.16, minLng: 81.35, maxLng: 84.78 },
  { state: 'Andhra Pradesh', lang: 'te', minLat: 12.62, maxLat: 15.82, minLng: 76.76, maxLng: 80.10 },

  // Telangana -> Telugu (te)
  { state: 'Telangana', lang: 'te', minLat: 15.83, maxLat: 19.92, minLng: 77.24, maxLng: 81.34 },

  // Gujarat -> Gujarati (gu) (placed before Maharashtra to protect Surat/Valsad/Vadodara)
  { state: 'Gujarat', lang: 'gu', minLat: 20.40, maxLat: 24.71, minLng: 68.18, maxLng: 74.20 },

  // Maharashtra -> Marathi (mr)
  { state: 'Maharashtra', lang: 'mr', minLat: 15.60, maxLat: 21.80, minLng: 72.65, maxLng: 80.90 },

  // Punjab -> Punjabi (pa)
  { state: 'Punjab', lang: 'pa', minLat: 29.53, maxLat: 32.51, minLng: 73.88, maxLng: 76.94 },

  // West Bengal -> Bengali (bn)
  { state: 'West Bengal', lang: 'bn', minLat: 21.52, maxLat: 27.22, minLng: 85.82, maxLng: 89.88 },

  // Eastern & North-Eastern states
  { state: 'Sikkim', lang: 'en', minLat: 27.07, maxLat: 28.13, minLng: 88.01, maxLng: 88.92 },
  { state: 'Tripura', lang: 'bn', minLat: 22.94, maxLat: 24.53, minLng: 91.15, maxLng: 92.34 },
  { state: 'Meghalaya', lang: 'en', minLat: 25.03, maxLat: 26.12, minLng: 89.82, maxLng: 92.80 },
  { state: 'Mizoram', lang: 'en', minLat: 21.94, maxLat: 24.52, minLng: 92.26, maxLng: 93.44 },
  { state: 'Manipur', lang: 'en', minLat: 23.83, maxLat: 25.69, minLng: 92.98, maxLng: 94.78 },
  { state: 'Nagaland', lang: 'en', minLat: 25.20, maxLat: 27.04, minLng: 93.33, maxLng: 95.24 },
  { state: 'Arunachal Pradesh', lang: 'en', minLat: 26.65, maxLat: 29.46, minLng: 91.55, maxLng: 97.42 },
  { state: 'Assam', lang: 'bn', minLat: 24.13, maxLat: 27.97, minLng: 89.70, maxLng: 96.02 },
  { state: 'Odisha', lang: 'en', minLat: 17.81, maxLat: 22.57, minLng: 81.39, maxLng: 87.49 },

  // Hindi-belt states -> Hindi (hi)
  { state: 'Uttar Pradesh', lang: 'hi', minLat: 23.87, maxLat: 30.40, minLng: 77.09, maxLng: 84.63 },
  { state: 'Uttarakhand', lang: 'hi', minLat: 28.72, maxLat: 31.46, minLng: 77.57, maxLng: 81.04 },
  { state: 'Himachal Pradesh', lang: 'hi', minLat: 30.38, maxLat: 33.22, minLng: 75.59, maxLng: 79.01 },
  { state: 'Haryana', lang: 'hi', minLat: 27.65, maxLat: 30.93, minLng: 74.46, maxLng: 77.60 },
  { state: 'Rajasthan', lang: 'hi', minLat: 23.06, maxLat: 30.20, minLng: 69.48, maxLng: 77.25 },
  { state: 'Madhya Pradesh', lang: 'hi', minLat: 21.10, maxLat: 26.87, minLng: 74.03, maxLng: 82.81 },
  { state: 'Bihar', lang: 'hi', minLat: 24.28, maxLat: 27.52, minLng: 83.32, maxLng: 88.30 },
  { state: 'Jharkhand', lang: 'hi', minLat: 21.97, maxLat: 25.33, minLng: 83.32, maxLng: 87.95 },
  { state: 'Chhattisgarh', lang: 'hi', minLat: 17.78, maxLat: 24.10, minLng: 80.24, maxLng: 84.40 },

  // Northern territories
  { state: 'Jammu & Kashmir', lang: 'hi', minLat: 32.28, maxLat: 35.10, minLng: 73.76, maxLng: 76.80 },
  { state: 'Ladakh', lang: 'hi', minLat: 32.50, maxLat: 37.00, minLng: 75.50, maxLng: 79.90 },
];

export const STATE_TO_DEFAULT_LANG: Record<string, LangCode> = {
  'Andhra Pradesh': 'te',
  'Arunachal Pradesh': 'en',
  Assam: 'bn',
  Bihar: 'hi',
  Chhattisgarh: 'hi',
  Goa: 'en',
  Gujarat: 'gu',
  Haryana: 'hi',
  'Himachal Pradesh': 'hi',
  Jharkhand: 'hi',
  Karnataka: 'kn',
  Kerala: 'ml',
  'Madhya Pradesh': 'hi',
  Maharashtra: 'mr',
  Manipur: 'en',
  Meghalaya: 'en',
  Mizoram: 'en',
  Nagaland: 'en',
  Odisha: 'en',
  Punjab: 'pa',
  Rajasthan: 'hi',
  Sikkim: 'en',
  'Tamil Nadu': 'ta',
  Telangana: 'te',
  Tripura: 'bn',
  'Uttar Pradesh': 'hi',
  Uttarakhand: 'hi',
  'West Bengal': 'bn',
  'Andaman & Nicobar Islands': 'en',
  Chandigarh: 'pa',
  'Dadra & Nagar Haveli and Daman & Diu': 'gu',
  'Delhi (NCT)': 'hi',
  'Jammu & Kashmir': 'hi',
  Ladakh: 'hi',
  Lakshadweep: 'ml',
  Puducherry: 'ta',
};

/**
 * Matches approximate coordinates to an Indian State/UT and regional language
 * completely offline. Never stores or transmits coordinates.
 */
export function matchLocationFromCoords(lat: number, lng: number): LocationMatchResult {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return { state: 'Karnataka', lang: 'en', matched: false };
  }

  for (const box of STATE_BOXES) {
    if (lat >= box.minLat && lat <= box.maxLat && lng >= box.minLng && lng <= box.maxLng) {
      return {
        state: box.state,
        lang: box.lang,
        matched: true,
      };
    }
  }

  return {
    state: 'Karnataka',
    lang: 'en',
    matched: false,
  };
}

export function getDefaultLangForState(state: string): LangCode {
  return STATE_TO_DEFAULT_LANG[state] ?? 'en';
}

export function getStoredState(): string | null {
  try {
    return window.localStorage.getItem(STATE_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function storeState(state: string): void {
  try {
    window.localStorage.setItem(STATE_STORAGE_KEY, state);
  } catch {
    // Ignore storage restrictions
  }
}

export function hasCompletedLocationGate(): boolean {
  try {
    return window.localStorage.getItem(LOCATION_GATE_DONE_KEY) === '1';
  } catch {
    return false;
  }
}

export function markLocationGateDone(): void {
  try {
    window.localStorage.setItem(LOCATION_GATE_DONE_KEY, '1');
  } catch {
    // Ignore storage restrictions
  }
}

export type CivicDetectedLang = 'en' | 'hi' | 'or' | 'kn' | 'ta' | 'te' | 'mr' | 'bn';

const CIVIC_SUPPORTED_LANGS: readonly CivicDetectedLang[] = [
  'en',
  'hi',
  'or',
  'kn',
  'ta',
  'te',
  'mr',
  'bn',
];

/**
 * Civic-layer coordinate matcher that maps Odisha to Odia ('or') and keeps
 * unsupported regional scripts (gu/ml/pa) gracefully mapped to 'en'.
 */
export function detectCivicLangFromCoords(
  lat: number,
  lng: number
): { state: string; lang: CivicDetectedLang; matched: boolean } {
  const res = matchLocationFromCoords(lat, lng);
  if (res.state === 'Odisha') {
    return { state: 'Odisha', lang: 'or', matched: true };
  }
  const mapped: CivicDetectedLang = (CIVIC_SUPPORTED_LANGS as readonly string[]).includes(res.lang)
    ? (res.lang as CivicDetectedLang)
    : 'en';
  return { state: res.state, lang: mapped, matched: res.matched };
}

/**
 * Reads browser locale preferences to suggest a matching regional language (non-blocking).
 */
export function detectPreferredCivicLangFromLocale(
  locales?: readonly string[]
): CivicDetectedLang | null {
  const list =
    locales ??
    (typeof navigator !== 'undefined'
      ? navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language]
      : []);

  for (const raw of list) {
    if (!raw) continue;
    const prefix = raw.toLowerCase().split(/[-_]/)[0];
    if (prefix !== 'en' && (CIVIC_SUPPORTED_LANGS as readonly string[]).includes(prefix)) {
      return prefix as CivicDetectedLang;
    }
  }
  return null;
}

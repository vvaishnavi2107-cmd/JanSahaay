export interface NameFields {
  aadhaar: string;
  bank: string;
  card: string;
  scheme: string;
}

export type NameFieldKey = keyof NameFields;

export const NAME_FIELD_LABELS: Record<NameFieldKey, string> = {
  aadhaar: 'Aadhaar card',
  bank: 'Bank passbook',
  card: 'Ration / job card',
  scheme: 'Scheme record',
};

export interface NamePairResult {
  a: NameFieldKey;
  b: NameFieldKey;
  score: number; // 0-100
  status: 'match' | 'review' | 'mismatch';
  notes: string[];
}

export interface NameCheckReport {
  hasDigits: boolean;
  digitFields: NameFieldKey[];
  filledCount: number;
  overallScore: number;
  needsReview: boolean;
  threshold: number;
  pairs: NamePairResult[];
  summaryNotes: string[];
  summaryForPayment: string;
}

export const NAME_MATCH_THRESHOLD = 85;

/** Reject digits (ASCII + Devanagari/Odia) strictly in name fields. */
export function containsDigits(value: string): boolean {
  return /[0-9\u0966-\u096F\u0B66-\u0B6F]/.test(value);
}

function cleanName(raw: string): string {
  return raw
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z\s.]/g, ' ')
    .replace(/\./g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Lightweight phonetic normalizer tuned for common Indian transliteration variants
 * (v/w, ph/f, sh/s, ee/i, oo/u, bh/b, dh/d, kh/k, doubled letters, trailing a).
 */
export function phoneticKey(raw: string): string {
  const cleaned = cleanName(raw);
  if (!cleaned) return '';
  return cleaned
    .split(' ')
    .map((word) => {
      let w = word
        .replace(/ph/g, 'f')
        .replace(/bh/g, 'b')
        .replace(/dh/g, 'd')
        .replace(/th/g, 't')
        .replace(/kh/g, 'k')
        .replace(/gh/g, 'g')
        .replace(/chh/g, 'ch')
        .replace(/sh/g, 's')
        .replace(/zh/g, 'z')
        .replace(/w/g, 'v')
        .replace(/ee/g, 'i')
        .replace(/oo/g, 'u')
        .replace(/aa/g, 'a')
        .replace(/ck/g, 'k')
        .replace(/q/g, 'k')
        .replace(/y/g, 'i')
        .replace(/(.)\1+/g, '$1');
      if (w.length > 3 && w.endsWith('a')) w = w.slice(0, -1);
      return w;
    })
    .join(' ');
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

function similarityPct(a: string, b: string): number {
  if (!a && !b) return 100;
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 100;
  return Math.round(((maxLen - levenshtein(a, b)) / maxLen) * 100);
}

function detectNotes(rawA: string, rawB: string, score: number): string[] {
  const notes: string[] = [];
  const aTokens = cleanName(rawA).split(' ').filter(Boolean);
  const bTokens = cleanName(rawB).split(' ').filter(Boolean);
  if (!aTokens.length || !bTokens.length) return notes;

  // Word order reversed / swapped
  const sortedA = [...aTokens].sort().join(' ');
  const sortedB = [...bTokens].sort().join(' ');
  if (aTokens.join(' ') !== bTokens.join(' ') && sortedA === sortedB) {
    notes.push('word order differs');
  }

  // Initials used (single-letter token matching start of word in other)
  const hasSingleA = aTokens.some((t) => t.length === 1);
  const hasSingleB = bTokens.some((t) => t.length === 1);
  if (hasSingleA !== hasSingleB || (hasSingleA && hasSingleB && aTokens.join(' ') !== bTokens.join(' '))) {
    notes.push('initials used');
  }

  // Extra words (e.g., middle name, Devi/Kumar/Sri/Smt)
  if (aTokens.length !== bTokens.length) {
    const smaller = aTokens.length < bTokens.length ? aTokens : bTokens;
    const larger = aTokens.length < bTokens.length ? bTokens : aTokens;
    const overlap = smaller.filter((t) => larger.includes(t));
    if (overlap.length > 0) {
      notes.push('extra words');
    }
  }

  // Spelling / transliteration difference
  const exactCleanA = aTokens.join(' ');
  const exactCleanB = bTokens.join(' ');
  if (exactCleanA !== exactCleanB && !notes.includes('word order differs') && score < 100) {
    notes.push('spelling');
  }

  return notes;
}

export function compareTwoNames(
  aKey: NameFieldKey,
  bKey: NameFieldKey,
  rawA: string,
  rawB: string
): NamePairResult {
  const cleanA = cleanName(rawA);
  const cleanB = cleanName(rawB);
  const phonA = phoneticKey(rawA);
  const phonB = phoneticKey(rawB);

  // Also compare token-sorted form so word-order swap still scores reasonably high
  const sortedA = cleanA.split(' ').filter(Boolean).sort().join(' ');
  const sortedB = cleanB.split(' ').filter(Boolean).sort().join(' ');

  const editScore = similarityPct(cleanA, cleanB);
  const phonScore = similarityPct(phonA, phonB);
  const orderScore = similarityPct(sortedA, sortedB);

  const score = Math.max(
    Math.round(editScore * 0.5 + phonScore * 0.5),
    Math.round(orderScore * 0.85)
  );

  const notes = detectNotes(rawA, rawB, score);
  const status: NamePairResult['status'] =
    score >= NAME_MATCH_THRESHOLD ? 'match' : score >= 65 ? 'review' : 'mismatch';

  return { a: aKey, b: bKey, score, status, notes };
}

export function evaluateNames(fields: NameFields): NameCheckReport {
  const keys: NameFieldKey[] = ['aadhaar', 'bank', 'card', 'scheme'];
  const digitFields = keys.filter((k) => containsDigits(fields[k]));
  const filledKeys = keys.filter((k) => fields[k].trim().length > 0);

  if (digitFields.length > 0) {
    return {
      hasDigits: true,
      digitFields,
      filledCount: filledKeys.length,
      overallScore: 0,
      needsReview: true,
      threshold: NAME_MATCH_THRESHOLD,
      pairs: [],
      summaryNotes: ['Remove numbers from name fields before comparing.'],
      summaryForPayment: '',
    };
  }

  const pairs: NamePairResult[] = [];
  for (let i = 0; i < filledKeys.length; i++) {
    for (let j = i + 1; j < filledKeys.length; j++) {
      pairs.push(compareTwoNames(filledKeys[i], filledKeys[j], fields[filledKeys[i]], fields[filledKeys[j]]));
    }
  }

  if (pairs.length === 0) {
    return {
      hasDigits: false,
      digitFields: [],
      filledCount: filledKeys.length,
      overallScore: 0,
      needsReview: false,
      threshold: NAME_MATCH_THRESHOLD,
      pairs: [],
      summaryNotes: [],
      summaryForPayment: '',
    };
  }

  const overallScore = Math.min(...pairs.map((p) => p.score));
  const needsReview = pairs.some((p) => p.score < NAME_MATCH_THRESHOLD);
  const noteSet = new Set<string>();
  for (const p of pairs) {
    if (p.score < 100) p.notes.forEach((n) => noteSet.add(n));
  }
  const summaryNotes = [...noteSet];

  const flaggedPairs = pairs.filter((p) => p.score < NAME_MATCH_THRESHOLD);
  const summaryForPayment = flaggedPairs.length
    ? `Name check found ${overallScore}% lowest match (${flaggedPairs
        .map((p) => `${NAME_FIELD_LABELS[p.a]} vs ${NAME_FIELD_LABELS[p.b]}`)
        .join(', ')}${summaryNotes.length ? ` — ${summaryNotes.join(', ')}` : ''}).`
    : '';

  return {
    hasDigits: false,
    digitFields: [],
    filledCount: filledKeys.length,
    overallScore,
    needsReview,
    threshold: NAME_MATCH_THRESHOLD,
    pairs,
    summaryNotes,
    summaryForPayment,
  };
}

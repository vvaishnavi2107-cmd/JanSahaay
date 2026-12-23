import type { BenefitCategory, IncomeBand, RationCardType, UserProfile } from '../db';

export interface SchemeEntry {
  id: string;
  name: string;
  nameHi: string;
  authority: string;
  authorityHi: string;
  officialUrl: string;
  officialPortalLabel: string;
  applySteps: string[];
  targetCategories: BenefitCategory[];
  minAge: number;
  maxAge: number;
  genderRule?: 'female' | 'male';
  maxIncomeBand?: IncomeBand;
  rationPref?: RationCardType[];
  requiresGirlChildUnder10?: boolean;
  requiresPregnant?: boolean;
  benefit: string;
  benefitHi: string;
  risks: string[];
  risksHi: string[];
  plan: { when: string; how: string; where: string };
  planHi: { when: string; how: string; where: string };
}

export interface MatchedScheme {
  scheme: SchemeEntry;
  matched: boolean;
  score: number;
  reasons: string[];
}

const INCOME_RANK: Record<IncomeBand, number> = {
  below_1l: 0,
  '1l_to_2_5l': 1,
  '2_5l_to_5l': 2,
  '5l_to_8l': 3,
  above_8l: 4,
};

export function calculateAgeFromDob(dob: string, now: Date = new Date()): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return null;
  const [y, m, d] = dob.split('-').map(Number);
  const birth = new Date(y, m - 1, d);
  if (Number.isNaN(birth.getTime()) || birth > now) return null;
  let age = now.getFullYear() - y;
  const hasBirthdayPassed =
    now.getMonth() > m - 1 || (now.getMonth() === m - 1 && now.getDate() >= d);
  if (!hasBirthdayPassed) age -= 1;
  return age >= 0 && age <= 130 ? age : null;
}

export function matchSchemesToProfile(
  profile: UserProfile | null,
  schemes: SchemeEntry[],
  now: Date = new Date()
): MatchedScheme[] {
  if (!profile) {
    return schemes.map((scheme) => ({
      scheme,
      matched: false,
      score: 0,
      reasons: ['Save your profile to check personalized eligibility.'],
    }));
  }

  const age = calculateAgeFromDob(profile.dob, now);

  return schemes
    .map((scheme) => {
      let score = 0;
      const reasons: string[] = [];
      let blocked = false;

      if (scheme.targetCategories.includes(profile.category)) {
        score += 40;
        reasons.push('Matches your selected profile category');
      } else if (profile.category === 'general' && scheme.targetCategories.includes('general')) {
        score += 25;
      }

      if (age !== null) {
        if (age >= scheme.minAge && age <= scheme.maxAge) {
          score += 25;
          reasons.push(`Age ${age} fits the ${scheme.minAge}–${scheme.maxAge} range`);
        } else {
          blocked = true;
        }
      }

      if (scheme.genderRule) {
        if (profile.gender === scheme.genderRule) {
          score += 20;
          reasons.push('Matches scheme eligibility criteria');
        } else if (profile.gender !== 'prefer_not') {
          blocked = true;
        }
      }

      if (scheme.maxIncomeBand) {
        if (INCOME_RANK[profile.incomeBand] <= INCOME_RANK[scheme.maxIncomeBand]) {
          score += 20;
          reasons.push('Within typical income threshold');
        } else {
          score -= 15;
        }
      }

      if (scheme.rationPref && scheme.rationPref.includes(profile.rationCard)) {
        score += 15;
        reasons.push('Ration card preference matched');
      }

      if (scheme.requiresGirlChildUnder10) {
        if (profile.hasGirlChildUnder10) {
          score += 35;
          reasons.push('Girl child under 10 indicated');
        } else {
          blocked = true;
        }
      }

      if (scheme.requiresPregnant) {
        if (profile.isPregnantOrLactating) {
          score += 35;
          reasons.push('Maternity benefit status indicated');
        } else {
          score -= 20;
        }
      }

      if (scheme.id === 'nsp_post_matric' && profile.isEnrolledStudent) {
        score += 20;
        reasons.push('Active student enrollment indicated');
      }

      if ((scheme.id === 'pmsym' || scheme.id === 'mgnrega') && profile.isUnorganizedWorker) {
        score += 18;
        reasons.push('Unorganized worker status indicated');
      }

      if (scheme.id === 'mgnrega' && profile.hasJobCard) {
        score += 12;
        reasons.push('Job card already available');
      }

      const matched = !blocked && score >= 45;
      return { scheme, matched, score: Math.max(0, Math.min(100, score)), reasons };
    })
    .sort((a, b) => Number(b.matched) - Number(a.matched) || b.score - a.score);
}

const INCOME_LABELS: Record<IncomeBand, string> = {
  below_1l: 'Below Rs 1,00,000 / yr',
  '1l_to_2_5l': 'Rs 1,00,000 – 2,50,000 / yr',
  '2_5l_to_5l': 'Rs 2,50,000 – 5,00,000 / yr',
  '5l_to_8l': 'Rs 5,00,000 – 8,00,000 / yr',
  above_8l: 'Above Rs 8,00,000 / yr',
};

const CAT_LABELS: Record<BenefitCategory, string> = {
  women_children: 'Women & Children',
  student: 'Student',
  pensioner: 'Pensioner',
  labourer: 'Labourer',
  general: 'General',
};

const RATION_LABELS: Record<RationCardType, string> = {
  aay: 'AAY (Antyodaya)',
  phh_bpl: 'PHH / BPL',
  apl: 'APL',
  none: 'No Ration Card',
};

export function formatSafeProfileReport(profile: UserProfile): string {
  const age = calculateAgeFromDob(profile.dob);
  const lines = [
    '=== MyBenefits Safe Profile Summary ===',
    `Name: ${profile.fullName || 'Not provided'}`,
    `Age: ${age !== null ? `${age} years` : 'Not calculated'}`,
    `State / UT: ${profile.state || 'Not provided'}`,
    `Category: ${CAT_LABELS[profile.category]}`,
    `Annual Income Band: ${INCOME_LABELS[profile.incomeBand]}`,
    `Ration Card: ${RATION_LABELS[profile.rationCard]}`,
    `NPCI DBT Seeding Status: ${profile.npciSeededStatus.replace('_', ' ')}`,
    '---------------------------------------',
    'Note: Strictly excludes Aadhaar, PAN, Bank Account, IFSC, OTP, PIN, and CVV.',
  ];
  return lines.join('\n');
}

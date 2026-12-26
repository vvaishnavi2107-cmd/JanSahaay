import { CIVIC_SCHEMES, type CivicScheme, type CivicSchemeId } from '../data/civicSchemes';

export type TriBool = 'yes' | 'no' | 'unsure';

export type IncomeBand = 'under_1l' | '1l_to_2_5l' | '2_5l_to_5l' | '5l_to_8l' | 'above_8l' | '';
export type ProfileCategory =
  | 'women_children'
  | 'student'
  | 'pensioner'
  | 'labourer'
  | 'general'
  | '';
export type RationCardType = 'aay' | 'phh_bpl' | 'apl' | 'none' | '';
export type NpciSeededStatus = 'yes' | 'no' | 'unsure';
export type BankAccountAge = 'under_1y' | '1_to_3y' | 'over_3y' | '';

export interface AboutYouProfile {
  // Preserved Profile Builder fields from original JanSahaay UserProfile
  fullName: string;
  dob: string; // YYYY-MM-DD (optional; computes age automatically when present)
  category: ProfileCategory;
  incomeBand: IncomeBand;
  rationCard: RationCardType;
  maritalStatus: 'single' | 'married' | 'widowed' | 'separated' | '';
  hasGirlChildUnder10: TriBool;
  isPregnantOrLactating: TriBool;
  isEnrolledStudent: TriBool;
  isUnorganizedWorker: TriBool;
  hasEshramCard: TriBool;
  hasJobCard: TriBool;
  npciSeededStatus: NpciSeededStatus;
  bankAccountAge: BankAccountAge;

  // Civic eligibility fields
  age: number | null;
  gender: 'female' | 'male' | 'other' | '';
  area: 'rural' | 'urban' | '';
  isBpl: TriBool;
  isWidow: TriBool;
  disability80Plus: TriBool;
  ownsFarmLand: TriBool;
  paysIncomeTax: TriBool;
  highPensionOrGovtPost: TriBool;
  wantsManualWork: TriBool;
  hasRationCard: TriBool;
  state: string;
}

export const EMPTY_ABOUT_YOU: AboutYouProfile = {
  fullName: '',
  dob: '',
  category: '',
  incomeBand: '',
  rationCard: '',
  maritalStatus: '',
  hasGirlChildUnder10: 'unsure',
  isPregnantOrLactating: 'unsure',
  isEnrolledStudent: 'unsure',
  isUnorganizedWorker: 'unsure',
  hasEshramCard: 'unsure',
  hasJobCard: 'unsure',
  npciSeededStatus: 'unsure',
  bankAccountAge: '',
  age: null,
  gender: '',
  area: '',
  isBpl: 'unsure',
  isWidow: 'unsure',
  disability80Plus: 'unsure',
  ownsFarmLand: 'unsure',
  paysIncomeTax: 'unsure',
  highPensionOrGovtPost: 'unsure',
  wantsManualWork: 'unsure',
  hasRationCard: 'unsure',
  state: 'Odisha',
};

export function computeEffectiveAge(profile: AboutYouProfile): number | null {
  if (typeof profile.age === 'number' && !Number.isNaN(profile.age) && profile.age >= 0) {
    return profile.age;
  }
  if (profile.dob && /^\d{4}-\d{2}-\d{2}$/.test(profile.dob)) {
    const birth = new Date(`${profile.dob}T00:00:00`);
    if (!Number.isNaN(birth.getTime())) {
      const today = new Date();
      let yrs = today.getFullYear() - birth.getFullYear();
      const m = today.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) yrs -= 1;
      if (yrs >= 0 && yrs <= 120) return yrs;
    }
  }
  return null;
}

export function effectiveIsBpl(profile: AboutYouProfile): TriBool {
  if (profile.isBpl === 'yes' || profile.rationCard === 'aay' || profile.rationCard === 'phh_bpl') {
    return 'yes';
  }
  if (profile.isBpl === 'no' || profile.rationCard === 'apl') {
    return 'no';
  }
  return 'unsure';
}

export function effectiveIsWidow(profile: AboutYouProfile): TriBool {
  if (profile.isWidow === 'yes' || profile.maritalStatus === 'widowed') return 'yes';
  if (profile.isWidow === 'no' || profile.maritalStatus === 'single' || profile.maritalStatus === 'married') {
    return 'no';
  }
  return 'unsure';
}

export function effectiveHasRationCard(profile: AboutYouProfile): TriBool {
  if (
    profile.hasRationCard === 'yes' ||
    profile.rationCard === 'aay' ||
    profile.rationCard === 'phh_bpl' ||
    profile.rationCard === 'apl'
  ) {
    return 'yes';
  }
  if (profile.hasRationCard === 'no' || profile.rationCard === 'none') return 'no';
  return 'unsure';
}

export type EligibilityStatus = 'qualify' | 'need_info' | 'not_qualify';

export interface EligibilityResult {
  scheme: CivicScheme;
  status: EligibilityStatus;
  label: string;
  reasons: string[];
  missing: string[];
}

function finalize(
  scheme: CivicScheme,
  failed: string[],
  missing: string[],
  passed: string[]
): EligibilityResult {
  if (failed.length > 0) {
    return {
      scheme,
      status: 'not_qualify',
      label: 'You may not qualify',
      reasons: failed,
      missing: [],
    };
  }
  if (missing.length > 0) {
    return {
      scheme,
      status: 'need_info',
      label: 'Need more answers',
      reasons: passed,
      missing,
    };
  }
  return {
    scheme,
    status: 'qualify',
    label: 'You seem to qualify',
    reasons: passed,
    missing: [],
  };
}

export function evaluateScheme(
  scheme: CivicScheme,
  profile: AboutYouProfile
): EligibilityResult {
  const failed: string[] = [];
  const missing: string[] = [];
  const passed: string[] = [];

  const age = computeEffectiveAge(profile);
  const bpl = effectiveIsBpl(profile);
  const widow = effectiveIsWidow(profile);
  const ration = effectiveHasRationCard(profile);

  switch (scheme.id as CivicSchemeId) {
    case 'ignoaps': {
      if (age === null) missing.push('Your age (60+ needed)');
      else if (age < 60) failed.push(`Age is ${age}; IGNOAPS requires age 60 or above.`);
      else passed.push(`Age ${age} meets the 60+ requirement (${age >= 80 ? '₹500' : '₹200'} central rate).`);

      if (bpl === 'yes') passed.push('BPL / priority household confirmed.');
      else if (bpl === 'no') failed.push('IGNOAPS requires BPL household status.');
      else missing.push('Whether your household is listed as BPL');

      return finalize(scheme, failed, missing, passed);
    }

    case 'ignwps': {
      if (profile.gender === 'male') failed.push('IGNWPS is for widows (women aged 40–79).');
      else if (!profile.gender) missing.push('Your gender');

      if (widow === 'yes') passed.push('Widow status confirmed.');
      else if (widow === 'no') failed.push('IGNWPS applies only to widows.');
      else missing.push('Whether you are a widow');

      if (age === null) missing.push('Your age (40–79 needed)');
      else if (age < 40) failed.push(`Age is ${age}; IGNWPS requires age 40–79.`);
      else if (age >= 80) failed.push('At age 80+, applicants transition to Old Age Pension (₹500/month central rate).');
      else passed.push(`Age ${age} is within 40–79.`);

      if (bpl === 'yes') passed.push('BPL household confirmed.');
      else if (bpl === 'no') failed.push('IGNWPS requires BPL household status.');
      else missing.push('Whether your household is listed as BPL');

      return finalize(scheme, failed, missing, passed);
    }

    case 'igndps': {
      if (age === null) missing.push('Your age (18–79 needed)');
      else if (age < 18) failed.push(`Age is ${age}; IGNDPS requires age 18 or above.`);
      else if (age >= 80) failed.push('At age 80+, applicants generally receive the enhanced ₹500/month old-age pension.');
      else passed.push(`Age ${age} is within 18–79.`);

      if (profile.disability80Plus === 'yes') passed.push('Certified severe/multiple disability (80%+) noted.');
      else if (profile.disability80Plus === 'no') {
        failed.push('Central IGNDPS requires certified disability of 80% or higher (check your state scheme if 40–79%).');
      } else missing.push('Whether you hold an 80%+ disability certificate');

      if (bpl === 'yes') passed.push('BPL household confirmed.');
      else if (bpl === 'no') failed.push('IGNDPS requires BPL household status.');
      else missing.push('Whether your household is listed as BPL');

      return finalize(scheme, failed, missing, passed);
    }

    case 'pmkisan': {
      if (profile.ownsFarmLand === 'yes') passed.push('Cultivable landholding family confirmed.');
      else if (profile.ownsFarmLand === 'no') failed.push('PM-KISAN requires cultivable land ownership in family records.');
      else missing.push('Whether your family owns cultivable farmland');

      if (profile.paysIncomeTax === 'yes') failed.push('Income-tax paying families are excluded from PM-KISAN.');
      else if (profile.paysIncomeTax === 'no') passed.push('No income-tax exclusion indicated.');
      else missing.push('Whether any family member pays income tax');

      if (profile.highPensionOrGovtPost === 'yes') {
        failed.push('Serving/retired government post holders or ₹10,000+ pensioners (non-Group D) are excluded.');
      } else if (profile.highPensionOrGovtPost === 'no') {
        passed.push('No government-post or high-pension exclusion indicated.');
      } else missing.push('Government job / ₹10,000+ pension exclusion check');

      return finalize(scheme, failed, missing, passed);
    }

    case 'vbgramg': {
      if (profile.area === 'rural') passed.push('Rural household location matches the scheme area.');
      else if (profile.area === 'urban') failed.push('VB-G RAM G covers notified rural Gram Panchayat households.');
      else missing.push('Whether you live in a rural or urban area');

      if (age === null) missing.push('Your age (18+ adult needed)');
      else if (age < 18) failed.push('Only adult household members (18+) can demand wage work.');
      else passed.push(`Age ${age} qualifies as an adult member.`);

      if (profile.wantsManualWork === 'yes') passed.push('Willing to take unskilled manual work when demanded.');
      else if (profile.wantsManualWork === 'no') failed.push('Scheme is for households seeking unskilled manual wage work.');
      else missing.push('Whether household members want manual wage work');

      return finalize(scheme, failed, missing, passed);
    }

    case 'mgnrega': {
      if (profile.area === 'rural') passed.push('Rural household matches MGNREGA coverage.');
      else if (profile.area === 'urban') failed.push('MGNREGA covers rural Gram Panchayat households.');
      else missing.push('Whether you live in a rural or urban area');

      if (age === null) missing.push('Your age (18–75 adult needed)');
      else if (age < 18) failed.push('Only adults (18+) can hold MGNREGA work demand.');
      else passed.push(`Age ${age} qualifies as an adult household member.`);

      if (profile.hasJobCard === 'yes' || profile.wantsManualWork === 'yes') {
        passed.push('Job Card or interest in manual wage work noted.');
      } else if (profile.wantsManualWork === 'no' && profile.hasJobCard === 'no') {
        failed.push('MGNREGA requires requesting a household Job Card and wage work.');
      } else {
        missing.push('Whether you have a Job Card or want rural wage work');
      }

      return finalize(scheme, failed, missing, passed);
    }

    case 'nfsa': {
      if (bpl === 'yes' || ration === 'yes') {
        passed.push('Priority / ration household indicator matches NFSA coverage.');
      } else if (bpl === 'no' && ration === 'no') {
        failed.push('NFSA covers AAY and Priority Households identified by your state.');
      } else {
        missing.push('Whether you hold a ration card or qualify as a priority/BPL household');
      }

      if (profile.paysIncomeTax === 'yes') {
        failed.push('Many states exclude income-tax paying households from Priority Ration Cards.');
      }

      return finalize(scheme, failed, missing, passed);
    }

    case 'pmmvy': {
      if (profile.gender === 'male') failed.push('PMMVY is for pregnant women and lactating mothers.');
      else if (!profile.gender) missing.push('Your gender');
      else passed.push('Female applicant.');

      if (age !== null && age < 18) failed.push('PMMVY generally applies to adult women (18+).');
      else if (age !== null && age > 55) failed.push('PMMVY targets women of childbearing age.');

      if (profile.isPregnantOrLactating === 'yes') passed.push('Pregnant or lactating status noted.');
      else if (profile.isPregnantOrLactating === 'no') {
        failed.push('PMMVY applies during pregnancy or early lactation.');
      } else missing.push('Whether you are currently pregnant or lactating');

      if (profile.incomeBand === 'above_8l') {
        failed.push('Higher-income households (₹8 lakh+) generally do not qualify.');
      }

      return finalize(scheme, failed, missing, passed);
    }

    case 'ssy': {
      if (profile.hasGirlChildUnder10 === 'yes') {
        passed.push('Girl child under 10 years old qualifies to open an SSY account.');
      } else if (profile.hasGirlChildUnder10 === 'no') {
        failed.push('SSY accounts can only be opened for a girl child under 10 years old.');
      } else {
        missing.push('Whether you have a girl child under 10 years old');
      }

      return finalize(scheme, failed, missing, passed);
    }

    case 'nsp_post_matric': {
      if (profile.isEnrolledStudent === 'yes' || profile.category === 'student') {
        passed.push('Currently enrolled student.');
      } else if (profile.isEnrolledStudent === 'no') {
        failed.push('NSP Post-Matric Scholarship requires active student enrollment.');
      } else {
        missing.push('Whether you are currently enrolled as a student');
      }

      if (age !== null && age < 14) failed.push('Post-Matric scholarships generally start after Class 10 (age 14+).');
      else if (age !== null && age > 35) failed.push('Most NSP Post-Matric schemes target students aged 14–35.');

      if (profile.incomeBand === '5l_to_8l' || profile.incomeBand === 'above_8l') {
        failed.push('Family income appears above standard NSP Post-Matric ceilings.');
      } else if (profile.incomeBand) {
        passed.push('Income band appears within typical scholarship limits.');
      } else {
        missing.push('Your household income band');
      }

      return finalize(scheme, failed, missing, passed);
    }

    case 'pmsym': {
      if (age === null) missing.push('Your age (18–40 needed to join)');
      else if (age < 18 || age > 40) failed.push(`Age is ${age}; PM-SYM enrollment requires age 18–40.`);
      else passed.push(`Age ${age} is within the 18–40 enrollment band.`);

      if (profile.isUnorganizedWorker === 'yes' || profile.hasEshramCard === 'yes') {
        passed.push('Unorganized worker / e-Shram status matches PM-SYM.');
      } else if (profile.isUnorganizedWorker === 'no') {
        failed.push('PM-SYM is meant for unorganized-sector workers earning under ₹15,000/month.');
      } else {
        missing.push('Whether you work in the unorganized sector');
      }

      if (profile.paysIncomeTax === 'yes') {
        failed.push('Income-tax payers are excluded from PM-SYM.');
      } else if (profile.incomeBand === '2_5l_to_5l' || profile.incomeBand === '5l_to_8l' || profile.incomeBand === 'above_8l') {
        failed.push('Monthly income above ₹15,000 (₹1.8 lakh/year) exceeds PM-SYM limit.');
      }

      return finalize(scheme, failed, missing, passed);
    }

    case 'pmuy': {
      if (profile.gender === 'male') failed.push('PM Ujjwala Yojana is for adult women applicants.');
      else if (!profile.gender) missing.push('Your gender');
      else passed.push('Adult woman applicant.');

      if (age !== null && age < 18) failed.push('PMUY requires the woman applicant to be 18 or older.');
      else if (age === null) missing.push('Your age (18+ needed)');

      if (bpl === 'yes' || ration === 'yes') passed.push('Eligible BPL / ration household indicator.');
      else if (bpl === 'no' && ration === 'no') failed.push('PMUY targets BPL / AAY / priority households.');
      else missing.push('Whether your household is BPL or holds a ration card');

      return finalize(scheme, failed, missing, passed);
    }

    case 'pmjay': {
      if (bpl === 'yes' || ration === 'yes' || (profile.incomeBand && profile.incomeBand !== '5l_to_8l' && profile.incomeBand !== 'above_8l')) {
        passed.push('Household income/ration indicator matches typical PM-JAY screening.');
      } else if (profile.incomeBand === 'above_8l' && bpl === 'no') {
        failed.push('Higher-income households are typically outside standard SECC eligibility (verify senior 70+ rules where notified).');
      } else {
        missing.push('Ration card, BPL status, or household income band');
      }

      return finalize(scheme, failed, missing, passed);
    }

    case 'nfbs': {
      if (age !== null && age < 18) failed.push('Surviving applicant for NFBS should be an adult (18+).');
      if (bpl === 'yes' || ration === 'yes') {
        passed.push('BPL / priority household matches NFBS eligibility (applies only after death of primary breadwinner aged 18–59).');
      } else if (bpl === 'no') {
        failed.push('NFBS requires BPL household status.');
      } else {
        missing.push('Whether your household is listed as BPL');
      }
      return finalize(scheme, failed, missing, passed);
    }

    case 'pm_vishwakarma': {
      if (age === null) missing.push('Your age (18+ needed)');
      else if (age < 18) failed.push('PM Vishwakarma requires age 18 or older.');
      else passed.push(`Age ${age} meets the 18+ requirement.`);

      if (profile.highPensionOrGovtPost === 'yes') {
        failed.push('Government employees and immediate family members are excluded from PM Vishwakarma.');
      } else if (profile.isUnorganizedWorker === 'yes' || profile.category === 'labourer' || profile.hasEshramCard === 'yes') {
        passed.push('Artisan / unorganized worker profile noted — confirm your craft is among the 18 listed trades.');
      } else if (profile.isUnorganizedWorker === 'no') {
        failed.push('PM Vishwakarma covers 18 traditional artisan / craft trades.');
      } else {
        missing.push('Whether you work in one of the 18 traditional artisan/craft trades');
      }

      return finalize(scheme, failed, missing, passed);
    }
  }
}

export function evaluateAllSchemes(profile: AboutYouProfile): EligibilityResult[] {
  const results = CIVIC_SCHEMES.map((s) => evaluateScheme(s, profile));
  const rank: Record<EligibilityStatus, number> = {
    qualify: 0,
    need_info: 1,
    not_qualify: 2,
  };
  return results.sort((a, b) => rank[a.status] - rank[b.status]);
}

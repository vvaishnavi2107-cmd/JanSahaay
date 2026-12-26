import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type {
  AboutYouProfile,
  BankAccountAge,
  IncomeBand,
  NpciSeededStatus,
  ProfileCategory,
  RationCardType,
  TriBool,
} from '../engine/civicEligibility';

import { getCivicTabCopy } from '../data/civicTabCopy';
import type { CivicLang } from '../data/civicSchemes';

interface ProfileBuilderCardProps {
  lang?: CivicLang;
  profile: AboutYouProfile;
  onUpdateProfile: (next: AboutYouProfile) => void;
  title?: string;
  subtitle?: string;
  defaultOpen?: boolean;
}

const INDIAN_STATES = [
  'Odisha',
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi (NCT)',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

function TriSelect({
  id,
  label,
  value,
  onChange,
  yesLabel,
  noLabel,
  unsureLabel,
}: {
  id: string;
  label: string;
  value: TriBool;
  onChange: (val: TriBool) => void;
  yesLabel: string;
  noLabel: string;
  unsureLabel: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="cv-label">
        {label}
      </label>
      <select
        id={id}
        className="cv-select"
        value={value}
        onChange={(e) => onChange(e.target.value as TriBool)}
      >
        <option value="unsure">{unsureLabel}</option>
        <option value="yes">{yesLabel}</option>
        <option value="no">{noLabel}</option>
      </select>
    </div>
  );
}

/**
 * Complete Profile Builder preserving every original JanSahaay UserProfile field
 * plus civic eligibility answers for all 15 schemes. Saved offline (no sensitive IDs).
 */
export function ProfileBuilderCard({
  lang = 'en',
  profile,
  onUpdateProfile,
  title,
  subtitle,
  defaultOpen = true,
}: ProfileBuilderCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const p = getCivicTabCopy(lang).profile;
  const resolvedTitle = title ?? getCivicTabCopy(lang).schemes.profileTitle;
  const resolvedSubtitle = subtitle ?? getCivicTabCopy(lang).schemes.profileSubtitle;
  const patch = (partial: Partial<AboutYouProfile>) => {
    onUpdateProfile({ ...profile, ...partial });
  };

  return (
    <section className="cv-card" aria-label={resolvedTitle} data-testid="profile-builder-card">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          background: 'none',
          border: 'none',
          padding: 0,
          textAlign: 'left',
          color: 'inherit',
          cursor: 'pointer',
        }}
        aria-expanded={open}
      >
        <div>
          <h2 className="cv-card-title">{resolvedTitle}</h2>
          <p className="cv-card-sub" style={{ marginTop: 4 }}>{resolvedSubtitle}</p>
        </div>
        {open ? <ChevronUp size={18} aria-hidden="true" /> : <ChevronDown size={18} aria-hidden="true" />}
      </button>

      {open && (
        <div className="cv-stack" style={{ marginTop: 18, gap: 18 }}>
          {/* Step 1: Personal & Location */}
          <div>
            <h3 className="cv-meta" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
              {p.step1}
            </h3>
            <div className="cv-grid-3">
              <div>
                <label htmlFor="pb-name" className="cv-label">{p.fullName}</label>
                <input
                  id="pb-name"
                  type="text"
                  className="cv-input"
                  placeholder={p.namePlaceholder}
                  value={profile.fullName}
                  onChange={(e) => patch({ fullName: e.target.value.replace(/\d/g, '') })}
                />
              </div>
              <div>
                <label htmlFor="pb-dob" className="cv-label">{p.dob}</label>
                <input
                  id="pb-dob"
                  type="date"
                  className="cv-input tabular"
                  value={profile.dob}
                  onChange={(e) => patch({ dob: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="pb-age" className="cv-label">{p.age}</label>
                <input
                  id="pb-age"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={120}
                  className="cv-input tabular"
                  placeholder="e.g. 64"
                  value={profile.age ?? ''}
                  onChange={(e) => {
                    const v = e.target.value.trim();
                    patch({ age: v ? Math.max(0, Math.min(120, Number(v))) : null });
                  }}
                />
              </div>
              <div>
                <label htmlFor="pb-gender" className="cv-label">{p.gender}</label>
                <select
                  id="pb-gender"
                  className="cv-select"
                  value={profile.gender}
                  onChange={(e) => patch({ gender: e.target.value as AboutYouProfile['gender'] })}
                >
                  <option value="">{p.choose}</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="pb-marital" className="cv-label">{p.maritalStatus}</label>
                <select
                  id="pb-marital"
                  className="cv-select"
                  value={profile.maritalStatus}
                  onChange={(e) => {
                    const v = e.target.value as AboutYouProfile['maritalStatus'];
                    patch({
                      maritalStatus: v,
                      ...(v === 'widowed' ? { isWidow: 'yes' } : {}),
                    });
                  }}
                >
                  <option value="">{p.choose}</option>
                  <option value="single">Single</option>
                  <option value="married">Married</option>
                  <option value="widowed">Widowed</option>
                  <option value="separated">Separated</option>
                </select>
              </div>
              <div>
                <label htmlFor="pb-area" className="cv-label">{p.area}</label>
                <select
                  id="pb-area"
                  className="cv-select"
                  value={profile.area}
                  onChange={(e) => patch({ area: e.target.value as AboutYouProfile['area'] })}
                >
                  <option value="">{p.choose}</option>
                  <option value="rural">{p.rural}</option>
                  <option value="urban">{p.urban}</option>
                </select>
              </div>
              <div>
                <label htmlFor="pb-state" className="cv-label">{p.state}</label>
                <select
                  id="pb-state"
                  className="cv-select"
                  value={profile.state}
                  onChange={(e) => patch({ state: e.target.value })}
                >
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="pb-cat" className="cv-label">{p.category}</label>
                <select
                  id="pb-cat"
                  className="cv-select"
                  value={profile.category}
                  onChange={(e) => patch({ category: e.target.value as ProfileCategory })}
                >
                  <option value="">{p.choose}</option>
                  <option value="women_children">Women & Children</option>
                  <option value="student">Student</option>
                  <option value="pensioner">Senior / Pensioner</option>
                  <option value="labourer">Worker / Labourer</option>
                  <option value="general">General household</option>
                </select>
              </div>
              <div>
                <label htmlFor="pb-income" className="cv-label">{p.income}</label>
                <select
                  id="pb-income"
                  className="cv-select"
                  value={profile.incomeBand}
                  onChange={(e) => patch({ incomeBand: e.target.value as IncomeBand })}
                >
                  <option value="">Choose</option>
                  <option value="under_1l">Under ₹1 lakh</option>
                  <option value="1l_to_2_5l">₹1 lakh – ₹2.5 lakh</option>
                  <option value="2_5l_to_5l">₹2.5 lakh – ₹5 lakh</option>
                  <option value="5l_to_8l">₹5 lakh – ₹8 lakh</option>
                  <option value="above_8l">Above ₹8 lakh</option>
                </select>
              </div>
            </div>
          </div>

          {/* Step 2: Cards, Work & Eligibility */}
          <div>
            <h3 className="cv-meta" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
              {p.step2}
            </h3>
            <div className="cv-grid-3">
              <div>
                <label htmlFor="pb-ration" className="cv-label">{p.rationCard}</label>
                <select
                  id="pb-ration"
                  className="cv-select"
                  value={profile.rationCard}
                  onChange={(e) => {
                    const rc = e.target.value as RationCardType;
                    patch({
                      rationCard: rc,
                      hasRationCard: rc === 'none' ? 'no' : rc ? 'yes' : profile.hasRationCard,
                      ...(rc === 'aay' || rc === 'phh_bpl' ? { isBpl: 'yes' } : {}),
                    });
                  }}
                >
                  <option value="">{p.choose}</option>
                  <option value="aay">AAY (Antyodaya)</option>
                  <option value="phh_bpl">PHH / BPL</option>
                  <option value="apl">APL</option>
                  <option value="none">{p.no}</option>
                </select>
              </div>
              <TriSelect id="pb-bpl" label={p.bpl} value={profile.isBpl} yesLabel={p.yes} noLabel={p.no} unsureLabel={p.unsure} onChange={(isBpl) => patch({ isBpl })} />
              <TriSelect id="pb-widow" label={p.widow} value={profile.isWidow} yesLabel={p.yes} noLabel={p.no} unsureLabel={p.unsure} onChange={(isWidow) => patch({ isWidow })} />
              <TriSelect id="pb-dis" label={p.disability} value={profile.disability80Plus} yesLabel={p.yes} noLabel={p.no} unsureLabel={p.unsure} onChange={(disability80Plus) => patch({ disability80Plus })} />
              <TriSelect id="pb-farm" label={p.farm} value={profile.ownsFarmLand} yesLabel={p.yes} noLabel={p.no} unsureLabel={p.unsure} onChange={(ownsFarmLand) => patch({ ownsFarmLand })} />
              <TriSelect id="pb-tax" label={p.tax} value={profile.paysIncomeTax} yesLabel={p.yes} noLabel={p.no} unsureLabel={p.unsure} onChange={(paysIncomeTax) => patch({ paysIncomeTax })} />
              <TriSelect id="pb-govt" label={p.govt} value={profile.highPensionOrGovtPost} yesLabel={p.yes} noLabel={p.no} unsureLabel={p.unsure} onChange={(highPensionOrGovtPost) => patch({ highPensionOrGovtPost })} />
              <TriSelect id="pb-work" label={p.work} value={profile.wantsManualWork} yesLabel={p.yes} noLabel={p.no} unsureLabel={p.unsure} onChange={(wantsManualWork) => patch({ wantsManualWork })} />
              <TriSelect id="pb-girl" label={p.girlChild} value={profile.hasGirlChildUnder10} yesLabel={p.yes} noLabel={p.no} unsureLabel={p.unsure} onChange={(hasGirlChildUnder10) => patch({ hasGirlChildUnder10 })} />
              <TriSelect id="pb-preg" label={p.pregnant} value={profile.isPregnantOrLactating} yesLabel={p.yes} noLabel={p.no} unsureLabel={p.unsure} onChange={(isPregnantOrLactating) => patch({ isPregnantOrLactating })} />
              <TriSelect id="pb-student" label={p.student} value={profile.isEnrolledStudent} yesLabel={p.yes} noLabel={p.no} unsureLabel={p.unsure} onChange={(isEnrolledStudent) => patch({ isEnrolledStudent })} />
              <TriSelect id="pb-unorg" label={p.unorganized} value={profile.isUnorganizedWorker} yesLabel={p.yes} noLabel={p.no} unsureLabel={p.unsure} onChange={(isUnorganizedWorker) => patch({ isUnorganizedWorker })} />
              <TriSelect id="pb-eshram" label={p.eshram} value={profile.hasEshramCard} yesLabel={p.yes} noLabel={p.no} unsureLabel={p.unsure} onChange={(hasEshramCard) => patch({ hasEshramCard })} />
              <TriSelect id="pb-jobcard" label={p.jobCard} value={profile.hasJobCard} yesLabel={p.yes} noLabel={p.no} unsureLabel={p.unsure} onChange={(hasJobCard) => patch({ hasJobCard })} />
            </div>
          </div>

          {/* Step 3: DBT Bank Readiness */}
          <div>
            <h3 className="cv-meta" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
              {p.step3}
            </h3>
            <div className="cv-grid-2">
              <div>
                <label htmlFor="pb-npci" className="cv-label">{p.npci}</label>
                <select
                  id="pb-npci"
                  className="cv-select"
                  value={profile.npciSeededStatus}
                  onChange={(e) => patch({ npciSeededStatus: e.target.value as NpciSeededStatus })}
                >
                  <option value="unsure">{p.unsure}</option>
                  <option value="yes">{p.yes}</option>
                  <option value="no">{p.no}</option>
                </select>
              </div>
              <div>
                <label htmlFor="pb-agebank" className="cv-label">{p.bankAge}</label>
                <select
                  id="pb-agebank"
                  className="cv-select"
                  value={profile.bankAccountAge}
                  onChange={(e) => patch({ bankAccountAge: e.target.value as BankAccountAge })}
                >
                  <option value="">{p.choose}</option>
                  <option value="under_1y">&lt; 1 year</option>
                  <option value="1_to_3y">1 – 3 years</option>
                  <option value="over_3y">3+ years</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

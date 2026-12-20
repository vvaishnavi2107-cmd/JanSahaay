import { useEffect, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, ShieldAlert, Volume2, Square } from 'lucide-react';
import type {
  BenefitCategory,
  IncomeBand,
  RationCardType,
  UserProfile,
} from '../db';
import type { LangCode } from '../data/langMeta';
import { INDIAN_STATES_UTS, type MyBenefitsCopy } from '../data/myBenefitsI18n';
import { calculateAgeFromDob, formatSafeProfileReport } from '../engine/schemeMatcher';
import { speakText, stopSpeaking } from '../engine/speechHelper';
import { CoinLoader } from './CoinLoader';
import { GlassCard } from './GlassCard';

interface ProfileTabProps {
  copy: MyBenefitsCopy;
  lang: LangCode;
  profile: UserProfile | null;
  onSaveProfile: (data: Omit<UserProfile, 'id' | 'updatedAt'>) => Promise<void>;
}

const DEFAULT_FORM: Omit<UserProfile, 'id' | 'updatedAt'> = {
  fullName: '',
  dob: '',
  state: 'Karnataka',
  category: 'women_children',
  incomeBand: '1l_to_2_5l',
  rationCard: 'phh_bpl',
  gender: 'female',
  maritalStatus: 'single',
  hasGirlChildUnder10: false,
  isPregnantOrLactating: false,
  isEnrolledStudent: false,
  isUnorganizedWorker: false,
  hasEshramCard: false,
  hasJobCard: false,
  npciSeededStatus: 'unsure',
  bankAccountAge: '6m_to_2y',
};

export function ProfileTab({ copy, lang, profile, onSaveProfile }: ProfileTabProps) {
  const [form, setForm] = useState<Omit<UserProfile, 'id' | 'updatedAt'>>(() =>
    profile
      ? {
          fullName: profile.fullName,
          dob: profile.dob,
          state: profile.state,
          category: profile.category,
          incomeBand: profile.incomeBand,
          rationCard: profile.rationCard,
          gender: profile.gender,
          maritalStatus: profile.maritalStatus,
          hasGirlChildUnder10: profile.hasGirlChildUnder10,
          isPregnantOrLactating: profile.isPregnantOrLactating,
          isEnrolledStudent: profile.isEnrolledStudent,
          isUnorganizedWorker: profile.isUnorganizedWorker,
          hasEshramCard: profile.hasEshramCard,
          hasJobCard: profile.hasJobCard,
          npciSeededStatus: profile.npciSeededStatus,
          bankAccountAge: profile.bankAccountAge,
        }
      : DEFAULT_FORM
  );
  const [showDetails, setShowDetails] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [sensitiveNote, setSensitiveNote] = useState<string | null>(null);

  useEffect(() => {
    if (!profile) return;
    setForm({
      fullName: profile.fullName,
      dob: profile.dob,
      state: profile.state,
      category: profile.category,
      incomeBand: profile.incomeBand,
      rationCard: profile.rationCard,
      gender: profile.gender,
      maritalStatus: profile.maritalStatus,
      hasGirlChildUnder10: profile.hasGirlChildUnder10,
      isPregnantOrLactating: profile.isPregnantOrLactating,
      isEnrolledStudent: profile.isEnrolledStudent,
      isUnorganizedWorker: profile.isUnorganizedWorker,
      hasEshramCard: profile.hasEshramCard,
      hasJobCard: profile.hasJobCard,
      npciSeededStatus: profile.npciSeededStatus,
      bankAccountAge: profile.bankAccountAge,
    });
  }, [profile]);

  const age = calculateAgeFromDob(form.dob);

  const handleNameChange = (value: string) => {
    // Reject accidental numeric ID strings (Aadhaar/account) or PAN/IFSC codes in name field
    if (/\d{6,}/.test(value) || /\b[A-Za-z]{5}\d{4}[A-Za-z]\b/.test(value) || /\b[A-Za-z]{4}0[A-Za-z0-9]{6}\b/.test(value)) {
      setSensitiveNote(copy.profile.safetyWarn);
      return;
    }
    setSensitiveNote(null);
    setForm((prev) => ({ ...prev, fullName: value }));
  };

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    setSavedMsg(false);
    try {
      await onSaveProfile(form);
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      window.setTimeout(() => {
        setSaving(false);
        setSavedMsg(true);
      }, reduced ? 0 : 380);
    } catch {
      setSaving(false);
    }
  };

  const handleCopyReport = async () => {
    const draft: UserProfile = {
      ...form,
      id: 'current',
      updatedAt: new Date().toISOString(),
    };
    const report = formatSafeProfileReport(draft);
    try {
      await navigator.clipboard.writeText(report);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2600);
    } catch {
      // Fallback copy
      const area = document.createElement('textarea');
      area.value = report;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        setCopiedMsg(true);
        window.setTimeout(() => setCopiedMsg(false), 2600);
      } catch {
        // Ignore if clipboard blocked
      }
      document.body.removeChild(area);
    }
  };

  const handleListen = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    const text =
      lang === 'hi'
        ? `${copy.profile.title}. ${copy.profile.safetyWarn}. आयु: ${age !== null ? age : 'अज्ञात'} वर्ष। राज्य: ${form.state}।`
        : `${copy.profile.title}. ${copy.profile.safetyWarn}. Calculated age: ${age !== null ? age : 'not entered'} years. State: ${form.state}.`;
    speakText(text, lang, () => setSpeaking(true), () => setSpeaking(false));
  };

  return (
    <div className="mb-card-stack">
      <GlassCard>
        <div className="mb-section-head">
          <div>
            <h2>{copy.profile.title}</h2>
            <p className="mb-sub">{copy.profile.subtitle}</p>
          </div>
          <button
            type="button"
            className="mb-btn mb-btn-ghost"
            onClick={handleListen}
            aria-label={speaking ? copy.stop : copy.listen}
          >
            {speaking ? <Square size={13} aria-hidden="true" /> : <Volume2 size={14} aria-hidden="true" />}
            <span>{speaking ? copy.stop : copy.listen}</span>
          </button>
        </div>

        <div className="mb-warn-strip" style={{ marginTop: 14 }} role="note">
          <ShieldAlert size={16} style={{ color: 'var(--warn)', flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <span>{copy.profile.safetyWarn}</span>
        </div>

        {sensitiveNote && (
          <div className="mb-bad-strip" style={{ marginTop: 10 }} role="alert">
            <span>{sensitiveNote}</span>
          </div>
        )}

        <div className="mb-form-grid" style={{ marginTop: 18 }}>
          <div className="mb-field-full">
            <label htmlFor="profile-name" className="mb-label">
              {copy.profile.nameLabel}
            </label>
            <input
              id="profile-name"
              type="text"
              className="mb-input"
              maxLength={80}
              autoComplete="off"
              placeholder={lang === 'hi' ? 'जैसे: सुनीता देवी' : 'e.g. Sunita Devi'}
              value={form.fullName}
              onChange={(e) => handleNameChange(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="profile-dob" className="mb-label">
              {copy.profile.dobLabel}
            </label>
            <input
              id="profile-dob"
              type="date"
              className="mb-input"
              max={new Date().toISOString().slice(0, 10)}
              value={form.dob}
              onChange={(e) => setForm((prev) => ({ ...prev, dob: e.target.value }))}
            />
          </div>

          <div>
            <div className="mb-label">{copy.profile.ageLabel}</div>
            <div className="mb-inner-box" style={{ minHeight: 44, display: 'flex', alignItems: 'center' }} data-testid="profile-age-display">
              {age !== null ? (
                <span>
                  {age} {lang === 'hi' ? 'वर्ष' : 'years'}
                </span>
              ) : (
                <span className="mb-meta">—</span>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="profile-state" className="mb-label">
              {copy.profile.stateLabel}
            </label>
            <select
              id="profile-state"
              className="mb-select"
              value={form.state}
              onChange={(e) => setForm((prev) => ({ ...prev, state: e.target.value }))}
            >
              {INDIAN_STATES_UTS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="profile-category" className="mb-label">
              {copy.profile.categoryLabel}
            </label>
            <select
              id="profile-category"
              className="mb-select"
              value={form.category}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, category: e.target.value as BenefitCategory }))
              }
            >
              <option value="women_children">
                {lang === 'hi' ? 'महिलाएं एवं बच्चे' : 'Women & Children'}
              </option>
              <option value="student">{lang === 'hi' ? 'छात्र / विद्यार्थी' : 'Student'}</option>
              <option value="pensioner">{lang === 'hi' ? 'पेंशनर / वरिष्ठ नागरिक' : 'Pensioner'}</option>
              <option value="labourer">{lang === 'hi' ? 'श्रमिक / कामगार' : 'Labourer'}</option>
              <option value="general">{lang === 'hi' ? 'सामान्य' : 'General'}</option>
            </select>
          </div>

          <div>
            <label htmlFor="profile-income" className="mb-label">
              {copy.profile.incomeLabel}
            </label>
            <select
              id="profile-income"
              className="mb-select"
              value={form.incomeBand}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, incomeBand: e.target.value as IncomeBand }))
              }
            >
              <option value="below_1l">{lang === 'hi' ? '₹1 लाख से कम' : 'Below ₹1,00,000'}</option>
              <option value="1l_to_2_5l">{lang === 'hi' ? '₹1 – ₹2.5 लाख' : '₹1,00,000 – ₹2,50,000'}</option>
              <option value="2_5l_to_5l">{lang === 'hi' ? '₹2.5 – ₹5 लाख' : '₹2,50,000 – ₹5,00,000'}</option>
              <option value="5l_to_8l">{lang === 'hi' ? '₹5 – ₹8 लाख' : '₹5,00,000 – ₹8,00,000'}</option>
              <option value="above_8l">{lang === 'hi' ? '₹8 लाख से अधिक' : 'Above ₹8,00,000'}</option>
            </select>
          </div>

          <div>
            <label htmlFor="profile-ration" className="mb-label">
              {copy.profile.rationLabel}
            </label>
            <select
              id="profile-ration"
              className="mb-select"
              value={form.rationCard}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, rationCard: e.target.value as RationCardType }))
              }
            >
              <option value="aay">{lang === 'hi' ? 'AAY (अंत्योदय)' : 'AAY (Antyodaya)'}</option>
              <option value="phh_bpl">{lang === 'hi' ? 'PHH / BPL' : 'PHH / BPL'}</option>
              <option value="apl">{lang === 'hi' ? 'APL' : 'APL'}</option>
              <option value="none">{lang === 'hi' ? 'राशन कार्ड नहीं है' : 'No Ration Card'}</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <button
            type="button"
            className="mb-btn"
            style={{ width: '100%', justifyContent: 'space-between' }}
            onClick={() => setShowDetails((prev) => !prev)}
            aria-expanded={showDetails}
          >
            <span>{copy.profile.schemeDetailsToggle}</span>
            {showDetails ? <ChevronUp size={15} aria-hidden="true" /> : <ChevronDown size={15} aria-hidden="true" />}
          </button>

          {showDetails && (
            <div className="mb-inner-box" style={{ marginTop: 10 }}>
              <div className="mb-form-grid">
                <div>
                  <label htmlFor="profile-gender" className="mb-label">
                    {lang === 'hi' ? 'लिंग' : 'Gender'}
                  </label>
                  <select
                    id="profile-gender"
                    className="mb-select"
                    value={form.gender}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        gender: e.target.value as UserProfile['gender'],
                      }))
                    }
                  >
                    <option value="female">{lang === 'hi' ? 'महिला' : 'Female'}</option>
                    <option value="male">{lang === 'hi' ? 'पुरुष' : 'Male'}</option>
                    <option value="other">{lang === 'hi' ? 'अन्य' : 'Other'}</option>
                    <option value="prefer_not">
                      {lang === 'hi' ? 'बताना नहीं चाहते' : 'Prefer not to say'}
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="profile-marital" className="mb-label">
                    {lang === 'hi' ? 'वैवाहिक स्थिति' : 'Marital Status'}
                  </label>
                  <select
                    id="profile-marital"
                    className="mb-select"
                    value={form.maritalStatus}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        maritalStatus: e.target.value as UserProfile['maritalStatus'],
                      }))
                    }
                  >
                    <option value="single">{lang === 'hi' ? 'अविवाहित' : 'Single'}</option>
                    <option value="married">{lang === 'hi' ? 'विवाहित' : 'Married'}</option>
                    <option value="widowed">{lang === 'hi' ? 'विधवा / विधुर' : 'Widowed'}</option>
                    <option value="separated">{lang === 'hi' ? 'अलग' : 'Separated'}</option>
                    <option value="na">{lang === 'hi' ? 'लागू नहीं' : 'N/A'}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="profile-npci" className="mb-label">
                    {lang === 'hi' ? 'NPCI DBT सीडिंग स्थिति' : 'NPCI DBT Seeding Status'}
                  </label>
                  <select
                    id="profile-npci"
                    className="mb-select"
                    value={form.npciSeededStatus}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        npciSeededStatus: e.target.value as UserProfile['npciSeededStatus'],
                      }))
                    }
                  >
                    <option value="confirmed">{lang === 'hi' ? 'सक्रिय / सुनिश्चित' : 'Confirmed Active'}</option>
                    <option value="unsure">{lang === 'hi' ? 'पक्का पता नहीं' : 'Not Sure'}</option>
                    <option value="not_seeded">{lang === 'hi' ? 'सीड नहीं है' : 'Not Seeded'}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="profile-bank-age" className="mb-label">
                    {lang === 'hi' ? 'प्राथमिक बैंक खाते की आयु' : 'Primary Bank Account Age'}
                  </label>
                  <select
                    id="profile-bank-age"
                    className="mb-select"
                    value={form.bankAccountAge}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        bankAccountAge: e.target.value as UserProfile['bankAccountAge'],
                      }))
                    }
                  >
                    <option value="under_6m">{lang === 'hi' ? '6 महीने से कम (नया)' : 'Under 6 months (New)'}</option>
                    <option value="6m_to_2y">{lang === 'hi' ? '6 महीने – 2 वर्ष' : '6 months – 2 years'}</option>
                    <option value="over_2y">{lang === 'hi' ? '2 वर्ष से अधिक' : 'Over 2 years'}</option>
                    <option value="unsure">{lang === 'hi' ? 'अनिश्चित' : 'Unsure'}</option>
                  </select>
                </div>

                <label className="mb-check-row">
                  <input
                    type="checkbox"
                    checked={form.hasGirlChildUnder10}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, hasGirlChildUnder10: e.target.checked }))
                    }
                  />
                  <span>
                    {lang === 'hi' ? '10 वर्ष से कम आयु की बालिका है' : 'Girl child under age 10 in household'}
                  </span>
                </label>

                <label className="mb-check-row">
                  <input
                    type="checkbox"
                    checked={form.isPregnantOrLactating}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, isPregnantOrLactating: e.target.checked }))
                    }
                  />
                  <span>
                    {lang === 'hi' ? 'गर्भवती / स्तनपान कराने वाली माता' : 'Pregnant or lactating mother'}
                  </span>
                </label>

                <label className="mb-check-row">
                  <input
                    type="checkbox"
                    checked={form.isEnrolledStudent}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, isEnrolledStudent: e.target.checked }))
                    }
                  />
                  <span>
                    {lang === 'hi' ? 'वर्तमान में नामांकित छात्र' : 'Currently enrolled student'}
                  </span>
                </label>

                <label className="mb-check-row">
                  <input
                    type="checkbox"
                    checked={form.isUnorganizedWorker}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, isUnorganizedWorker: e.target.checked }))
                    }
                  />
                  <span>
                    {lang === 'hi' ? 'असंगठित क्षेत्र के श्रमिक' : 'Unorganized sector worker'}
                  </span>
                </label>

                <label className="mb-check-row">
                  <input
                    type="checkbox"
                    checked={form.hasEshramCard}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, hasEshramCard: e.target.checked }))
                    }
                  />
                  <span>{lang === 'hi' ? 'e-Shram कार्ड उपलब्ध है' : 'Has e-Shram card'}</span>
                </label>

                <label className="mb-check-row">
                  <input
                    type="checkbox"
                    checked={form.hasJobCard}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, hasJobCard: e.target.checked }))
                    }
                  />
                  <span>{lang === 'hi' ? 'मनरेगा जॉब कार्ड उपलब्ध है' : 'Has MGNREGA job card'}</span>
                </label>
              </div>
            </div>
          )}
        </div>

        <div className="mb-action-row" style={{ marginTop: 18 }}>
          <div className="mb-btn-group">
            <button
              type="button"
              className="mb-btn mb-btn-primary"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? (
                <>
                  <CoinLoader size="xs" label="Saving profile" />
                  <span>{lang === 'hi' ? 'सेव हो रहा है...' : 'Saving...'}</span>
                </>
              ) : (
                <span>{copy.profile.saveBtn}</span>
              )}
            </button>

            <button
              type="button"
              className="mb-btn"
              onClick={handleCopyReport}
            >
              {copiedMsg ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copiedMsg ? copy.profile.copied : copy.profile.copyReportBtn}</span>
            </button>
          </div>

          {profile?.updatedAt && (
            <span className="mb-meta">
              {lang === 'hi' ? 'अंतिम सेव: ' : 'Saved locally: '}
              {new Date(profile.updatedAt).toLocaleDateString()}
            </span>
          )}
        </div>

        {savedMsg && (
          <div className="mb-good-strip" style={{ marginTop: 12 }} role="status">
            <Check size={15} style={{ color: 'var(--good)', flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <span>{copy.profile.savedToast}</span>
          </div>
        )}
      </GlassCard>
    </div>
  );
}

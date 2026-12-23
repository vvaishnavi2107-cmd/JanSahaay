import { useEffect, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, ShieldAlert } from 'lucide-react';
import type {
  BenefitCategory,
  IncomeBand,
  RationCardType,
  UserProfile,
} from '../db';
import type { LangCode } from '../data/langMeta';
import { INDIAN_STATES_UTS } from '../data/myBenefitsI18n';
import type { AppCopy } from '../i18n';
import { calculateAgeFromDob, formatSafeProfileReport } from '../engine/schemeMatcher';
import { CoinLoader } from './CoinLoader';
import { GlassCard } from './GlassCard';
import { SpeakButton } from './SpeakButton';

interface ProfileTabProps {
  copy: AppCopy;
  lang: LangCode;
  profile: UserProfile | null;
  defaultState?: string;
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

export function ProfileTab({ copy, lang, profile, defaultState, onSaveProfile }: ProfileTabProps) {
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
      : {
          ...DEFAULT_FORM,
          state:
            defaultState && INDIAN_STATES_UTS.includes(defaultState)
              ? defaultState
              : DEFAULT_FORM.state,
        }
  );
  const [showDetails, setShowDetails] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [sensitiveNote, setSensitiveNote] = useState<string | null>(null);

  useEffect(() => {
    if (!profile) {
      if (defaultState && INDIAN_STATES_UTS.includes(defaultState)) {
        setForm((prev) => ({ ...prev, state: defaultState }));
      }
      return;
    }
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
  }, [profile, defaultState]);

  const age = calculateAgeFromDob(form.dob);

  const handleNameChange = (value: string) => {
    if (
      /\d{6,}/.test(value) ||
      /\b[A-Za-z]{5}\d{4}[A-Za-z]\b/.test(value) ||
      /\b[A-Za-z]{4}0[A-Za-z0-9]{6}\b/.test(value)
    ) {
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
        // Ignore clipboard denial
      }
      document.body.removeChild(area);
    }
  };

  const headingSpeech = `${copy.profile.title}. ${copy.profile.subtitle} ${copy.profile.safetyWarn}`;

  return (
    <div className="mb-card-stack">
      <GlassCard>
        <div className="mb-section-head">
          <div>
            <h2>{copy.profile.title}</h2>
            <p className="mb-sub">{copy.profile.subtitle}</p>
          </div>
          <SpeakButton
            id="profile-head"
            text={headingSpeech}
            lang={lang}
            listenLabel={copy.voice.listen}
            stopLabel={copy.voice.stop}
            noVoiceLabel={copy.voice.noVoice}
          />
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
              placeholder={copy.profile.namePlaceholder}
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
            <div
              className="mb-inner-box"
              style={{ minHeight: 44, display: 'flex', alignItems: 'center' }}
              data-testid="profile-age-display"
            >
              {age !== null ? (
                <span>
                  {age} {copy.profile.yearsUnit}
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
              <option value="women_children">{copy.profile.categories.women_children}</option>
              <option value="student">{copy.profile.categories.student}</option>
              <option value="pensioner">{copy.profile.categories.pensioner}</option>
              <option value="labourer">{copy.profile.categories.labourer}</option>
              <option value="general">{copy.profile.categories.general}</option>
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
              <option value="below_1l">{copy.profile.incomes.below_1l}</option>
              <option value="1l_to_2_5l">{copy.profile.incomes['1l_to_2_5l']}</option>
              <option value="2_5l_to_5l">{copy.profile.incomes['2_5l_to_5l']}</option>
              <option value="5l_to_8l">{copy.profile.incomes['5l_to_8l']}</option>
              <option value="above_8l">{copy.profile.incomes.above_8l}</option>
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
              <option value="aay">{copy.profile.rations.aay}</option>
              <option value="phh_bpl">{copy.profile.rations.phh_bpl}</option>
              <option value="apl">{copy.profile.rations.apl}</option>
              <option value="none">{copy.profile.rations.none}</option>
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
                    {copy.profile.genderLabel}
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
                    <option value="female">{copy.profile.genders.female}</option>
                    <option value="male">{copy.profile.genders.male}</option>
                    <option value="other">{copy.profile.genders.other}</option>
                    <option value="prefer_not">{copy.profile.genders.prefer_not}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="profile-marital" className="mb-label">
                    {copy.profile.maritalLabel}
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
                    <option value="single">{copy.profile.maritals.single}</option>
                    <option value="married">{copy.profile.maritals.married}</option>
                    <option value="widowed">{copy.profile.maritals.widowed}</option>
                    <option value="separated">{copy.profile.maritals.separated}</option>
                    <option value="na">{copy.profile.maritals.na}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="profile-npci" className="mb-label">
                    {copy.profile.npciLabel}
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
                    <option value="confirmed">{copy.profile.npciOptions.confirmed}</option>
                    <option value="unsure">{copy.profile.npciOptions.unsure}</option>
                    <option value="not_seeded">{copy.profile.npciOptions.not_seeded}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="profile-bank-age" className="mb-label">
                    {copy.profile.bankAgeLabel}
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
                    <option value="under_6m">{copy.profile.bankAgeOptions.under_6m}</option>
                    <option value="6m_to_2y">{copy.profile.bankAgeOptions['6m_to_2y']}</option>
                    <option value="over_2y">{copy.profile.bankAgeOptions.over_2y}</option>
                    <option value="unsure">{copy.profile.bankAgeOptions.unsure}</option>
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
                  <span>{copy.profile.checks.girlChild}</span>
                </label>

                <label className="mb-check-row">
                  <input
                    type="checkbox"
                    checked={form.isPregnantOrLactating}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, isPregnantOrLactating: e.target.checked }))
                    }
                  />
                  <span>{copy.profile.checks.pregnant}</span>
                </label>

                <label className="mb-check-row">
                  <input
                    type="checkbox"
                    checked={form.isEnrolledStudent}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, isEnrolledStudent: e.target.checked }))
                    }
                  />
                  <span>{copy.profile.checks.student}</span>
                </label>

                <label className="mb-check-row">
                  <input
                    type="checkbox"
                    checked={form.isUnorganizedWorker}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, isUnorganizedWorker: e.target.checked }))
                    }
                  />
                  <span>{copy.profile.checks.worker}</span>
                </label>

                <label className="mb-check-row">
                  <input
                    type="checkbox"
                    checked={form.hasEshramCard}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, hasEshramCard: e.target.checked }))
                    }
                  />
                  <span>{copy.profile.checks.eshram}</span>
                </label>

                <label className="mb-check-row">
                  <input
                    type="checkbox"
                    checked={form.hasJobCard}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, hasJobCard: e.target.checked }))
                    }
                  />
                  <span>{copy.profile.checks.jobCard}</span>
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
                  <CoinLoader size="xs" label={copy.profile.saving} />
                  <span>{copy.profile.saving}</span>
                </>
              ) : (
                <span>{copy.profile.saveBtn}</span>
              )}
            </button>

            <button type="button" className="mb-btn" onClick={handleCopyReport}>
              {copiedMsg ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copiedMsg ? copy.profile.copied : copy.profile.copyReportBtn}</span>
            </button>
          </div>

          {profile?.updatedAt && (
            <span className="mb-meta">
              {copy.profile.savedAt} {new Date(profile.updatedAt).toLocaleDateString()}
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

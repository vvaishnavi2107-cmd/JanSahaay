import { useState, type FormEvent } from 'react';
import {
  Download,
  Lock,
  LogOut,
  MapPin,
  Moon,
  Phone,
  ShieldCheck,
  Sun,
  Trash2,
} from 'lucide-react';
import { CIVIC_LANG_OPTIONS, getCivicStrings } from '../data/civicI18n';
import { getCivicTabCopy } from '../data/civicTabCopy';
import type { CivicLang } from '../data/civicSchemes';
import type { AboutYouProfile } from '../engine/civicEligibility';
import {
  RECOVERY_QUESTION_IDS,
  clearLockHash,
  clearRecoveryConfig,
  getStoredLockHash,
  getStoredRecoveryConfig,
  isValidLocalPin,
  setPinAndRecovery,
  type RecoveryQuestionId,
} from '../engine/vaultAuth';
import { exportCivicDataJson, type CivicState } from '../utils/civicStore';
import { ProfileBuilderCard } from './ProfileBuilderCard';

interface AccountTabProps {
  state: CivicState;
  onUpdateProfile: (profile: AboutYouProfile) => void;
  onChangeLang: (lang: CivicLang) => void;
  onDetectLocation: () => void;
  detectStatus: string | null;
  onToggleTheme: () => void;
  onSetLocalLockEnabled: (enabled: boolean) => void;
  onLockNow: () => void;
  onOpenPhoneSignIn: () => void;
  onSignOut: () => void;
  onDeleteAll: () => void;
}

const QUESTION_LABELS: Record<RecoveryQuestionId, string> = {
  first_school: 'What was the name of your first school?',
  favorite_place: 'What is your favorite place or village?',
  childhood_nickname: 'What was your childhood nickname?',
  mothers_maiden_place: 'Where is your mother’s hometown?',
};

export function AccountTab({
  state,
  onUpdateProfile,
  onChangeLang,
  onDetectLocation,
  detectStatus,
  onToggleTheme,
  onSetLocalLockEnabled,
  onLockNow,
  onOpenPhoneSignIn,
  onSignOut,
  onDeleteAll,
}: AccountTabProps) {
  const strings = getCivicStrings(state.lang);
  const tc = getCivicTabCopy(state.lang).account;
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [exportDone, setExportDone] = useState(false);

  // Local PIN + Security Question state
  const [hasPin, setHasPin] = useState(() => Boolean(getStoredLockHash()));
  const [hasQuestion, setHasQuestion] = useState(() => Boolean(getStoredRecoveryConfig()));
  const [pinDraft, setPinDraft] = useState('');
  const [pinConfirm, setPinConfirm] = useState('');
  const [questionId, setQuestionId] = useState<RecoveryQuestionId>(
    () => getStoredRecoveryConfig()?.questionId ?? 'first_school'
  );
  const [answerDraft, setAnswerDraft] = useState('');
  const [securityMsg, setSecurityMsg] = useState<{ tone: 'good' | 'bad'; text: string } | null>(null);

  const handleDownload = () => {
    const json = exportCivicDataJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jansahaay-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExportDone(true);
    window.setTimeout(() => setExportDone(false), 2400);
  };

  const handleDeleteConfirm = () => {
    if (confirmText.trim() !== 'DELETE') return;
    onDeleteAll();
    setConfirmText('');
    setConfirmOpen(false);
  };

  const handleSavePin = async (e: FormEvent) => {
    e.preventDefault();
    setSecurityMsg(null);
    if (!isValidLocalPin(pinDraft)) {
      setSecurityMsg({ tone: 'bad', text: 'Enter a 4-digit or 6-digit numeric PIN.' });
      return;
    }
    if (pinDraft !== pinConfirm) {
      setSecurityMsg({ tone: 'bad', text: 'PINs do not match. Please re-enter.' });
      return;
    }
    try {
      await setPinAndRecovery(pinDraft, questionId, answerDraft);
      setHasPin(true);
      if (answerDraft.trim()) setHasQuestion(true);
      onSetLocalLockEnabled(true);
      setPinDraft('');
      setPinConfirm('');
      setAnswerDraft('');
      setSecurityMsg({
        tone: 'good',
        text: 'Offline PIN saved on this device. You can unlock without SMS/OTP anytime.',
      });
    } catch {
      setSecurityMsg({ tone: 'bad', text: 'Could not save PIN on this browser.' });
    }
  };

  const handleRemovePin = () => {
    clearLockHash();
    clearRecoveryConfig();
    setHasPin(false);
    setHasQuestion(false);
    onSetLocalLockEnabled(false);
    setSecurityMsg({ tone: 'good', text: 'Offline PIN lock removed.' });
  };

  return (
    <div className="cv-stack" data-testid="tab-account">
      <div className="cv-page-head">
        <h1 className="cv-page-title">{strings.nav.account}</h1>
        <p className="cv-page-sub">{tc.subtitle}</p>
      </div>

      {/* Full Profile Builder */}
      <ProfileBuilderCard
        lang={state.lang}
        profile={state.profile}
        onUpdateProfile={onUpdateProfile}
        defaultOpen={false}
      />

      {/* Language & Auto-Detection */}
      <section className="cv-card" aria-label={tc.langTitle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h2 className="cv-card-title">{tc.langTitle}</h2>
            <p className="cv-card-sub">{tc.langSubtitle}</p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <select
              aria-label={tc.langTitle}
              className="cv-select"
              style={{ width: 'auto', minWidth: 140 }}
              value={state.lang}
              onChange={(e) => onChangeLang(e.target.value as CivicLang)}
              data-testid="account-lang-select"
            >
              {CIVIC_LANG_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.nativeLabel} ({opt.englishName})
                </option>
              ))}
            </select>
            <button
              type="button"
              className="cv-btn cv-btn-sm"
              onClick={onDetectLocation}
              data-testid="detect-location-btn"
            >
              <MapPin size={14} aria-hidden="true" />
              <span>{tc.detectBtn}</span>
            </button>
          </div>
        </div>
        {detectStatus && (
          <p className="cv-meta" style={{ marginTop: 10, marginBottom: 0 }} role="status">
            {detectStatus}
          </p>
        )}
      </section>

      {/* Security: Local 4/6-digit PIN + Security Question */}
      <section className="cv-card" aria-label={tc.securityTitle} data-testid="account-security-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h2 className="cv-card-title">{tc.securityTitle}</h2>
            <p className="cv-card-sub">{tc.securitySubtitle}</p>
          </div>
          {hasPin && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="cv-btn cv-btn-sm"
                onClick={onLockNow}
                data-testid="lock-app-now-btn"
              >
                <Lock size={14} aria-hidden="true" />
                <span>{tc.lockNow}</span>
              </button>
              <button
                type="button"
                className="cv-btn cv-btn-sm cv-btn-danger"
                onClick={handleRemovePin}
              >
                {tc.removePin}
              </button>
            </div>
          )}
        </div>

        <form onSubmit={handleSavePin} className="cv-grid-2" style={{ marginTop: 14 }}>
          <div>
            <label htmlFor="sec-pin" className="cv-label">
              {tc.setPin}
            </label>
            <input
              id="sec-pin"
              type="password"
              inputMode="numeric"
              maxLength={6}
              className="cv-input id-mono"
              placeholder="••••"
              value={pinDraft}
              onChange={(e) => setPinDraft(e.target.value.replace(/\D/g, '').slice(0, 6))}
              data-testid="security-pin-input"
            />
          </div>
          <div>
            <label htmlFor="sec-pin-confirm" className="cv-label">{tc.confirmPin}</label>
            <input
              id="sec-pin-confirm"
              type="password"
              inputMode="numeric"
              maxLength={6}
              className="cv-input id-mono"
              placeholder="••••"
              value={pinConfirm}
              onChange={(e) => setPinConfirm(e.target.value.replace(/\D/g, '').slice(0, 6))}
              data-testid="security-pin-confirm"
            />
          </div>
          <div>
            <label htmlFor="sec-q" className="cv-label">{tc.securityQ}</label>
            <select
              id="sec-q"
              className="cv-select"
              value={questionId}
              onChange={(e) => setQuestionId(e.target.value as RecoveryQuestionId)}
            >
              {RECOVERY_QUESTION_IDS.map((qid) => (
                <option key={qid} value={qid}>
                  {QUESTION_LABELS[qid]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sec-a" className="cv-label">{tc.securityA}</label>
            <input
              id="sec-a"
              type="text"
              className="cv-input"
              placeholder="SHA-256"
              value={answerDraft}
              onChange={(e) => setAnswerDraft(e.target.value)}
              data-testid="security-answer-input"
            />
          </div>
          <div>
            <button type="submit" className="cv-btn cv-btn-primary cv-btn-sm" data-testid="save-security-btn">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{tc.saveSecurity}</span>
            </button>
          </div>
        </form>

        {securityMsg && (
          <div className={`cv-notice ${securityMsg.tone === 'good' ? 'good' : 'bad'}`} style={{ marginTop: 12 }} role="status">
            <span>{securityMsg.text}</span>
          </div>
        )}
      </section>

      {/* Phone sign-in (optional when VITE_REQUIRE_PHONE_AUTH is false) */}
      <section className="cv-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h2 className="cv-card-title">
              {state.signedInPhoneName ? state.signedInPhoneName : tc.phoneTitle}
            </h2>
            <p className="cv-card-sub">{tc.phoneSubtitle}</p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="cv-btn cv-btn-primary cv-btn-sm" onClick={onOpenPhoneSignIn} data-testid="account-phone-btn">
              <Phone size={14} aria-hidden="true" />
              <span>{state.signedInPhoneName ? tc.managePhone : tc.signInPhone}</span>
            </button>
            {state.signedInPhoneName && (
              <button type="button" className="cv-btn cv-btn-sm" onClick={onSignOut}>
                <LogOut size={14} aria-hidden="true" />
                <span>{tc.signOut}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Appearance */}
      <section className="cv-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div>
            <h2 className="cv-card-title">{tc.appearanceTitle}</h2>
          </div>
          <button
            type="button"
            className="cv-btn cv-btn-sm"
            onClick={onToggleTheme}
            data-testid="account-theme-toggle"
          >
            {state.theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            <span>{state.theme === 'dark' ? tc.switchToLight : tc.switchToDark}</span>
          </button>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="cv-card">
        <h2 className="cv-card-title">{tc.activityTitle}</h2>
        <div style={{ marginTop: 10 }}>
          {state.activity.length === 0 ? (
            <p className="cv-meta" style={{ margin: 0 }}>{tc.noActivity}</p>
          ) : (
            state.activity.slice(0, 8).map((a) => (
              <div key={a.id} className="cv-list-row">
                <span style={{ fontSize: 13.5 }}>{a.summary}</span>
                <span className="cv-meta tabular" style={{ whiteSpace: 'nowrap' }}>
                  {a.at.slice(0, 10)}
                </span>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Data & Delete */}
      <section className="cv-card">
        <h2 className="cv-card-title">{tc.dataTitle}</h2>
        <p className="cv-card-sub">{tc.dataSubtitle}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
          <button type="button" className="cv-btn cv-btn-sm" onClick={handleDownload}>
            <Download size={14} aria-hidden="true" />
            <span>{exportDone ? tc.downloaded : tc.downloadData}</span>
          </button>
          <button type="button" className="cv-btn cv-btn-sm" onClick={onSignOut}>
            <LogOut size={14} aria-hidden="true" />
            <span>{tc.signOutAll}</span>
          </button>
          <button
            type="button"
            className="cv-btn cv-btn-sm cv-btn-danger"
            onClick={() => setConfirmOpen((v) => !v)}
            data-testid="delete-account-trigger"
          >
            <Trash2 size={14} aria-hidden="true" />
            <span>{tc.deleteAccount}</span>
          </button>
        </div>

        {confirmOpen && (
          <div style={{ marginTop: 14, padding: 14, borderRadius: 12, background: 'var(--bad-soft)' }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--bad)' }}>
              {tc.deletePrompt}
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
              <input
                type="text"
                className="cv-input"
                style={{ maxWidth: 220 }}
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder="DELETE"
                data-testid="delete-confirm-input"
              />
              <button
                type="button"
                className="cv-btn cv-btn-sm cv-btn-danger"
                disabled={confirmText.trim() !== 'DELETE'}
                onClick={handleDeleteConfirm}
                data-testid="delete-confirm-btn"
              >
                {tc.confirmDelete}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

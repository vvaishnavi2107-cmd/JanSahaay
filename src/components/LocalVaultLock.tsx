import { useState, type FormEvent } from 'react';
import { Eye, KeyRound, Lock, Phone, ShieldQuestion } from 'lucide-react';
import type { LangCode } from '../data/langMeta';
import type { CivicLang } from '../data/civicSchemes';
import { getCivicTabCopy } from '../data/civicTabCopy';
import { getAuthVoiceCopy } from '../data/authVoiceCopy';
import {
  getStoredLockHash,
  getStoredRecoveryConfig,
  verifyAccessCode,
  verifyRecoveryAnswer,
  type RecoveryQuestionId,
} from '../engine/vaultAuth';
import type { ResolvedAppCopy } from '../i18n';
import { CoinLoader } from './CoinLoader';
import { GlassCard } from './GlassCard';
import { PhoneAuthPanel, type SignedInPhonePayload } from './PhoneAuthPanel';

interface LocalVaultLockProps {
  copy: ResolvedAppCopy;
  lang: LangCode;
  civicLang?: CivicLang;
  selectedState: string;
  onPhoneSignedIn: (payload: SignedInPhonePayload) => void;
  onPinUnlocked?: () => void;
  onPreviewSchemes: () => void;
  /** Default mode shown first: 'pin' when unlocking local app lock, 'phone' when OTP gate is shown */
  initialMode?: 'phone' | 'pin';
  /** Allows previewing schemes without SMS verification when Firebase is optional/unconfigured */
  showSkipPreview?: boolean;
}

const QUESTION_LABELS: Record<RecoveryQuestionId, string> = {
  first_school: 'What was the name of your first school?',
  favorite_place: 'What is your favorite place or village?',
  childhood_nickname: 'What was your childhood nickname?',
  mothers_maiden_place: 'Where is your mother’s hometown?',
};

/**
 * Unlock / Login screen.
 * No static coin sits above JanSahaay — the spinning 3D coin shows ONLY while verifying async actions.
 * Supports Phone OTP (+91) AND offline 4/6-digit PIN + Security Question unlock.
 */
export function LocalVaultLock({
  copy,
  lang,
  civicLang,
  selectedState,
  onPhoneSignedIn,
  onPinUnlocked,
  onPreviewSchemes,
  initialMode,
  showSkipPreview = true,
}: LocalVaultLockProps) {
  const ac = getAuthVoiceCopy(lang);
  const lc = getCivicTabCopy(civicLang ?? ((lang === 'en' || lang === 'hi' || lang === 'kn' || lang === 'ta' || lang === 'te' || lang === 'mr' || lang === 'bn' ? lang : 'en') as CivicLang)).lock;
  const lockHash = getStoredLockHash();
  const recoveryConfig = getStoredRecoveryConfig();
  const hasLocalUnlock = Boolean(lockHash);

  const [mode, setMode] = useState<'phone' | 'pin' | 'question'>(
    initialMode === 'pin' && hasLocalUnlock ? 'pin' : hasLocalUnlock && initialMode !== 'phone' ? 'pin' : 'phone'
  );
  const [pinInput, setPinInput] = useState('');
  const [answerInput, setAnswerInput] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePinSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!lockHash) return;
    setError(null);
    setVerifying(true);
    try {
      const ok = await verifyAccessCode(pinInput, lockHash);
      if (!ok) {
        setError(lc.pinError);
        return;
      }
      setPinInput('');
      onPinUnlocked?.();
    } finally {
      setVerifying(false);
    }
  };

  const handleQuestionSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!recoveryConfig) return;
    setError(null);
    setVerifying(true);
    try {
      const ok = await verifyRecoveryAnswer(answerInput, recoveryConfig.answerHash);
      if (!ok) {
        setError(lc.answerError);
        return;
      }
      setAnswerInput('');
      onPinUnlocked?.();
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="mb-vault-root" role="main" aria-label={ac.mandatoryTitle}>
      <div className="mb-vault-box">
        <div className="mb-vault-brand">
          <h1 className="brand-serif">{copy.brand}</h1>
          <p className="mb-meta" style={{ margin: 0 }}>
            {copy.tagline}
          </p>
        </div>

        <GlassCard>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Mode Switcher when local PIN/recovery exists */}
            {hasLocalUnlock && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`cv-btn cv-btn-sm ${mode === 'pin' ? 'cv-btn-primary' : ''}`}
                  style={{ flex: 1 }}
                  onClick={() => {
                    setMode('pin');
                    setError(null);
                  }}
                  data-testid="unlock-mode-pin"
                >
                  <Lock size={14} aria-hidden="true" />
                  <span>{lc.unlockPin}</span>
                </button>
                {recoveryConfig && (
                  <button
                    type="button"
                    className={`cv-btn cv-btn-sm ${mode === 'question' ? 'cv-btn-primary' : ''}`}
                    style={{ flex: 1 }}
                    onClick={() => {
                      setMode('question');
                      setError(null);
                    }}
                    data-testid="unlock-mode-question"
                  >
                    <ShieldQuestion size={14} aria-hidden="true" />
                    <span>{lc.unlockQuestion}</span>
                  </button>
                )}
                <button
                  type="button"
                  className={`cv-btn cv-btn-sm ${mode === 'phone' ? 'cv-btn-primary' : ''}`}
                  style={{ flex: 1 }}
                  onClick={() => {
                    setMode('phone');
                    setError(null);
                  }}
                  data-testid="unlock-mode-phone"
                >
                  <Phone size={14} aria-hidden="true" />
                  <span>{lc.unlockPhone}</span>
                </button>
              </div>
            )}

            {mode === 'pin' && hasLocalUnlock && (
              <form onSubmit={handlePinSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div>
                  <label htmlFor="local-pin-unlock" className="cv-label">
                    {lc.enterPin}
                  </label>
                  <input
                    id="local-pin-unlock"
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    autoComplete="current-password"
                    className="cv-input id-mono"
                    style={{ fontSize: 18, letterSpacing: '0.25em', textAlign: 'center' }}
                    placeholder="••••"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    data-testid="pin-unlock-input"
                  />
                </div>
                {error && (
                  <div className="cv-notice bad" role="alert">
                    <span>{error}</span>
                  </div>
                )}
                <button
                  type="submit"
                  className="cv-btn cv-btn-primary"
                  disabled={verifying || (pinInput.length !== 4 && pinInput.length !== 6)}
                  data-testid="pin-unlock-submit"
                >
                  {verifying ? (
                    <>
                      <CoinLoader size="xs" label="Checking PIN" />
                      <span>Unlocking...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound size={15} aria-hidden="true" />
                      <span>{lc.unlockOffline}</span>
                    </>
                  )}
                </button>
                {recoveryConfig && (
                  <button
                    type="button"
                    className="cv-btn cv-btn-sm cv-btn-ghost"
                    onClick={() => {
                      setMode('question');
                      setError(null);
                    }}
                  >
                    {lc.forgotPin}
                  </button>
                )}
              </form>
            )}

            {mode === 'question' && recoveryConfig && (
              <form onSubmit={handleQuestionSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13.5, marginBottom: 6 }}>
                    {QUESTION_LABELS[recoveryConfig.questionId]}
                  </div>
                  <input
                    type="text"
                    className="cv-input"
                    placeholder={lc.typeAnswer}
                    value={answerInput}
                    onChange={(e) => setAnswerInput(e.target.value)}
                    data-testid="security-q-input"
                  />
                </div>
                {error && (
                  <div className="cv-notice bad" role="alert">
                    <span>{error}</span>
                  </div>
                )}
                <button
                  type="submit"
                  className="cv-btn cv-btn-primary"
                  disabled={verifying || !answerInput.trim()}
                  data-testid="security-q-submit"
                >
                  {verifying ? (
                    <>
                      <CoinLoader size="xs" label="Checking answer" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <span>{lc.verifyUnlock}</span>
                  )}
                </button>
              </form>
            )}

            {mode === 'phone' && (
              <PhoneAuthPanel
                lang={lang}
                selectedState={selectedState}
                onSignedIn={onPhoneSignedIn}
              />
            )}

            {showSkipPreview && (
              <>
                <div className="mb-or-divider">
                  <span>{copy.vaultRecovery.orLabel}</span>
                </div>

                <div className="mb-auth-quick-actions">
                  <button
                    type="button"
                    className="mb-btn mb-btn-ghost"
                    style={{ width: '100%' }}
                    onClick={onPreviewSchemes}
                    data-testid="preview-schemes-btn"
                  >
                    <Eye size={14} aria-hidden="true" />
                    <span>{ac.previewSchemesBtn}</span>
                  </button>
                  <p className="mb-meta" style={{ margin: 0, textAlign: 'center', fontSize: 11 }}>
                    {ac.previewSchemesDesc}
                  </p>
                </div>
              </>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

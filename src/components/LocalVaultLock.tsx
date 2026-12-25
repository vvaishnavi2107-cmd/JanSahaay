import { useState, type FormEvent } from 'react';
import { ChevronDown, ChevronUp, Eye, KeyRound, Lock, RotateCcw, Smartphone } from 'lucide-react';
import { clearAllLocalData } from '../db';
import type { LangCode } from '../data/langMeta';
import { getAuthVoiceCopy } from '../data/authVoiceCopy';
import type { ResolvedAppCopy } from '../i18n';
import {
  RECOVERY_QUESTION_IDS,
  generateSixDigitCode,
  getStoredLockHash,
  getStoredRecoveryConfig,
  hashRecoveryAnswer,
  sha256Hex,
  storeLockHash,
  storeRecoveryConfig,
  verifyAccessCode,
  verifyRecoveryAnswer,
  type RecoveryQuestionId,
  type StoredRecoveryConfig,
} from '../engine/vaultAuth';
import { CoinLoader } from './CoinLoader';
import { GlassCard } from './GlassCard';
import { PhoneAuthPanel } from './PhoneAuthPanel';

interface LocalVaultLockProps {
  copy: ResolvedAppCopy;
  lang: LangCode;
  selectedState: string;
  onUnlocked: () => void;
  onPhoneSignedIn: (user: { uid: string; name: string }) => void;
  onEnterGuest: () => void;
}

type VaultView = 'setup' | 'unlock' | 'reset-code' | 'phone';

export function LocalVaultLock({
  copy,
  lang,
  selectedState,
  onUnlocked,
  onPhoneSignedIn,
  onEnterGuest,
}: LocalVaultLockProps) {
  const vr = copy.vaultRecovery;
  const ac = getAuthVoiceCopy(lang);
  const [storedHash, setStoredHash] = useState<string | null>(() => getStoredLockHash());
  const [recoveryConfig, setRecoveryConfig] = useState<StoredRecoveryConfig | null>(() =>
    getStoredRecoveryConfig()
  );
  const [view, setView] = useState<VaultView>(() => (getStoredLockHash() ? 'unlock' : 'setup'));

  // Setup & reset-code state
  const [generatedCode, setGeneratedCode] = useState<string>(() =>
    getStoredLockHash() ? '' : generateSixDigitCode()
  );
  const [acknowledged, setAcknowledged] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<RecoveryQuestionId | ''>('');
  const [recoverySetupAnswer, setRecoverySetupAnswer] = useState('');

  // Unlock state
  const [enteredCode, setEnteredCode] = useState('');
  const [showForgotDrawer, setShowForgotDrawer] = useState(false);
  const [recoveryAttempt, setRecoveryAttempt] = useState('');
  const [recoveryError, setRecoveryError] = useState<string | null>(null);
  const [verifyingRecovery, setVerifyingRecovery] = useState(false);

  // Shared state
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const handleSetupSubmit = async () => {
    if (!acknowledged || busy) return;
    setBusy(true);
    setError(null);
    try {
      const hash = await sha256Hex(generatedCode);
      storeLockHash(hash);
      setStoredHash(hash);

      // Optional offline recovery question — store SHA-256 hash of trimmed lowercase answer only
      if (selectedQuestion && recoverySetupAnswer.trim().length > 0) {
        const answerHash = await hashRecoveryAnswer(recoverySetupAnswer);
        storeRecoveryConfig(selectedQuestion, answerHash);
        setRecoveryConfig({ questionId: selectedQuestion, answerHash });
      }

      // Wipe plaintext answer from component memory right after hashing
      setRecoverySetupAnswer('');

      window.setTimeout(() => {
        setBusy(false);
        onUnlocked();
      }, 420);
    } catch {
      setError(vr.cryptoError);
      setBusy(false);
    }
  };

  const handleSaveNewCode = async () => {
    if (!acknowledged || busy) return;
    setBusy(true);
    setError(null);
    try {
      const hash = await sha256Hex(generatedCode);
      storeLockHash(hash);
      setStoredHash(hash);
      window.setTimeout(() => {
        setBusy(false);
        onUnlocked();
      }, 420);
    } catch {
      setError(vr.cryptoError);
      setBusy(false);
    }
  };

  const handleUnlockSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!storedHash || busy) return;
    setError(null);
    const cleaned = enteredCode.replace(/\D/g, '').slice(0, 6);
    if (cleaned.length !== 6) {
      setError(copy.lock.wrongCode);
      return;
    }

    setBusy(true);
    const ok = await verifyAccessCode(cleaned, storedHash);
    if (!ok) {
      setBusy(false);
      setError(copy.lock.wrongCode);
      setEnteredCode('');
      return;
    }

    window.setTimeout(() => {
      setBusy(false);
      onUnlocked();
    }, 480);
  };

  const handleVerifyRecovery = async (e: FormEvent) => {
    e.preventDefault();
    if (!recoveryConfig || verifyingRecovery || !recoveryAttempt.trim()) return;
    setRecoveryError(null);
    setVerifyingRecovery(true);

    try {
      const ok = await verifyRecoveryAnswer(recoveryAttempt, recoveryConfig.answerHash);
      setRecoveryAttempt('');
      if (!ok) {
        setVerifyingRecovery(false);
        setRecoveryError(vr.recoveryWrongAnswer);
        return;
      }

      // Verified! Generate a new 6-digit code while keeping IndexedDB profile intact.
      setGeneratedCode(generateSixDigitCode());
      setAcknowledged(false);
      setShowForgotDrawer(false);
      setError(null);
      setVerifyingRecovery(false);
      setView('reset-code');
    } catch {
      setVerifyingRecovery(false);
      setRecoveryError(vr.cryptoError);
    }
  };

  const handleResetVault = async () => {
    setBusy(true);
    await clearAllLocalData();
    setStoredHash(null);
    setRecoveryConfig(null);
    setGeneratedCode(generateSixDigitCode());
    setAcknowledged(false);
    setSelectedQuestion('');
    setRecoverySetupAnswer('');
    setEnteredCode('');
    setRecoveryAttempt('');
    setRecoveryError(null);
    setShowForgotDrawer(false);
    setConfirmingReset(false);
    setError(null);
    setView('setup');
    setBusy(false);
  };

  const headingTitle =
    view === 'phone'
      ? ac.phonePanelTitle
      : view === 'setup'
        ? copy.lock.setupTitle
        : view === 'reset-code'
          ? vr.newCodeTitle
          : copy.lock.unlockTitle;

  const headingSub =
    view === 'phone'
      ? ac.phonePanelSub
      : view === 'setup'
        ? copy.lock.setupSub
        : view === 'reset-code'
          ? vr.newCodeSub
          : copy.lock.unlockSub;

  const returnFromPhoneView: VaultView = storedHash ? 'unlock' : 'setup';

  return (
    <div className="mb-vault-root" role="main" aria-label={headingTitle}>
      <div className="mb-vault-box">
        <div className="mb-vault-brand">
          <CoinLoader size="md" label={copy.brand} />
          <h1 className="brand-serif">{copy.brand}</h1>
          <p className="mb-meta" style={{ margin: 0 }}>
            {copy.tagline}
          </p>
        </div>

        <GlassCard>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {view === 'phone' ? (
              <PhoneAuthPanel
                lang={lang}
                selectedState={selectedState}
                onSignedIn={onPhoneSignedIn}
                onBack={() => setView(returnFromPhoneView)}
              />
            ) : (
              <>
                <div>
                  <h2 style={{ fontSize: '1.35rem' }}>{headingTitle}</h2>
                  <p className="mb-sub">{headingSub}</p>
                </div>

                <div className="mb-inner-box" style={{ display: 'flex', gap: 10, fontSize: 12 }}>
                  <Lock size={15} style={{ color: 'var(--accent2)', flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <span>{copy.lock.notice}</span>
                </div>
              </>
            )}

            {view === 'setup' && (
              <>
                <div
                  className="mb-code-display"
                  aria-label={copy.lock.codeLabel}
                  data-testid="generated-vault-code"
                >
                  {generatedCode}
                </div>

                {/* Optional Offline Recovery Security Question */}
                <div className="mb-inner-box mb-recovery-setup" data-testid="recovery-setup-box">
                  <div className="mb-label" style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                    <KeyRound size={13} aria-hidden="true" />
                    <span>{vr.recoveryOptionalLabel}</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div>
                      <label htmlFor="recovery-question-select" className="mb-meta" style={{ display: 'block', marginBottom: 4 }}>
                        {vr.recoveryQuestionLabel}
                      </label>
                      <select
                        id="recovery-question-select"
                        className="mb-select"
                        value={selectedQuestion}
                        onChange={(e) => {
                          setSelectedQuestion(e.target.value as RecoveryQuestionId | '');
                          if (!e.target.value) setRecoverySetupAnswer('');
                        }}
                      >
                        <option value="">{vr.recoveryNoneOption}</option>
                        {RECOVERY_QUESTION_IDS.map((qId) => (
                          <option key={qId} value={qId}>
                            {vr.recoveryQuestions[qId]}
                          </option>
                        ))}
                      </select>
                    </div>

                    {selectedQuestion && (
                      <div>
                        <label htmlFor="recovery-answer-input" className="mb-meta" style={{ display: 'block', marginBottom: 4 }}>
                          {vr.recoveryAnswerLabel}
                        </label>
                        <input
                          id="recovery-answer-input"
                          type="text"
                          className="mb-input"
                          autoComplete="off"
                          maxLength={80}
                          placeholder={vr.recoveryAnswerPlaceholder}
                          value={recoverySetupAnswer}
                          onChange={(e) => setRecoverySetupAnswer(e.target.value)}
                        />
                        <p className="mb-meta" style={{ margin: '6px 0 0', fontSize: 11 }}>
                          {vr.recoveryPrivacyNote}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <label className="mb-check-row">
                  <input
                    type="checkbox"
                    checked={acknowledged}
                    onChange={(e) => setAcknowledged(e.target.checked)}
                  />
                  <span>{copy.lock.savedConfirm}</span>
                </label>

                {error && <div className="mb-bad-strip" role="alert">{error}</div>}

                <button
                  type="button"
                  className="mb-btn mb-btn-primary"
                  style={{ width: '100%', minHeight: 48 }}
                  disabled={!acknowledged || busy}
                  onClick={handleSetupSubmit}
                >
                  {busy ? (
                    <>
                      <CoinLoader size="xs" label={copy.lock.unlocking} />
                      <span>{copy.lock.unlocking}</span>
                    </>
                  ) : (
                    <span>{copy.lock.enterBtn}</span>
                  )}
                </button>
              </>
            )}

            {view === 'reset-code' && (
              <>
                <div
                  className="mb-code-display"
                  aria-label={copy.lock.codeLabel}
                  data-testid="new-vault-code"
                >
                  {generatedCode}
                </div>

                <label className="mb-check-row">
                  <input
                    type="checkbox"
                    checked={acknowledged}
                    onChange={(e) => setAcknowledged(e.target.checked)}
                  />
                  <span>{vr.newCodeAckLabel}</span>
                </label>

                {error && <div className="mb-bad-strip" role="alert">{error}</div>}

                <button
                  type="button"
                  className="mb-btn mb-btn-primary"
                  style={{ width: '100%', minHeight: 48 }}
                  disabled={!acknowledged || busy}
                  onClick={handleSaveNewCode}
                  data-testid="save-new-code-btn"
                >
                  {busy ? (
                    <>
                      <CoinLoader size="xs" label={copy.lock.unlocking} />
                      <span>{copy.lock.unlocking}</span>
                    </>
                  ) : (
                    <span>{vr.newCodeSaveBtn}</span>
                  )}
                </button>
              </>
            )}

            {view === 'unlock' && (
              <>
                <form onSubmit={handleUnlockSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <label htmlFor="vault-pin-input" className="mb-label">
                      {copy.lock.codeLabel}
                    </label>
                    <input
                      id="vault-pin-input"
                      type="password"
                      inputMode="numeric"
                      pattern="\d{6}"
                      maxLength={6}
                      autoComplete="off"
                      className="mb-code-input"
                      placeholder="••••••"
                      value={enteredCode}
                      onChange={(e) => {
                        setError(null);
                        setEnteredCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                      }}
                    />
                  </div>

                  {error && <div className="mb-bad-strip" role="alert">{error}</div>}

                  <button
                    type="submit"
                    className="mb-btn mb-btn-primary"
                    style={{ width: '100%', minHeight: 48 }}
                    disabled={busy || enteredCode.length !== 6}
                  >
                    {busy ? (
                      <>
                        <CoinLoader size="xs" label={copy.lock.unlocking} />
                        <span>{copy.lock.unlocking}</span>
                      </>
                    ) : (
                      <span>{copy.lock.unlockBtn}</span>
                    )}
                  </button>
                </form>

                {/* Subtle Forgot Code? link button */}
                <div className="mb-forgot-row">
                  <button
                    type="button"
                    className="mb-link-btn"
                    aria-expanded={showForgotDrawer}
                    onClick={() => {
                      setRecoveryError(null);
                      setShowForgotDrawer((prev) => !prev);
                    }}
                    data-testid="forgot-code-btn"
                  >
                    <span>{showForgotDrawer ? vr.hideRecoveryBtn : vr.forgotBtn}</span>
                    {showForgotDrawer ? (
                      <ChevronUp size={13} aria-hidden="true" />
                    ) : (
                      <ChevronDown size={13} aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Offline Recovery & Guest Drawer */}
                {showForgotDrawer && (
                  <div className="mb-recovery-drawer" data-testid="recovery-drawer">
                    <div className="mb-label" style={{ marginBottom: 0 }}>
                      {vr.recoveryDrawerTitle}
                    </div>

                    {/* Option A: Answer Recovery Question */}
                    <div className="mb-recovery-option">
                      <div className="mb-recovery-opt-head">
                        <KeyRound size={14} aria-hidden="true" style={{ color: 'var(--accent2)' }} />
                        <strong>{vr.recoveryAnswerHeading}</strong>
                      </div>

                      {recoveryConfig ? (
                        <form onSubmit={handleVerifyRecovery} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          <p className="mb-meta" style={{ margin: 0 }}>
                            {vr.recoveryAnswerSub}
                          </p>
                          <div className="mb-recovery-q-text">
                            {vr.recoveryQuestions[recoveryConfig.questionId]}
                          </div>
                          <div>
                            <label htmlFor="vault-recovery-attempt" className="mb-meta" style={{ display: 'block', marginBottom: 4 }}>
                              {vr.recoveryAnswerLabel}
                            </label>
                            <input
                              id="vault-recovery-attempt"
                              type="text"
                              className="mb-input"
                              autoComplete="off"
                              placeholder={vr.recoveryAnswerPlaceholder}
                              value={recoveryAttempt}
                              onChange={(e) => {
                                setRecoveryError(null);
                                setRecoveryAttempt(e.target.value);
                              }}
                            />
                          </div>

                          {recoveryError && (
                            <div className="mb-bad-strip" role="alert">
                              {recoveryError}
                            </div>
                          )}

                          <button
                            type="submit"
                            className="mb-btn"
                            disabled={!recoveryAttempt.trim() || verifyingRecovery}
                            data-testid="verify-recovery-btn"
                          >
                            {verifyingRecovery ? vr.recoveryVerifying : vr.recoveryVerifyBtn}
                          </button>
                        </form>
                      ) : (
                        <p className="mb-meta" style={{ margin: 0 }}>
                          {vr.recoveryNoQuestion}
                        </p>
                      )}
                    </div>

                    <div className="mb-or-divider">
                      <span>{vr.orLabel}</span>
                    </div>

                    {/* Option B: Browse Schemes as Guest (Read-Only) */}
                    <div className="mb-recovery-option">
                      <div className="mb-recovery-opt-head">
                        <Eye size={14} aria-hidden="true" style={{ color: 'var(--accent2)' }} />
                        <strong>{vr.guestBtn}</strong>
                      </div>
                      <p className="mb-meta" style={{ margin: 0 }}>
                        {vr.guestDesc}
                      </p>
                      <button
                        type="button"
                        className="mb-btn"
                        style={{ width: '100%' }}
                        onClick={onEnterGuest}
                        data-testid="enter-guest-btn"
                      >
                        <Eye size={14} aria-hidden="true" />
                        <span>{vr.guestBtn}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Clearly separated Reset Local Vault section at bottom */}
                <div className="mb-reset-separator">
                  <span className="mb-meta">{vr.resetSectionLabel}</span>
                  {!confirmingReset ? (
                    <button
                      type="button"
                      className="mb-btn mb-btn-danger"
                      style={{ width: '100%' }}
                      onClick={() => setConfirmingReset(true)}
                      data-testid="reset-vault-btn"
                    >
                      <RotateCcw size={14} aria-hidden="true" />
                      <span>{copy.lock.resetBtn}</span>
                    </button>
                  ) : (
                    <div className="mb-bad-strip" style={{ flexDirection: 'column', gap: 10 }}>
                      <strong>{copy.lock.resetConfirmTitle}</strong>
                      <span>{copy.lock.resetConfirmBody}</span>
                      <div className="mb-btn-group">
                        <button
                          type="button"
                          className="mb-btn mb-btn-danger"
                          onClick={handleResetVault}
                          disabled={busy}
                        >
                          {copy.lock.confirmReset}
                        </button>
                        <button
                          type="button"
                          className="mb-btn mb-btn-ghost"
                          onClick={() => setConfirmingReset(false)}
                        >
                          {copy.lock.cancel}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {(view === 'setup' || view === 'unlock') && (
              <>
                <div className="mb-or-divider">
                  <span>{vr.orLabel}</span>
                </div>
                <div className="mb-auth-quick-actions">
                  <button
                    type="button"
                    className="mb-btn"
                    style={{ width: '100%' }}
                    onClick={() => {
                      setError(null);
                      setView('phone');
                    }}
                    data-testid="open-phone-auth-btn"
                  >
                    <Smartphone size={14} aria-hidden="true" />
                    <span>{ac.phoneSignInBtn}</span>
                  </button>
                  <button
                    type="button"
                    className="mb-btn mb-btn-ghost"
                    style={{ width: '100%' }}
                    onClick={onEnterGuest}
                    data-testid="quick-guest-btn"
                  >
                    <Eye size={14} aria-hidden="true" />
                    <span>{vr.guestBtn}</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

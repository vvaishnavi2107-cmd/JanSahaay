import { useState, type FormEvent } from 'react';
import { Lock, RotateCcw, ShieldCheck } from 'lucide-react';
import { clearAllLocalData } from '../db';
import type { MyBenefitsCopy } from '../data/myBenefitsI18n';
import {
  generateSixDigitCode,
  getStoredLockHash,
  sha256Hex,
  storeLockHash,
  verifyAccessCode,
} from '../engine/vaultAuth';
import { CoinLoader } from './CoinLoader';
import { GlassCard } from './GlassCard';

interface LocalVaultLockProps {
  copy: MyBenefitsCopy;
  onUnlocked: () => void;
}

export function LocalVaultLock({ copy, onUnlocked }: LocalVaultLockProps) {
  const [storedHash, setStoredHash] = useState<string | null>(() => getStoredLockHash());
  const [generatedCode, setGeneratedCode] = useState<string>(() =>
    getStoredLockHash() ? '' : generateSixDigitCode()
  );
  const [acknowledged, setAcknowledged] = useState(false);
  const [enteredCode, setEnteredCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const isFirstTime = !storedHash;

  const handleSetupSubmit = async () => {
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
      }, 480);
    } catch {
      setError('Could not initialize local Web Crypto lock in this browser.');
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
    }, 520);
  };

  const handleResetVault = async () => {
    setBusy(true);
    await clearAllLocalData();
    setStoredHash(null);
    setGeneratedCode(generateSixDigitCode());
    setAcknowledged(false);
    setEnteredCode('');
    setConfirmingReset(false);
    setError(null);
    setBusy(false);
  };

  return (
    <div className="mb-vault-root" role="main" aria-label="Local vault lock">
      <div className="mb-vault-box">
        <div className="mb-vault-brand">
          <span className="mb-brand-mark" aria-hidden="true" style={{ width: 42, height: 42 }}>
            <ShieldCheck size={20} />
          </span>
          <h1 className="brand-serif">{copy.brand}</h1>
          <p className="mb-meta" style={{ margin: 0 }}>
            {copy.tagline}
          </p>
        </div>

        <GlassCard>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <h2 style={{ fontSize: '1.35rem' }}>
                {isFirstTime ? copy.lock.setupTitle : copy.lock.unlockTitle}
              </h2>
              <p className="mb-sub">
                {isFirstTime ? copy.lock.setupSub : copy.lock.unlockSub}
              </p>
            </div>

            <div className="mb-inner-box" style={{ display: 'flex', gap: 10, fontSize: 12 }}>
              <Lock size={15} style={{ color: 'var(--accent2)', flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>{copy.lock.notice}</span>
            </div>

            {isFirstTime ? (
              <>
                <div className="mb-code-display" aria-label="Generated 6-digit access code" data-testid="generated-vault-code">
                  {generatedCode}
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
            ) : (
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

                {!confirmingReset ? (
                  <button
                    type="button"
                    className="mb-btn mb-btn-danger"
                    style={{ width: '100%' }}
                    onClick={() => setConfirmingReset(true)}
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
              </form>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

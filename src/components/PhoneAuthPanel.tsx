import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, Phone, ShieldCheck, Smartphone, WifiOff } from 'lucide-react';
import type { ConfirmationResult } from 'firebase/auth';
import type { LangCode } from '../data/langMeta';
import { getAuthVoiceCopy } from '../data/authVoiceCopy';
import {
  clearRecaptcha,
  isFirebaseConfigured,
  normalizeIndianPhone,
  sendPhoneOtp,
  upsertUserProfileMeta,
  verifyPhoneOtp,
} from '../lib/firebase';
import { setActiveVaultOwner } from '../db';
import { CoinLoader } from './CoinLoader';

interface PhoneAuthPanelProps {
  lang: LangCode;
  selectedState: string;
  onSignedIn: (user: { uid: string; name: string }) => void;
  onBack: () => void;
}

const RECAPTCHA_CONTAINER_ID = 'jansahaay-recaptcha';

export function PhoneAuthPanel({
  lang,
  selectedState,
  onSignedIn,
  onBack,
}: PhoneAuthPanelProps) {
  const c = getAuthVoiceCopy(lang);
  const [fullName, setFullName] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator === 'undefined' ? true : navigator.onLine
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      clearRecaptcha();
    };
  }, []);

  const canSend = isFirebaseConfigured && isOnline && !busy;

  const handleSendOtp = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSend) return;
    setError(null);
    setInfo(null);

    const trimmedName = fullName.trim();
    if (trimmedName.length < 2) {
      setError(c.invalidName);
      return;
    }

    const phoneE164 = normalizeIndianPhone(phoneInput);
    if (!phoneE164) {
      setError(c.invalidPhone);
      return;
    }

    setBusy(true);
    try {
      const result = await sendPhoneOtp(phoneE164, RECAPTCHA_CONTAINER_ID);
      setConfirmation(result);
      setOtpInput('');
      setInfo(c.otpSentNote);
    } catch {
      setError(c.authFailed);
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();
    if (!confirmation || busy) return;
    setError(null);
    setInfo(null);

    const cleanedOtp = otpInput.replace(/\D/g, '').slice(0, 6);
    if (cleanedOtp.length !== 6) {
      setError(c.invalidOtp);
      return;
    }

    const phoneE164 = normalizeIndianPhone(phoneInput);
    if (!phoneE164) {
      setError(c.invalidPhone);
      return;
    }

    setBusy(true);
    try {
      const user = await verifyPhoneOtp(confirmation, cleanedOtp);
      const safeName = fullName.trim().slice(0, 80) || 'Citizen';

      // Bind local IndexedDB vault to this authenticated user's UID before loading/entering
      setActiveVaultOwner(`uid:${user.uid}`);

      try {
        await upsertUserProfileMeta({
          uid: user.uid,
          name: safeName,
          phoneE164,
          state: selectedState,
          lang,
        });
      } catch {
        // Non-blocking if Firestore rules restrict metadata writes temporarily
      }

      // Never keep raw phone/OTP in memory once verified
      setOtpInput('');
      setPhoneInput('');
      onSignedIn({ uid: user.uid, name: safeName });
    } catch {
      setError(c.authFailed);
    } finally {
      setBusy(false);
    }
  };

  const handleChangeNumber = () => {
    clearRecaptcha();
    setConfirmation(null);
    setOtpInput('');
    setError(null);
    setInfo(null);
  };

  return (
    <div className="mb-phone-panel" data-testid="phone-auth-panel">
      <div className="mb-phone-head">
        <div className="mb-btn-group">
          <Smartphone size={16} style={{ color: 'var(--accent2)' }} aria-hidden="true" />
          <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{c.phonePanelTitle}</h3>
        </div>
        <button
          type="button"
          className="mb-btn mb-btn-ghost"
          onClick={onBack}
          style={{ minHeight: 34, padding: '0 10px', fontSize: 11.5 }}
          data-testid="phone-auth-back-btn"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>{c.backToVaultBtn}</span>
        </button>
      </div>

      <p className="mb-sub" style={{ margin: 0 }}>
        {c.phonePanelSub}
      </p>

      {!isFirebaseConfigured && (
        <div className="mb-warn-strip" role="status" data-testid="phone-auth-unconfigured">
          <WifiOff size={14} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <span>{c.unconfiguredNote}</span>
        </div>
      )}

      {isFirebaseConfigured && !isOnline && (
        <div className="mb-warn-strip" role="status" data-testid="phone-auth-offline">
          <WifiOff size={14} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <span>{c.offlineNote}</span>
        </div>
      )}

      {!confirmation ? (
        <form onSubmit={handleSendOtp} className="mb-phone-form">
          <div>
            <label htmlFor="js-phone-name" className="mb-label">
              {c.fullNameLabel}
            </label>
            <input
              id="js-phone-name"
              type="text"
              className="mb-input"
              maxLength={80}
              autoComplete="name"
              placeholder={c.fullNamePlaceholder}
              value={fullName}
              onChange={(e) => {
                setError(null);
                setFullName(e.target.value);
              }}
              disabled={!isFirebaseConfigured || !isOnline || busy}
            />
          </div>

          <div>
            <label htmlFor="js-phone-number" className="mb-label">
              {c.phoneLabel}
            </label>
            <div className="mb-phone-prefix-wrap">
              <span className="mb-phone-prefix" aria-hidden="true">
                +91
              </span>
              <input
                id="js-phone-number"
                type="tel"
                inputMode="numeric"
                className="mb-input mb-phone-input"
                maxLength={14}
                autoComplete="tel-national"
                placeholder={c.phonePlaceholder}
                value={phoneInput}
                onChange={(e) => {
                  setError(null);
                  setPhoneInput(e.target.value.replace(/[^\d\s-]/g, '').slice(0, 14));
                }}
                disabled={!isFirebaseConfigured || !isOnline || busy}
              />
            </div>
          </div>

          {error && (
            <div className="mb-bad-strip" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="mb-btn mb-btn-primary"
            style={{ width: '100%', minHeight: 46 }}
            disabled={!canSend}
            data-testid="send-otp-btn"
          >
            {busy ? (
              <>
                <CoinLoader size="xs" label={c.sendingOtp} />
                <span>{c.sendingOtp}</span>
              </>
            ) : (
              <>
                <Phone size={14} aria-hidden="true" />
                <span>{c.sendOtpBtn}</span>
              </>
            )}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="mb-phone-form">
          {info && (
            <div className="mb-good-strip" role="status">
              <ShieldCheck size={14} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>{info}</span>
            </div>
          )}

          <div>
            <label htmlFor="js-otp-code" className="mb-label">
              {c.otpLabel}
            </label>
            <input
              id="js-otp-code"
              type="text"
              inputMode="numeric"
              pattern="\d{6}"
              maxLength={6}
              autoComplete="one-time-code"
              className="mb-code-input"
              placeholder={c.otpPlaceholder}
              value={otpInput}
              onChange={(e) => {
                setError(null);
                setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6));
              }}
              disabled={busy}
            />
          </div>

          {error && (
            <div className="mb-bad-strip" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="mb-btn mb-btn-primary"
            style={{ width: '100%', minHeight: 46 }}
            disabled={busy || otpInput.length !== 6}
            data-testid="verify-otp-btn"
          >
            {busy ? (
              <>
                <CoinLoader size="xs" label={c.verifyingOtp} />
                <span>{c.verifyingOtp}</span>
              </>
            ) : (
              <span>{c.verifyBtn}</span>
            )}
          </button>

          <button
            type="button"
            className="mb-btn mb-btn-ghost"
            style={{ width: '100%' }}
            onClick={handleChangeNumber}
            disabled={busy}
          >
            {c.changeNumberBtn}
          </button>
        </form>
      )}

      <div id={RECAPTCHA_CONTAINER_ID} aria-hidden="true" />

      <div className="mb-inner-box" style={{ display: 'flex', gap: 8, fontSize: 11.5 }}>
        <ShieldCheck
          size={14}
          style={{ color: 'var(--accent2)', flexShrink: 0, marginTop: 2 }}
          aria-hidden="true"
        />
        <span className="mb-meta" style={{ margin: 0 }}>
          {c.privacyNote}
        </span>
      </div>
    </div>
  );
}

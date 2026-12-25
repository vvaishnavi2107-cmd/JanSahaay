import { useEffect, useState, type FormEvent } from 'react';
import { Phone, ShieldCheck, Smartphone, UserCheck, WifiOff } from 'lucide-react';
import type { ConfirmationResult } from 'firebase/auth';
import type { LangCode } from '../data/langMeta';
import { getAuthVoiceCopy } from '../data/authVoiceCopy';
import {
  clearRecaptcha,
  createOrResolvePhoneProfile,
  formatExistingPhoneNotice,
  getVaultOwnerKeyForPhone,
  hashPhoneNumber,
  isFirebaseConfigured,
  lookupPhoneProfile,
  normalizeIndianPhone,
  sendPhoneOtp,
  touchPhoneProfileLogin,
  verifyPhoneOtp,
  type VerifiedPhoneProfile,
} from '../lib/firebase';
import { setActiveVaultOwner } from '../db';
import { CoinLoader } from './CoinLoader';

export interface SignedInPhonePayload {
  profile: VerifiedPhoneProfile;
  notice?: string;
}

interface PhoneAuthPanelProps {
  lang: LangCode;
  selectedState: string;
  onSignedIn: (payload: SignedInPhonePayload) => void;
}

type AuthStep = 'phone' | 'otp' | 'name';

const RECAPTCHA_CONTAINER_ID = 'jansahaay-recaptcha';

export function PhoneAuthPanel({
  lang,
  selectedState,
  onSignedIn,
}: PhoneAuthPanelProps) {
  const c = getAuthVoiceCopy(lang);
  const [step, setStep] = useState<AuthStep>('phone');
  const [phoneInput, setPhoneInput] = useState('');
  const [verifiedPhoneE164, setVerifiedPhoneE164] = useState('');
  const [verifiedUid, setVerifiedUid] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [fullName, setFullName] = useState('');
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
      setStep('otp');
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

    setBusy(true);
    try {
      const user = await verifyPhoneOtp(confirmation, cleanedOtp);
      const rawPhone = user.phoneNumber || phoneInput;
      const phoneE164 = normalizeIndianPhone(rawPhone);
      if (!phoneE164) {
        setError(c.invalidPhone);
        setBusy(false);
        return;
      }

      const phoneHash = await hashPhoneNumber(phoneE164);

      // Strict uniqueness check against users/{phoneHash}
      const existing = await lookupPhoneProfile(phoneHash);
      if (existing) {
        if (existing.uid === user.uid) {
          void touchPhoneProfileLogin(phoneHash, user.uid);
        }
        // Bind isolated on-device vault strictly to phoneHash
        setActiveVaultOwner(getVaultOwnerKeyForPhone(phoneHash));
        // Clear raw phone/OTP from component memory immediately
        setOtpInput('');
        setPhoneInput('');
        onSignedIn({
          profile: existing,
          notice: formatExistingPhoneNotice(existing.name),
        });
        return;
      }

      // First-time verified phone number: collect Full Name before creating users/{phoneHash}
      setVerifiedPhoneE164(phoneE164);
      setVerifiedUid(user.uid);
      setOtpInput('');
      setPhoneInput('');
      setStep('name');
      setInfo(c.completeProfileSub);
    } catch {
      setError(c.authFailed);
    } finally {
      setBusy(false);
    }
  };

  const handleCreateProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (busy || !verifiedPhoneE164 || !verifiedUid) return;
    setError(null);

    const trimmedName = fullName.trim();
    if (trimmedName.length < 2) {
      setError(c.invalidName);
      return;
    }

    setBusy(true);
    try {
      const resolution = await createOrResolvePhoneProfile({
        uid: verifiedUid,
        name: trimmedName,
        phoneE164: verifiedPhoneE164,
        state: selectedState,
        lang,
      });

      setActiveVaultOwner(getVaultOwnerKeyForPhone(resolution.profile.phoneHash));
      setVerifiedPhoneE164('');
      setFullName('');

      if (resolution.status === 'existing') {
        onSignedIn({
          profile: resolution.profile,
          notice: resolution.notice,
        });
      } else {
        onSignedIn({ profile: resolution.profile });
      }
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
    setVerifiedPhoneE164('');
    setVerifiedUid('');
    setError(null);
    setInfo(null);
    setStep('phone');
  };

  return (
    <div className="mb-phone-panel" data-testid="phone-auth-panel">
      <div className="mb-phone-head">
        <div className="mb-btn-group">
          <Smartphone size={16} style={{ color: 'var(--accent2)' }} aria-hidden="true" />
          <h2 style={{ fontSize: '1.25rem', margin: 0 }}>
            {step === 'name' ? c.completeProfileTitle : c.mandatoryTitle}
          </h2>
        </div>
        <span className="mb-unique-badge" data-testid="unique-rule-badge">
          <ShieldCheck size={12} aria-hidden="true" />
          <span>{c.mandatoryBadge}</span>
        </span>
      </div>

      <p className="mb-sub" style={{ margin: 0 }}>
        {step === 'name' ? c.completeProfileSub : c.mandatorySub}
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

      {step === 'phone' && (
        <form onSubmit={handleSendOtp} className="mb-phone-form">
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
            style={{ width: '100%', minHeight: 48 }}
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
      )}

      {step === 'otp' && (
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
            style={{ width: '100%', minHeight: 48 }}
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

      {step === 'name' && (
        <form onSubmit={handleCreateProfile} className="mb-phone-form" data-testid="complete-profile-form">
          {info && (
            <div className="mb-good-strip" role="status">
              <UserCheck size={14} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>{info}</span>
            </div>
          )}

          <div>
            <label htmlFor="js-full-name" className="mb-label">
              {c.fullNameLabel}
            </label>
            <input
              id="js-full-name"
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
              disabled={busy}
              required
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
            style={{ width: '100%', minHeight: 48 }}
            disabled={busy || fullName.trim().length < 2}
            data-testid="create-unique-profile-btn"
          >
            {busy ? (
              <>
                <CoinLoader size="xs" label={c.creatingProfile} />
                <span>{c.creatingProfile}</span>
              </>
            ) : (
              <>
                <UserCheck size={14} aria-hidden="true" />
                <span>{c.createProfileBtn}</span>
              </>
            )}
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

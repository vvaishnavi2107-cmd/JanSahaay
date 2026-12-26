import { useEffect, useState, type FormEvent } from 'react';
import { Mail, Phone, ShieldCheck, Smartphone, UserCheck, WifiOff } from 'lucide-react';
import type { ConfirmationResult } from 'firebase/auth';
import type { LangCode } from '../data/langMeta';
import type { CivicLang } from '../data/civicSchemes';
import { getAuthVoiceCopy } from '../data/authVoiceCopy';
import { getEmailAuthCopy } from '../data/emailAuthI18n';
import {
  clearRecaptcha,
  createAccountWithEmail,
  createOrResolvePhoneProfile,
  formatExistingPhoneNotice,
  getFriendlyAuthError,
  getVaultOwnerKeyForEmail,
  getVaultOwnerKeyForPhone,
  hashEmailAddress,
  hashPhoneNumber,
  isFirebaseConfigured,
  lookupPhoneProfile,
  normalizeIndianPhone,
  sendEmailPasswordReset,
  sendPhoneOtp,
  signInWithEmail,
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
  civicLang?: CivicLang;
  selectedState: string;
  onSignedIn: (payload: SignedInPhonePayload) => void;
}

type AuthMethod = 'phone' | 'email';
type AuthStep = 'phone' | 'otp' | 'name';
type EmailMode = 'signin' | 'signup' | 'reset';

const RECAPTCHA_CONTAINER_ID = 'jansahaay-recaptcha';

export function PhoneAuthPanel({
  lang,
  civicLang,
  selectedState,
  onSignedIn,
}: PhoneAuthPanelProps) {
  const effectiveCivicLang: CivicLang =
    civicLang ??
    ((lang === 'en' || lang === 'hi' || lang === 'kn' || lang === 'ta' || lang === 'te' || lang === 'mr' || lang === 'bn'
      ? lang
      : 'en') as CivicLang);
  const c = getAuthVoiceCopy(lang);
  const ec = getEmailAuthCopy(effectiveCivicLang);
  const [authMethod, setAuthMethod] = useState<AuthMethod>('phone');
  const [emailMode, setEmailMode] = useState<EmailMode>('signin');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [emailFullName, setEmailFullName] = useState('');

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
      clearRecaptcha(RECAPTCHA_CONTAINER_ID);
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
    } catch (err) {
      setError(getFriendlyAuthError(err, c.authFailed));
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
    } catch (err) {
      setError(getFriendlyAuthError(err, c.authFailed));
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
    } catch (err) {
      setError(getFriendlyAuthError(err, c.authFailed));
    } finally {
      setBusy(false);
    }
  };

  const handleChangeNumber = () => {
    clearRecaptcha(RECAPTCHA_CONTAINER_ID);
    setConfirmation(null);
    setOtpInput('');
    setVerifiedPhoneE164('');
    setVerifiedUid('');
    setError(null);
    setInfo(null);
    setStep('phone');
  };

  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSend) return;
    setError(null);
    setInfo(null);

    const email = emailInput.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(ec.invalidEmail);
      return;
    }

    if (emailMode === 'reset') {
      setBusy(true);
      try {
        await sendEmailPasswordReset(email);
        setInfo(ec.resetSentNote);
      } catch (err) {
        setError(getFriendlyAuthError(err, ec.authFailed));
      } finally {
        setBusy(false);
      }
      return;
    }

    if (passwordInput.length < 6) {
      setError(ec.invalidPassword);
      return;
    }

    if (emailMode === 'signup' && emailFullName.trim().length < 2) {
      setError(ec.invalidName);
      return;
    }

    setBusy(true);
    try {
      const user =
        emailMode === 'signup'
          ? await createAccountWithEmail(email, passwordInput, emailFullName)
          : await signInWithEmail(email, passwordInput);
      const emailHash = await hashEmailAddress(user.email || email);
      setActiveVaultOwner(getVaultOwnerKeyForEmail(emailHash));
      const resolvedName =
        user.displayName?.trim() ||
        emailFullName.trim() ||
        (user.email || email).split('@')[0] ||
        'Citizen';
      setPasswordInput('');
      onSignedIn({
        profile: {
          uid: user.uid,
          name: resolvedName,
          phoneHash: emailHash,
          state: selectedState,
          lang: effectiveCivicLang,
        },
      });
    } catch (err) {
      setError(getFriendlyAuthError(err, ec.authFailed));
    } finally {
      setBusy(false);
    }
  };

  const switchMethod = (next: AuthMethod) => {
    if (next === authMethod) return;
    setAuthMethod(next);
    setError(null);
    setInfo(null);
  };

  const headingText =
    authMethod === 'phone'
      ? step === 'name'
        ? c.completeProfileTitle
        : c.mandatoryTitle
      : emailMode === 'signup'
        ? ec.emailTitleCreate
        : emailMode === 'reset'
          ? ec.emailTitleReset
          : ec.emailTitleSignIn;

  const subText =
    authMethod === 'phone'
      ? step === 'name'
        ? c.completeProfileSub
        : c.mandatorySub
      : emailMode === 'signup'
        ? ec.emailSubCreate
        : emailMode === 'reset'
          ? ec.emailSubReset
          : ec.emailSubSignIn;

  return (
    <div className="mb-phone-panel" data-testid="phone-auth-panel">
      {/* Phone (+91) / Email segmented toggle */}
      <div
        role="tablist"
        aria-label="Sign-in method"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 4,
          padding: 4,
          borderRadius: 10,
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid var(--divider, rgba(255,255,255,0.1))',
        }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={authMethod === 'phone'}
          className="cv-btn cv-btn-sm"
          style={{
            justifyContent: 'center',
            minHeight: 36,
            border: 'none',
            background: authMethod === 'phone' ? 'var(--accent)' : 'transparent',
            color: authMethod === 'phone' ? 'var(--on-accent)' : 'var(--muted)',
            transition: 'none',
          }}
          onClick={() => switchMethod('phone')}
          data-testid="auth-tab-phone"
        >
          <Phone size={13} aria-hidden="true" />
          <span>{ec.tabPhone}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={authMethod === 'email'}
          className="cv-btn cv-btn-sm"
          style={{
            justifyContent: 'center',
            minHeight: 36,
            border: 'none',
            background: authMethod === 'email' ? 'var(--accent)' : 'transparent',
            color: authMethod === 'email' ? 'var(--on-accent)' : 'var(--muted)',
            transition: 'none',
          }}
          onClick={() => switchMethod('email')}
          data-testid="auth-tab-email"
        >
          <Mail size={13} aria-hidden="true" />
          <span>{ec.tabEmail}</span>
        </button>
      </div>

      <div className="mb-phone-head">
        <div className="mb-btn-group">
          {authMethod === 'phone' ? (
            <Smartphone size={16} style={{ color: 'var(--accent2)' }} aria-hidden="true" />
          ) : (
            <Mail size={16} style={{ color: 'var(--accent2)' }} aria-hidden="true" />
          )}
          <h2 style={{ fontSize: '1.25rem', margin: 0 }}>{headingText}</h2>
        </div>
        {authMethod === 'phone' && (
          <span className="mb-unique-badge" data-testid="unique-rule-badge">
            <ShieldCheck size={12} aria-hidden="true" />
            <span>{c.mandatoryBadge}</span>
          </span>
        )}
      </div>

      <p className="mb-sub" style={{ margin: 0 }}>
        {subText}
      </p>

      {!isFirebaseConfigured && (
        <div className="mb-warn-strip" role="status" data-testid="phone-auth-unconfigured">
          <WifiOff size={14} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <span>{authMethod === 'phone' ? c.unconfiguredNote : ec.unconfiguredEmailNote}</span>
        </div>
      )}

      {isFirebaseConfigured && !isOnline && (
        <div className="mb-warn-strip" role="status" data-testid="phone-auth-offline">
          <WifiOff size={14} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <span>{authMethod === 'phone' ? c.offlineNote : ec.offlineEmailNote}</span>
        </div>
      )}

      {authMethod === 'email' && (
        <form onSubmit={handleEmailSubmit} className="mb-phone-form" data-testid="email-auth-form">
          {info && (
            <div className="mb-good-strip" role="status" data-testid="email-auth-info">
              <ShieldCheck size={14} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>{info}</span>
            </div>
          )}

          {emailMode === 'signup' && (
            <div>
              <label htmlFor="js-email-name" className="mb-label">
                {ec.fullNameLabel}
              </label>
              <input
                id="js-email-name"
                type="text"
                className="mb-input"
                maxLength={80}
                autoComplete="name"
                placeholder={ec.fullNamePlaceholder}
                value={emailFullName}
                onChange={(e) => {
                  setError(null);
                  setEmailFullName(e.target.value);
                }}
                disabled={!isFirebaseConfigured || !isOnline || busy}
              />
            </div>
          )}

          <div>
            <label htmlFor="js-email-address" className="mb-label">
              {ec.emailLabel}
            </label>
            <input
              id="js-email-address"
              type="email"
              className="mb-input"
              autoComplete="email"
              placeholder={ec.emailPlaceholder}
              value={emailInput}
              onChange={(e) => {
                setError(null);
                setEmailInput(e.target.value);
              }}
              disabled={!isFirebaseConfigured || !isOnline || busy}
              data-testid="email-input"
            />
          </div>

          {emailMode !== 'reset' && (
            <div>
              <label htmlFor="js-email-password" className="mb-label">
                {ec.passwordLabel}
              </label>
              <input
                id="js-email-password"
                type="password"
                className="mb-input"
                autoComplete={emailMode === 'signup' ? 'new-password' : 'current-password'}
                placeholder={ec.passwordPlaceholder}
                value={passwordInput}
                onChange={(e) => {
                  setError(null);
                  setPasswordInput(e.target.value);
                }}
                disabled={!isFirebaseConfigured || !isOnline || busy}
                data-testid="password-input"
              />
            </div>
          )}

          {error && (
            <div className="mb-bad-strip" role="alert" data-testid="email-auth-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="mb-btn mb-btn-primary"
            style={{ width: '100%', minHeight: 48 }}
            disabled={!canSend}
            data-testid="email-submit-btn"
          >
            {busy ? (
              <>
                <CoinLoader
                  size="xs"
                  label={
                    emailMode === 'signup'
                      ? ec.creatingAccount
                      : emailMode === 'reset'
                        ? ec.sendingReset
                        : ec.signingIn
                  }
                />
                <span>
                  {emailMode === 'signup'
                    ? ec.creatingAccount
                    : emailMode === 'reset'
                      ? ec.sendingReset
                      : ec.signingIn}
                </span>
              </>
            ) : (
              <>
                <Mail size={14} aria-hidden="true" />
                <span>
                  {emailMode === 'signup'
                    ? ec.createAccountBtn
                    : emailMode === 'reset'
                      ? ec.sendResetBtn
                      : ec.signInBtn}
                </span>
              </>
            )}
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 2 }}>
            {emailMode === 'signin' && (
              <>
                <button
                  type="button"
                  className="mb-btn mb-btn-ghost"
                  style={{ width: '100%', fontSize: 12.5 }}
                  onClick={() => {
                    setEmailMode('reset');
                    setError(null);
                    setInfo(null);
                  }}
                  data-testid="email-forgot-btn"
                >
                  {ec.forgotPasswordLink}
                </button>
                <button
                  type="button"
                  className="mb-btn mb-btn-ghost"
                  style={{ width: '100%', fontSize: 12.5 }}
                  onClick={() => {
                    setEmailMode('signup');
                    setError(null);
                    setInfo(null);
                  }}
                  data-testid="email-switch-signup"
                >
                  {ec.switchToCreateLink}
                </button>
              </>
            )}
            {emailMode === 'signup' && (
              <button
                type="button"
                className="mb-btn mb-btn-ghost"
                style={{ width: '100%', fontSize: 12.5 }}
                onClick={() => {
                  setEmailMode('signin');
                  setError(null);
                  setInfo(null);
                }}
                data-testid="email-switch-signin"
              >
                {ec.switchToSignInLink}
              </button>
            )}
            {emailMode === 'reset' && (
              <button
                type="button"
                className="mb-btn mb-btn-ghost"
                style={{ width: '100%', fontSize: 12.5 }}
                onClick={() => {
                  setEmailMode('signin');
                  setError(null);
                  setInfo(null);
                }}
                data-testid="email-back-signin"
              >
                {ec.backToSignInLink}
              </button>
            )}
          </div>
        </form>
      )}

      {authMethod === 'phone' && step === 'phone' && (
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

      {authMethod === 'phone' && step === 'otp' && (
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

      {authMethod === 'phone' && step === 'name' && (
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

      <p className="mb-meta" style={{ margin: 0, textAlign: 'center', fontSize: 11 }}>
        {c.privacyNote}
      </p>
    </div>
  );
}

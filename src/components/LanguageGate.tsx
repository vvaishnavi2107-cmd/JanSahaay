import { useEffect, useState } from 'react';
import { LocateFixed, Lock, MapPin, X } from 'lucide-react';
import { LANG_OPTIONS, type LangCode } from '../data/langMeta';
import { INDIAN_STATES_UTS } from '../data/myBenefitsI18n';
import { getCopy } from '../i18n';
import {
  getDefaultLangForState,
  matchLocationFromCoords,
  type LocationMatchResult,
} from '../utils/locationMatch';
import { CoinLoader } from './CoinLoader';

type GateStep = 'permission' | 'locating' | 'manual';

interface LanguageGateProps {
  mode: 'first-load' | 'reopen';
  initialStep?: 'permission' | 'manual';
  currentLang: LangCode;
  currentState: string;
  onConfirmSelection: (selection: {
    lang: LangCode;
    state: string;
    detected?: LocationMatchResult;
  }) => void;
  onClose?: () => void;
}

export function LanguageGate({
  mode,
  initialStep = 'permission',
  currentLang,
  currentState,
  onConfirmSelection,
  onClose,
}: LanguageGateProps) {
  const [step, setStep] = useState<GateStep>(initialStep);
  const [draftLang, setDraftLang] = useState<LangCode>(currentLang);
  const [draftState, setDraftState] = useState<string>(
    INDIAN_STATES_UTS.includes(currentState) ? currentState : 'Karnataka'
  );
  const [langTouched, setLangTouched] = useState(mode === 'reopen');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [detectedBadge, setDetectedBadge] = useState<string | null>(null);

  // Immediately localize every label, placeholder, option, and button inside the gate
  const copy = getCopy(draftLang);
  const g = copy.locationGate;

  useEffect(() => {
    setStep(initialStep);
    setDraftLang(currentLang);
    setDraftState(INDIAN_STATES_UTS.includes(currentState) ? currentState : 'Karnataka');
    setStatusMessage(null);
    setDetectedBadge(null);
  }, [initialStep, mode, currentLang, currentState]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mode === 'reopen' && onClose) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mode, onClose]);

  const handleAllowLocation = () => {
    setStatusMessage(null);
    setDetectedBadge(null);

    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setStatusMessage(g.fallbackUnavailable);
      setStep('manual');
      return;
    }

    setStep('locating');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // Coordinates are processed strictly in memory and discarded immediately.
        const match = matchLocationFromCoords(
          position.coords.latitude,
          position.coords.longitude
        );
        if (mode === 'first-load' && match.matched) {
          onConfirmSelection({
            lang: match.lang,
            state: match.state,
            detected: match,
          });
          return;
        }
        setDraftLang(match.lang);
        setDraftState(match.state);
        setLangTouched(true);
        const matchedCopy = getCopy(match.lang).locationGate;
        if (match.matched) {
          setDetectedBadge(`${matchedCopy.detectedPrefix} ${match.state}`);
        } else {
          setStatusMessage(matchedCopy.fallbackUnavailable);
        }
        setStep('manual');
      },
      (err) => {
        const msg = (err.message || '').toLowerCase();
        if (msg.includes('permissions policy') || msg.includes('feature policy')) {
          setStatusMessage(g.fallbackFrame);
        } else if (err.code === err.PERMISSION_DENIED) {
          setStatusMessage(g.fallbackDenied);
        } else if (err.code === err.TIMEOUT) {
          setStatusMessage(g.fallbackTimeout);
        } else {
          setStatusMessage(g.fallbackUnavailable);
        }
        setStep('manual');
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 600000,
      }
    );
  };

  const handleStateChange = (nextState: string) => {
    setDraftState(nextState);
    if (!langTouched) {
      setDraftLang(getDefaultLangForState(nextState));
    }
  };

  const handleConfirm = () => {
    onConfirmSelection({
      lang: draftLang,
      state: draftState,
    });
  };

  return (
    <div
      className="gate-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-gate-title"
      data-testid="location-gate"
    >
      <div className="gate-shell gate-shell-compact">
        {mode === 'first-load' && (
          <div className="gate-brand-row">
            <span className="brand">{copy.brand}</span>
            <span className="meta-line" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Lock size={12} aria-hidden="true" />
              <span>{g.onDeviceBadge}</span>
            </span>
          </div>
        )}

        <div className="gate-card">
          <div className="gate-header">
            <div>
              <div className="gate-kicker">{g.kicker}</div>
              <h2 id="lang-gate-title">{g.title}</h2>
            </div>

            {mode === 'reopen' && onClose && (
              <button
                type="button"
                className="mb-btn mb-btn-ghost"
                onClick={onClose}
                aria-label={g.closeAria}
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          {step === 'permission' && (
            <>
              <p className="gate-body">{g.question}</p>

              <div className="gate-privacy-box">
                <MapPin size={15} aria-hidden="true" style={{ color: 'var(--accent2)', flexShrink: 0, marginTop: 2 }} />
                <span>{g.privacyNote}</span>
              </div>

              <div className="gate-actions">
                <button
                  type="button"
                  className="mb-btn mb-btn-primary"
                  style={{ minHeight: 46 }}
                  onClick={handleAllowLocation}
                  data-testid="allow-location-btn"
                >
                  <LocateFixed size={15} aria-hidden="true" />
                  <span>{g.allowBtn}</span>
                </button>
                <button
                  type="button"
                  className="mb-btn"
                  style={{ minHeight: 46 }}
                  onClick={() => {
                    setStatusMessage(null);
                    setStep('manual');
                  }}
                  data-testid="choose-manually-btn"
                >
                  <span>{g.chooseManuallyBtn}</span>
                </button>
              </div>
            </>
          )}

          {step === 'locating' && (
            <div className="gate-locating" role="status" aria-live="polite">
              <CoinLoader size="sm" label={g.locatingTitle} />
              <div style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontWeight: 600, color: 'var(--fg)', fontSize: 13 }}>
                  {g.locatingTitle}
                </div>
                <div className="meta-line" style={{ marginTop: 3 }}>
                  {g.locatingSub}
                </div>
              </div>
              <button
                type="button"
                className="mb-btn mb-btn-ghost"
                onClick={() => {
                  setStatusMessage(null);
                  setStep('manual');
                }}
              >
                <span>{g.chooseManuallyBtn}</span>
              </button>
            </div>
          )}

          {step === 'manual' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {statusMessage && (
                <div className="mb-warn-strip" role="status" data-testid="location-fallback-note">
                  <span>{statusMessage}</span>
                </div>
              )}

              {detectedBadge && (
                <div className="mb-good-strip" role="status">
                  <MapPin size={14} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{detectedBadge}</span>
                </div>
              )}

              <div className="mb-form-grid">
                <div>
                  <label htmlFor="gate-lang-select" className="mb-label">
                    {g.langLabel}
                  </label>
                  <select
                    id="gate-lang-select"
                    className="mb-select"
                    value={draftLang}
                    onChange={(e) => {
                      setLangTouched(true);
                      setDraftLang(e.target.value as LangCode);
                    }}
                  >
                    {LANG_OPTIONS.map((opt) => (
                      <option key={opt.code} value={opt.code}>
                        {opt.nativeLabel} — {opt.englishName} ({opt.shortTag})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="gate-state-select" className="mb-label">
                    {g.stateLabel}
                  </label>
                  <select
                    id="gate-state-select"
                    className="mb-select"
                    value={draftState}
                    onChange={(e) => handleStateChange(e.target.value)}
                  >
                    {INDIAN_STATES_UTS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="gate-privacy-box" style={{ marginTop: 0 }}>
                <Lock size={13} aria-hidden="true" style={{ color: 'var(--accent2)', flexShrink: 0, marginTop: 2 }} />
                <span>{g.manualHint}</span>
              </div>

              <div className="mb-action-row">
                <button
                  type="button"
                  className="mb-btn mb-btn-ghost"
                  onClick={handleAllowLocation}
                >
                  <LocateFixed size={13} aria-hidden="true" />
                  <span>{g.retryAutoBtn}</span>
                </button>

                <button
                  type="button"
                  className="mb-btn mb-btn-primary"
                  onClick={handleConfirm}
                  data-testid="location-continue-btn"
                >
                  <span>{g.continueBtn}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

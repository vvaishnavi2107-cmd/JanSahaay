import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import type { AppCopy } from '../i18n';
import { SPLASH_TIMELINE } from '../engine/splashConfig';
import { CoinLoader } from './CoinLoader';

interface SplashScreenProps {
  copy: AppCopy;
  onEnter: () => void;
  onOpenLanguagePicker: () => void;
  onSkip: () => void;
}

type SplashStage = 'opening' | 'reveal';

const OPENING_BEAT_MS = 2300;

export function SplashScreen({
  copy,
  onEnter,
  onOpenLanguagePicker,
  onSkip,
}: SplashScreenProps) {
  // Always play the intro sequence on every fresh load. Users can tap Skip anytime.
  const [stage, setStage] = useState<SplashStage>('opening');
  const [coinMounted, setCoinMounted] = useState(true);
  const [unlocking, setUnlocking] = useState(false);
  const [unlockTarget, setUnlockTarget] = useState<'app' | 'lang' | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const unmountTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const revealTimer = window.setTimeout(() => {
      setStage('reveal');
      unmountTimerRef.current = window.setTimeout(() => {
        setCoinMounted(false);
      }, 420);
    }, OPENING_BEAT_MS);

    return () => {
      window.clearTimeout(revealTimer);
      if (unmountTimerRef.current !== null) {
        window.clearTimeout(unmountTimerRef.current);
      }
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const handleEnterClick = (target: 'app' | 'lang') => {
    if (unlocking) return;
    setUnlocking(true);
    setUnlockTarget(target);
    transitionTimerRef.current = window.setTimeout(() => {
      if (target === 'lang') onOpenLanguagePicker();
      else onEnter();
    }, SPLASH_TIMELINE.enterTransitionMs);
  };

  const isRevealed = stage === 'reveal';

  return (
    <div
      className={`splash-root stage-${stage}`}
      data-testid="splash-screen"
      data-stage={stage}
      role="region"
      aria-label="JanSahaay opening animation"
    >
      {/* Subtle Top-Right Skip Control */}
      {!isRevealed && !unlocking && (
        <button
          type="button"
          className="splash-skip-btn"
          onClick={onSkip}
          aria-label={copy.splash.skip}
          data-testid="splash-skip-btn"
        >
          {copy.splash.skip}
        </button>
      )}

      {/* Full-Screen Wireframe Hands Artwork + Pulsing Golden Aura */}
      <div className="splash-stage" aria-hidden="true">
        <div className={`splash-aura ${isRevealed ? 'is-dimmed' : ''}`} />
        <div className={`splash-artwork-layer ${isRevealed ? 'is-dimmed' : ''}`}>
          <img
            src="/splash-hands.png?v=5"
            alt=""
            className="splash-artwork"
            decoding="async"
            fetchPriority="high"
            draggable={false}
          />
        </div>
        <div className="splash-vignette" />
      </div>

      {/* Stage 1 (loading only): Centered Spinning 3D Golden Coin — fades out and unmounts when ready */}
      {coinMounted && (
        <div
          className={`splash-opening-coin ${isRevealed ? 'is-hidden' : ''}`}
          aria-hidden={isRevealed}
          data-testid="splash-opening-coin"
        >
          <CoinLoader size="lg" label={copy.brand} spinning={true} />
        </div>
      )}

      {/* Stage 2: Minimal Brand Lockup & Entry Actions (no coin above title) */}
      <div
        className={`splash-reveal ${isRevealed ? 'visible' : ''}`}
        aria-hidden={!isRevealed}
        data-testid="splash-reveal-card"
      >
        <div className="splash-brand-lockup">
          <h1 className="splash-brand-wordmark">{copy.brand}</h1>
          <p className="splash-brand-tagline">{copy.tagline}</p>
        </div>

        <div className="splash-minimal-actions">
          <button
            type="button"
            className="splash-btn-gold"
            onClick={() => handleEnterClick('app')}
            disabled={unlocking || !isRevealed}
          >
            {unlocking && unlockTarget === 'app' ? (
              <>
                <CoinLoader size="xs" label={copy.splash.opening} />
                <span>{copy.splash.opening}</span>
              </>
            ) : (
              <>
                <span>{copy.splash.enterBtn}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </>
            )}
          </button>

          <button
            type="button"
            className="splash-btn-outline"
            onClick={() => handleEnterClick('lang')}
            disabled={unlocking || !isRevealed}
          >
            {unlocking && unlockTarget === 'lang' ? (
              <>
                <CoinLoader size="xs" label={copy.splash.loadingLangs} />
                <span>{copy.splash.loadingLangs}</span>
              </>
            ) : (
              <>
                <Globe size={15} aria-hidden="true" />
                <span>{copy.splash.chooseLang}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

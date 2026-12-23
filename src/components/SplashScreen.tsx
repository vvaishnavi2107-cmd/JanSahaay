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

const OPENING_BEAT_MS = 2200;

export function SplashScreen({
  copy,
  onEnter,
  onOpenLanguagePicker,
  onSkip,
}: SplashScreenProps) {
  const [stage, setStage] = useState<SplashStage>(() => {
    if (typeof window === 'undefined') return 'opening';
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return reduced ? 'reveal' : 'opening';
  });
  const [unlocking, setUnlocking] = useState(false);
  const [unlockTarget, setUnlockTarget] = useState<'app' | 'lang' | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (motionQuery?.matches) {
      setStage('reveal');
      return;
    }

    const revealTimer = window.setTimeout(() => {
      setStage('reveal');
    }, OPENING_BEAT_MS);

    return () => {
      window.clearTimeout(revealTimer);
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
      aria-label="my_benefits opening animation"
    >
      {/* Subtle Top-Right Skip Control during the opening beat */}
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

      {/* Full-Screen Artwork + Pulsing Golden Aura */}
      <div className="splash-stage" aria-hidden="true">
        <div className={`splash-aura ${isRevealed ? 'is-dimmed' : ''}`} />
        <div className={`splash-artwork-layer ${isRevealed ? 'is-dimmed' : ''}`}>
          <img
            src="/splash-hands.png?v=4"
            alt=""
            className="splash-artwork"
            decoding="async"
            fetchPriority="high"
            draggable={false}
          />
        </div>
        <div className="splash-vignette" />
      </div>

      {/* Stage 1 (0.0s – 2.2s): Centered Spinning 3D Golden Coin over Artwork */}
      <div
        className={`splash-opening-coin ${isRevealed ? 'is-hidden' : ''}`}
        aria-hidden={isRevealed}
        data-testid="splash-opening-coin"
      >
        <CoinLoader size="lg" label="Loading my_benefits" />
      </div>

      {/* Stage 2 (2.2s+): Brand Lockup (with 3D coin) + Entry Card over 0.28 Dimmed Artwork */}
      <div
        className={`splash-reveal ${isRevealed ? 'visible' : ''}`}
        aria-hidden={!isRevealed}
        data-testid="splash-reveal-card"
      >
        <div className="splash-brand-lockup">
          <CoinLoader size="md" label={copy.brand} />
          <h1 className="splash-brand-wordmark">{copy.brand}</h1>
          <p className="splash-brand-tagline">{copy.tagline}</p>
        </div>

        <section className="splash-entry-card" aria-label={copy.brand}>
          <div className="splash-entry-kicker">
            <span>{copy.splash.kicker1}</span>
            <span aria-hidden="true">·</span>
            <span>{copy.splash.kicker2}</span>
            <span aria-hidden="true">·</span>
            <span>{copy.splash.kicker3}</span>
          </div>

          <p className="splash-entry-copy">{copy.splash.body}</p>

          <div className="splash-entry-actions">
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

          <div className="splash-entry-foot">
            <span>{copy.splash.foot1}</span>
            <span aria-hidden="true">·</span>
            <span>{copy.splash.foot2}</span>
          </div>
        </section>
      </div>
    </div>
  );
}

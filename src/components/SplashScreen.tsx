import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import type { AppCopy } from '../i18n';
import {
  SPLASH_TIMELINE,
  getSplashPhase,
  type SplashPhase,
} from '../engine/splashConfig';
import { CoinLoader } from './CoinLoader';

interface SplashScreenProps {
  copy: AppCopy;
  onEnter: () => void;
  onOpenLanguagePicker: () => void;
  onSkip: () => void;
}

export function SplashScreen({
  copy,
  onEnter,
  onOpenLanguagePicker,
  onSkip,
}: SplashScreenProps) {
  const [phase, setPhase] = useState<SplashPhase>(() => {
    if (typeof window === 'undefined') return 'enter';
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return reduced ? 'ready' : 'enter';
  });
  const [unlocking, setUnlocking] = useState(false);
  const [unlockTarget, setUnlockTarget] = useState<'app' | 'lang' | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      setPhase('ready');
      return;
    }

    const start = performance.now();
    const timeouts: number[] = [];

    const scheduleAt = (targetMs: number) => {
      const id = window.setTimeout(() => {
        setPhase(getSplashPhase(targetMs, false));
      }, Math.max(0, targetMs - (performance.now() - start)));
      timeouts.push(id);
    };

    scheduleAt(SPLASH_TIMELINE.threadsStartMs);
    scheduleAt(SPLASH_TIMELINE.meetStartMs);
    scheduleAt(SPLASH_TIMELINE.revealStartMs);
    scheduleAt(SPLASH_TIMELINE.revealEndMs);

    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleEnterClick = (target: 'app' | 'lang') => {
    if (unlocking) return;
    setUnlocking(true);
    setUnlockTarget(target);
    timerRef.current = window.setTimeout(() => {
      if (target === 'lang') onOpenLanguagePicker();
      else onEnter();
    }, SPLASH_TIMELINE.enterTransitionMs);
  };

  const showRevealCard = phase === 'ready';
  const showSkip = phase !== 'ready' && !unlocking;

  return (
    <div
      className={`splash-root phase-${phase}`}
      data-testid="splash-screen"
      data-phase={phase}
      role="region"
      aria-label="my_benefits opening animation"
    >
      {/* Subtle Top-Right Skip Control */}
      {showSkip && (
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

      {/* Full-Bleed Wireframe Hands + Shield Coin Artwork & Pulsing Golden Aura */}
      <div className="splash-stage" aria-hidden="true">
        <div className="splash-aura" />
        <div className={`splash-artwork-layer ${showRevealCard ? 'is-watermark' : ''}`}>
          <img
            src="/splash-hands.png"
            alt=""
            className="splash-artwork"
            decoding="async"
            fetchPriority="high"
            draggable={false}
          />
        </div>
        <div className="splash-vignette" />
      </div>

      {/* Reveal Overlay: Brand Wordmark + Offline Entry Card over the 0.18 Watermark */}
      <div className={`splash-reveal ${showRevealCard ? 'visible' : ''}`}>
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
              disabled={unlocking}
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
              disabled={unlocking}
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

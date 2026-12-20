import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Globe, Shield } from 'lucide-react';
import {
  SPLASH_TIMELINE,
  buildBottomLeftHand,
  buildTopRightHand,
  getSplashPhase,
  type HandWireframeGeometry,
  type SplashPhase,
} from '../engine/splashConfig';
import { CoinLoader } from './CoinLoader';

interface SplashScreenProps {
  onEnter: () => void;
  onOpenLanguagePicker: () => void;
  onSkip: () => void;
}

function HandMeshGroup({
  mesh,
  idPrefix,
  className,
}: {
  mesh: HandWireframeGeometry;
  idPrefix: string;
  className: string;
}) {
  return (
    <g className={className}>
      {/* Subtle translucent constellation facets */}
      {mesh.triangles.map((tri, idx) => (
        <polygon
          key={`${idPrefix}-tri-${idx}`}
          points={tri.points.map((p) => `${p.x},${p.y}`).join(' ')}
          fill={`rgba(250, 246, 240, ${tri.shade.toFixed(3)})`}
          stroke="none"
        />
      ))}

      {/* Delicate wireframe edges (bones, triangulation mesh, floating halo) */}
      {mesh.edges.map((edge, idx) => (
        <line
          key={`${idPrefix}-edge-${idx}`}
          x1={edge.a.x}
          y1={edge.a.y}
          x2={edge.b.x}
          y2={edge.b.y}
          className={`splash-edge splash-edge-${edge.weight}`}
        />
      ))}

      {/* Constellation vertex nodes */}
      {mesh.nodes.map((pt, idx) => {
        const isTip = mesh.fingertips.some(
          (t) => Math.abs(t.x - pt.x) < 1 && Math.abs(t.y - pt.y) < 1
        );
        return (
          <circle
            key={`${idPrefix}-node-${idx}`}
            cx={pt.x}
            cy={pt.y}
            r={isTip ? 2.5 : idx % 5 === 0 ? 1.8 : 1.1}
            className={isTip ? 'splash-node-tip' : 'splash-node'}
          />
        );
      })}

      {/* Warm amber rim highlight right on the reaching fingertip */}
      <circle
        cx={mesh.anchorTip.x}
        cy={mesh.anchorTip.y}
        r={9}
        fill="url(#splash-tip-amber)"
        className="splash-tip-halo"
      />
    </g>
  );
}

export function SplashScreen({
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

  const topRightHand = useMemo(() => buildTopRightHand(), []);
  const bottomLeftHand = useMemo(() => buildBottomLeftHand(), []);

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

  const showRevealCard = phase === 'reveal' || phase === 'ready';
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
          aria-label="Skip intro animation"
        >
          Skip
        </button>
      )}

      {/* Full-Viewport Pure Inline SVG Wireframe Hands + Golden Energy Threads */}
      <div className="splash-stage" aria-hidden="true">
        <svg
          className="splash-svg"
          viewBox="0 0 1000 700"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Single-pass warm golden filament glow filter for crisp 60fps compositing */}
            <filter id="splash-gold-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <linearGradient id="splash-thread-grad-a" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6B980" />
              <stop offset="52%" stopColor="#FFF0D6" />
              <stop offset="100%" stopColor="#D98A4E" />
            </linearGradient>

            <linearGradient id="splash-thread-grad-b" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D98A4E" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#E6B980" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#D98A4E" stopOpacity="0.85" />
            </linearGradient>

            <radialGradient id="splash-tip-amber" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E6B980" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#D98A4E" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#D98A4E" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="splash-flare-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF1D8" stopOpacity="0.92" />
              <stop offset="28%" stopColor="#E6B980" stopOpacity="0.52" />
              <stop offset="62%" stopColor="#D98A4E" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#0B0908" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="splash-ambient-warm" cx="50%" cy="50%" r="58%">
              <stop offset="0%" stopColor="#D98A4E" stopOpacity="0.09" />
              <stop offset="50%" stopColor="#E6B980" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#0B0908" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle ambient center warmth */}
          <rect x="0" y="0" width="1000" height="700" fill="url(#splash-ambient-warm)" />

          {/* Diagonal ambient constellation grid lines */}
          <g className="splash-ambient-lines">
            <line x1="120" y1="0" x2="880" y2="700" />
            <line x1="0" y1="540" x2="1000" y2="140" />
            <circle cx="507" cy="369" r="146" />
            <circle cx="507" cy="369" r="228" strokeDasharray="3 10" />
          </g>

          {/* Phase 1 & 3: Top-right helping hand reaching down-left */}
          <HandMeshGroup
            mesh={topRightHand}
            idPrefix="tr"
            className="splash-hand splash-hand-tr"
          />

          {/* Phase 1 & 3: Bottom-left reaching hand reaching up-right */}
          <HandMeshGroup
            mesh={bottomLeftHand}
            idPrefix="bl"
            className="splash-hand splash-hand-bl"
          />

          {/* Phase 2: Dynamic glowing golden energy threads between fingertips */}
          <g className="splash-threads" filter="url(#splash-gold-glow)">
            {/* Primary glowing amber thread linking opposing index fingertips */}
            <path
              d="M516 340 C512 352, 502 360, 494 372"
              pathLength={1}
              stroke="url(#splash-thread-grad-a)"
              strokeWidth="2.4"
              fill="none"
              className="splash-thread splash-thread-main"
            />
            {/* Secondary arched amber filament connecting middle fingertips */}
            <path
              d="M534 374 C526 388, 518 400, 508 412"
              pathLength={1}
              stroke="url(#splash-thread-grad-b)"
              strokeWidth="1.45"
              fill="none"
              className="splash-thread splash-thread-delay-1"
            />
            {/* Upper silk golden thread linking helping index tip to lifted thumb */}
            <path
              d="M516 340 C474 324, 434 316, 400 312"
              pathLength={1}
              stroke="#E6B980"
              strokeWidth="1.15"
              strokeOpacity="0.88"
              fill="none"
              className="splash-thread splash-thread-delay-2"
            />
            {/* Lower delicate thread uniting palm & ring fingertips */}
            <path
              d="M586 374 C544 402, 514 432, 486 460"
              pathLength={1}
              stroke="#D98A4E"
              strokeWidth="1.0"
              strokeOpacity="0.78"
              fill="none"
              className="splash-thread splash-thread-delay-2"
            />
            {/* Vertical subtle energy filament echoing reference 2 */}
            <path
              d="M506 272 C502 314, 510 344, 504 376 C498 408, 508 442, 503 482"
              pathLength={1}
              stroke="url(#splash-thread-grad-a)"
              strokeWidth="1.35"
              strokeOpacity="0.82"
              fill="none"
              className="splash-thread splash-thread-vertical"
            />
          </g>

          {/* Phase 3: Golden pulse flare where hands meet */}
          <g className="splash-flare-group">
            <circle cx="505" cy="356" r="112" fill="url(#splash-flare-grad)" />
            <circle
              cx="505"
              cy="356"
              r="34"
              fill="none"
              stroke="#E6B980"
              strokeWidth="1.1"
              className="splash-flare-ring"
            />
            <circle cx="505" cy="356" r="3.4" fill="#FFF4DE" />
          </g>
        </svg>
      </div>

      {/* Phase 4: Logo + Offline Entry Card rising softly over the 0.16 watermark hands */}
      <div className={`splash-reveal ${showRevealCard ? 'visible' : ''}`}>
        <div className="splash-brand-lockup">
          <span className="splash-brand-mark" aria-hidden="true">
            <Shield size={20} strokeWidth={1.6} />
          </span>
          <h1 className="splash-brand-wordmark">my_benefits</h1>
          <p className="splash-brand-tagline">
            Private offline DBT &amp; government scheme guide
          </p>
        </div>

        <section className="splash-entry-card" aria-label="Enter my_benefits">
          <div className="splash-entry-kicker">
            <span>Offline</span>
            <span aria-hidden="true">·</span>
            <span>10 languages</span>
            <span aria-hidden="true">·</span>
            <span>Zero servers</span>
          </div>

          <p className="splash-entry-copy">
            Check Indian DBT scheme eligibility, diagnose missing payments, and inspect suspicious
            SMS offers privately on your device. Never enter Aadhaar, PAN, bank account, OTP, or PIN.
          </p>

          <div className="splash-entry-actions">
            <button
              type="button"
              className="splash-btn-gold"
              onClick={() => handleEnterClick('app')}
              disabled={unlocking}
            >
              {unlocking && unlockTarget === 'app' ? (
                <>
                  <CoinLoader size="xs" label="Opening vault" />
                  <span>Opening vault...</span>
                </>
              ) : (
                <>
                  <span>Continue to Vault</span>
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
                  <CoinLoader size="xs" label="Loading languages" />
                  <span>Loading languages...</span>
                </>
              ) : (
                <>
                  <Globe size={15} aria-hidden="true" />
                  <span>Choose language</span>
                </>
              )}
            </button>
          </div>

          <div className="splash-entry-foot">
            <span>IndexedDB local vault</span>
            <span aria-hidden="true">·</span>
            <span>Service worker ready</span>
          </div>
        </section>
      </div>
    </div>
  );
}

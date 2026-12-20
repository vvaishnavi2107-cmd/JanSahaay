import { useRef, type PointerEvent, type ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  staggerMs?: number;
  tilt?: boolean;
}

/**
 * Glass3D surface wrapper with subtle GPU-composited hover tilt
 * (perspective: 1200px, rotateX/rotateY capped at ±4deg).
 */
export function GlassCard({
  children,
  className = '',
  staggerMs = 0,
  tilt = true,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!tilt) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    const ry = Math.max(-4, Math.min(4, nx * 8));
    const rx = Math.max(-4, Math.min(4, -ny * 8));
    el.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div className="mb-tilt-wrap">
      <div
        ref={cardRef}
        className={`mb-card mb-card-tilt mb-card-reveal ${className}`}
        style={staggerMs > 0 ? { animationDelay: `${staggerMs}ms` } : undefined}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
      >
        {children}
      </div>
    </div>
  );
}

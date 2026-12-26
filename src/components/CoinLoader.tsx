interface CoinLoaderProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
  spinning?: boolean;
}

const SIZE_MAP: Record<NonNullable<CoinLoaderProps['size']>, number> = {
  xs: 18,
  sm: 30,
  md: 54,
  lg: 84,
};

/**
 * Pure CSS 3D floating and spinning translucent golden techno coin loader.
 * Spins when `spinning` is true (default for loading states); rests flat when false.
 */
export function CoinLoader({
  size = 'md',
  label,
  className = '',
  spinning = true,
}: CoinLoaderProps) {
  const px = SIZE_MAP[size];
  const isCompact = size === 'xs' || size === 'sm';

  return (
    <span
      className={`coin-loader-wrap ${isCompact ? 'coin-loader-inline' : ''} ${className}`}
      role={spinning ? 'status' : undefined}
      aria-live={spinning ? 'polite' : undefined}
      aria-label={spinning ? (label ?? 'Loading') : label}
    >
      <span
        className="coin-loader-stage"
        style={{ width: px, height: px, perspective: '800px' }}
        aria-hidden="true"
      >
        <span
          className={spinning ? 'coin-spin-3d' : 'coin-static-3d'}
          style={
            spinning
              ? {
                  transformStyle: 'preserve-3d',
                  animation: 'coinSpin 3.6s linear infinite',
                }
              : {
                  transformStyle: 'preserve-3d',
                  transform: 'rotateY(0deg) translateY(0px)',
                }
          }
        >
          {/* Front Translucent Frosted Gold Face */}
          <span className="coin-face coin-face-front">
            <svg
              className="coin-circuit-svg"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="#E6B980"
                strokeWidth="1.4"
                strokeOpacity="0.92"
              />
              <circle
                cx="50"
                cy="50"
                r="38"
                stroke="#D98A4E"
                strokeWidth="1"
                strokeDasharray="6 4 12 4"
                strokeOpacity="0.82"
              />
              <circle
                cx="50"
                cy="50"
                r="29"
                stroke="#E6B980"
                strokeWidth="0.8"
                strokeOpacity="0.68"
              />
              <path
                d="M50 5v8M50 87v8M5 50h8M87 50h8M18.2 18.2l5.6 5.6M76.2 76.2l5.6 5.6M81.8 18.2l-5.6 5.6M23.8 76.2l-5.6 5.6"
                stroke="#E6B980"
                strokeWidth="1"
                strokeOpacity="0.78"
              />
              <polygon
                points="50,30 67,40 67,60 50,70 33,60 33,40"
                stroke="#E6B980"
                strokeWidth="1.15"
                strokeOpacity="0.9"
                fill="rgba(230, 185, 128, 0.14)"
              />
              <path
                d="M50 38v24M39 44l11 6 11-6M39 56l11-6 11 6"
                stroke="#D98A4E"
                strokeWidth="1"
                strokeOpacity="0.86"
              />
              <circle cx="50" cy="50" r="3.6" fill="#E6B980" fillOpacity="0.95" />
            </svg>
            <span className="coin-sheen" />
          </span>

          {/* Subtle Recessed Thickness Ring */}
          <span className="coin-face coin-face-mid" />

          {/* Back Translucent Frosted Gold Face */}
          <span className="coin-face coin-face-back">
            <svg
              className="coin-circuit-svg"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="#D98A4E"
                strokeWidth="1.4"
                strokeOpacity="0.92"
              />
              <circle
                cx="50"
                cy="50"
                r="35"
                stroke="#E6B980"
                strokeWidth="1"
                strokeDasharray="3 5"
                strokeOpacity="0.82"
              />
              <circle
                cx="50"
                cy="50"
                r="24"
                stroke="#D98A4E"
                strokeWidth="0.9"
                strokeOpacity="0.72"
              />
              <polygon
                points="50,33 65,50 50,67 35,50"
                stroke="#E6B980"
                strokeWidth="1.15"
                strokeOpacity="0.9"
                fill="rgba(217, 138, 78, 0.14)"
              />
              <circle cx="50" cy="50" r="4.2" stroke="#E6B980" strokeWidth="1.1" />
            </svg>
            <span className="coin-sheen" />
          </span>
        </span>
      </span>

      {label && !isCompact && <span className="coin-loader-label">{label}</span>}
    </span>
  );
}

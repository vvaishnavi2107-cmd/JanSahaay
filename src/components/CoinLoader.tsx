interface CoinLoaderProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}

const SIZE_MAP: Record<NonNullable<CoinLoaderProps['size']>, number> = {
  xs: 18,
  sm: 30,
  md: 54,
  lg: 78,
};

/**
 * Pure CSS 3D floating and spinning translucent golden techno coin loader.
 * Zero external dependencies, GPU-composited rotateY + float translateY.
 */
export function CoinLoader({
  size = 'md',
  label,
  className = '',
}: CoinLoaderProps) {
  const px = SIZE_MAP[size];
  const isCompact = size === 'xs' || size === 'sm';

  return (
    <span
      className={`coin-loader-wrap ${isCompact ? 'coin-loader-inline' : ''} ${className}`}
      role="status"
      aria-live="polite"
      aria-label={label ?? 'Loading'}
    >
      <span
        className="coin-loader-stage"
        style={{ width: px, height: px }}
        aria-hidden="true"
      >
        <span className="coin-loader-float">
          <span className="coin-loader-spin">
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
                  strokeWidth="1.2"
                  strokeOpacity="0.88"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  stroke="#D98A4E"
                  strokeWidth="0.9"
                  strokeDasharray="6 4 12 4"
                  strokeOpacity="0.78"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="29"
                  stroke="#E6B980"
                  strokeWidth="0.75"
                  strokeOpacity="0.62"
                />
                {/* Fine radial techno ticks */}
                <path
                  d="M50 5v8M50 87v8M5 50h8M87 50h8M18.2 18.2l5.6 5.6M76.2 76.2l5.6 5.6M81.8 18.2l-5.6 5.6M23.8 76.2l-5.6 5.6"
                  stroke="#E6B980"
                  strokeWidth="0.9"
                  strokeOpacity="0.7"
                />
                {/* Minimal hexagonal circuit core */}
                <polygon
                  points="50,30 67,40 67,60 50,70 33,60 33,40"
                  stroke="#E6B980"
                  strokeWidth="1"
                  strokeOpacity="0.85"
                  fill="rgba(230, 185, 128, 0.08)"
                />
                <path
                  d="M50 38v24M39 44l11 6 11-6M39 56l11-6 11 6"
                  stroke="#D98A4E"
                  strokeWidth="0.85"
                  strokeOpacity="0.8"
                />
                <circle cx="50" cy="50" r="3.4" fill="#E6B980" fillOpacity="0.9" />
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
                  strokeWidth="1.2"
                  strokeOpacity="0.86"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="35"
                  stroke="#E6B980"
                  strokeWidth="0.9"
                  strokeDasharray="3 5"
                  strokeOpacity="0.75"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="24"
                  stroke="#D98A4E"
                  strokeWidth="0.8"
                  strokeOpacity="0.65"
                />
                <polygon
                  points="50,33 65,50 50,67 35,50"
                  stroke="#E6B980"
                  strokeWidth="1"
                  strokeOpacity="0.85"
                  fill="rgba(217, 138, 78, 0.08)"
                />
                <circle cx="50" cy="50" r="4" stroke="#E6B980" strokeWidth="1" />
              </svg>
              <span className="coin-sheen" />
            </span>
          </span>
        </span>
      </span>

      {label && !isCompact && <span className="coin-loader-label">{label}</span>}
    </span>
  );
}

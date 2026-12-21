import type { HatId } from '../types/portfolio';
import { HAT_PROFILES } from '../data/hats';

interface HatIconProps {
  hat: HatId;
  className?: string;
  size?: number;
}

/**
 * Stylized 3D-shaded fedora/hacker hat emblem for each security perspective.
 */
export function HatIcon({ hat, className = '', size = 84 }: HatIconProps) {
  const accent = HAT_PROFILES[hat].accent;
  const isLight = hat === 'white';
  const crownTop = isLight ? '#FFFFFF' : accent;
  const crownShadow =
    hat === 'red'
      ? '#7F040A'
      : hat === 'blue'
        ? '#143C75'
        : hat === 'grey'
          ? '#4A4F55'
          : '#B8BDC2';
  const bandColor = isLight ? '#1F2937' : '#0B0B0B';
  const rimHighlight = isLight ? '#E5E7EB' : 'rgba(255,255,255,0.32)';
  const gradId = `hat-crown-${hat}`;
  const brimId = `hat-brim-${hat}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="28" y1="14" x2="92" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={crownTop} />
          <stop offset="62%" stopColor={accent} />
          <stop offset="100%" stopColor={crownShadow} />
        </linearGradient>
        <linearGradient id={brimId} x1="10" y1="54" x2="110" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={crownShadow} />
          <stop offset="48%" stopColor={crownTop} />
          <stop offset="100%" stopColor={crownShadow} />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="60" cy="80" rx="44" ry="7" fill="rgba(0,0,0,0.48)" />

      {/* Back brim rim */}
      <path
        d="M10 61C12 49 33 44 60 44C87 44 108 49 110 61C100 66 80 69 60 69C40 69 20 66 10 61Z"
        fill={crownShadow}
      />

      {/* Crown */}
      <path
        d="M32 54L38 22C39.2 15.8 44.5 13 51 15.2L60 18.4L69 15.2C75.5 13 80.8 15.8 82 22L88 54C79 59 41 59 32 54Z"
        fill={`url(#${gradId})`}
        stroke={rimHighlight}
        strokeWidth="1.2"
      />

      {/* Center crease */}
      <path
        d="M49 19C54 22.5 66 22.5 71 19"
        stroke="rgba(0,0,0,0.28)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Hat band */}
      <path
        d="M33.5 47C44 52.5 76 52.5 86.5 47L88 54.5C77 60 43 60 32 54.5L33.5 47Z"
        fill={bandColor}
      />

      {/* Small metallic node accent on band */}
      <rect x="54" y="51.2" width="12" height="3.2" rx="1.6" fill={crownTop} opacity={isLight ? 0.9 : 0.75} />

      {/* Front brim wave */}
      <path
        d="M6 61C19 72 41 75 60 75C79 75 101 72 114 61C102 63 82 59 60 59C38 59 18 63 6 61Z"
        fill={`url(#${brimId})`}
        stroke={rimHighlight}
        strokeWidth="1"
      />
    </svg>
  );
}

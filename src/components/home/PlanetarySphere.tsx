import React from 'react';

interface PlanetarySphereProps {
  variant: 'mercury' | 'venus' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'lunar' | 'station';
  size?: number;
  label?: string;
}

const PALETTES: Record<
  PlanetarySphereProps['variant'],
  { core: string; highlight: string; shadow: string; glow: string; band?: string; ring?: boolean }
> = {
  mercury: {
    core: '#7C8594',
    highlight: '#CBD5E1',
    shadow: '#1E293B',
    glow: 'rgba(148, 163, 184, 0.25)',
  },
  venus: {
    core: '#C49A45',
    highlight: '#FDE68A',
    shadow: '#422006',
    glow: 'rgba(234, 179, 8, 0.24)',
    band: 'rgba(255, 240, 190, 0.2)',
  },
  mars: {
    core: '#C24127',
    highlight: '#FF8B73',
    shadow: '#3B0F08',
    glow: 'rgba(252, 61, 33, 0.34)',
  },
  jupiter: {
    core: '#B46936',
    highlight: '#FDBA74',
    shadow: '#2D1609',
    glow: 'rgba(217, 119, 6, 0.26)',
    band: 'rgba(255, 230, 200, 0.26)',
  },
  saturn: {
    core: '#D4B475',
    highlight: '#FEF3C7',
    shadow: '#3E2F14',
    glow: 'rgba(229, 192, 123, 0.28)',
    ring: true,
  },
  uranus: {
    core: '#3AB7C2',
    highlight: '#A5F3FC',
    shadow: '#083344',
    glow: 'rgba(92, 225, 230, 0.28)',
  },
  neptune: {
    core: '#2563EB',
    highlight: '#8CCBFF',
    shadow: '#0A1224',
    glow: 'rgba(140, 203, 255, 0.34)',
  },
  lunar: {
    core: '#94A3B8',
    highlight: '#F3F5F7',
    shadow: '#1E293B',
    glow: 'rgba(226, 232, 240, 0.22)',
  },
  station: {
    core: '#163A63',
    highlight: '#8CCBFF',
    shadow: '#05070D',
    glow: 'rgba(252, 61, 33, 0.28)',
  },
};

export const PlanetarySphere: React.FC<PlanetarySphereProps> = ({ variant, size = 120, label }) => {
  const pal = PALETTES[variant];
  const uid = `planet-${variant}-${size}`;

  return (
    <div
      style={{
        position: 'relative',
        width: pal.ring ? size * 1.65 : size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
      aria-label={label}
    >
      <svg
        viewBox={pal.ring ? '0 0 220 140' : '0 0 140 140'}
        width={pal.ring ? size * 1.57 : size}
        height={size}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${uid}-sphere`} cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor={pal.highlight} />
            <stop offset="48%" stopColor={pal.core} />
            <stop offset="100%" stopColor={pal.shadow} />
          </radialGradient>
          <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
            <stop offset="68%" stopColor={pal.glow} />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {pal.ring ? (
          <g transform="translate(110, 70)">
            <circle r="66" fill={`url(#${uid}-halo)`} />
            <ellipse
              rx="92"
              ry="24"
              transform="rotate(-14)"
              fill="none"
              stroke="rgba(229, 192, 123, 0.42)"
              strokeWidth="8"
            />
            <circle r="44" fill={`url(#${uid}-sphere)`} />
            <path
              d="M -90 0 A 90 23 0 0 0 90 0"
              transform="rotate(-14)"
              fill="none"
              stroke="rgba(254, 243, 199, 0.65)"
              strokeWidth="4.5"
            />
          </g>
        ) : (
          <g transform="translate(70, 70)">
            <circle r="66" fill={`url(#${uid}-halo)`} />
            <circle r="48" fill={`url(#${uid}-sphere)`} />
            {pal.band && (
              <>
                <ellipse cx="0" cy="-12" rx="44" ry="7" fill={pal.band} />
                <ellipse cx="0" cy="10" rx="46" ry="5" fill={pal.band} />
              </>
            )}
            {variant === 'mercury' || variant === 'mars' || variant === 'lunar' ? (
              <g opacity="0.22" fill={pal.shadow}>
                <circle cx="-14" cy="-10" r="7" />
                <circle cx="16" cy="14" r="5" />
                <circle cx="8" cy="-22" r="4" />
              </g>
            ) : null}
            <circle
              r="58"
              fill="none"
              stroke="rgba(140, 203, 255, 0.2)"
              strokeWidth="0.8"
              strokeDasharray="4 6"
            />
          </g>
        )}
      </svg>
    </div>
  );
};

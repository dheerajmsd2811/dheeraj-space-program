import React from 'react';
import './SpacecraftVehicle.css';

interface SpacecraftVehicleProps {
  scrollProgress: number;
  scrollVelocity: number;
  activeChapterCode: string;
  activePlanet: string;
  reducedMotion: boolean;
}

export const SpacecraftVehicle: React.FC<SpacecraftVehicleProps> = ({
  scrollProgress,
  scrollVelocity,
  activeChapterCode,
  activePlanet,
  reducedMotion,
}) => {
  const isLaunching = scrollProgress > 0.04 && scrollProgress < 0.18;
  const isMars = activePlanet === 'MARS';
  const isFinalStation = scrollProgress > 0.93;
  const burnIntensity = Math.min(1, Math.abs(scrollVelocity) * 0.18 + (isLaunching ? 0.85 : 0.25));

  // Subtle orbital attitude curve along the journey
  const pitch = reducedMotion
    ? -12
    : isLaunching
    ? -26
    : isFinalStation
    ? 0
    : -10 + Math.sin(scrollProgress * Math.PI * 5) * 9;

  const driftY = reducedMotion ? 0 : Math.sin(scrollProgress * Math.PI * 3) * 18;
  const driftX = reducedMotion ? 0 : Math.cos(scrollProgress * Math.PI * 2) * 12;

  return (
    <aside
      className="spacecraft-hud"
      aria-hidden="true"
      style={{
        transform: `translate3d(${driftX}px, ${driftY}px, 0)`,
      }}
    >
      <div
        className="spacecraft-hud__craft"
        style={{
          transform: `rotate(${pitch}deg)`,
        }}
      >
        <svg viewBox="0 0 220 110" width="176" height="88" fill="none">
          {/* Dynamic Ion / Main Thruster Plume */}
          <path
            d={`M36 49 L${Math.round(32 - burnIntensity * 30)} 55 L36 61 Z`}
            fill={isLaunching || burnIntensity > 0.5 ? '#FC3D21' : '#5CE1E6'}
            opacity={0.45 + burnIntensity * 0.55}
          />
          <path
            d={`M36 52 L${Math.round(34 - burnIntensity * 18)} 55 L36 58 Z`}
            fill="#FFF7ED"
            opacity={0.85}
          />

          {/* Twin Solar / Thermal Radiator Wings */}
          <rect x="78" y="10" width="50" height="24" rx="2" fill="#0A1224" stroke="#8CCBFF" strokeWidth="1.1" />
          <line x1="94" y1="10" x2="94" y2="34" stroke="rgba(140,203,255,0.3)" />
          <line x1="112" y1="10" x2="112" y2="34" stroke="rgba(140,203,255,0.3)" />

          <rect x="78" y="76" width="50" height="24" rx="2" fill="#0A1224" stroke="#8CCBFF" strokeWidth="1.1" />
          <line x1="94" y1="76" x2="94" y2="100" stroke="rgba(140,203,255,0.3)" />
          <line x1="112" y1="76" x2="112" y2="100" stroke="rgba(140,203,255,0.3)" />

          {/* Struts */}
          <line x1="103" y1="34" x2="103" y2="44" stroke="#AAB5C4" strokeWidth="2" />
          <line x1="103" y1="66" x2="103" y2="76" stroke="#AAB5C4" strokeWidth="2" />

          {/* Service & Crew Module Hull */}
          <path d="M46 44 H146 L178 55 L146 66 H46 Z" fill="#E2E8F0" stroke="#8CCBFF" strokeWidth="1.2" />
          <rect x="64" y="48" width="50" height="14" rx="2" fill="#163A63" />
          <line x1="74" y1="55" x2="104" y2="55" stroke="rgba(140,203,255,0.5)" />

          {/* Forward Cockpit Viewport */}
          <path d="M132 49 H148 L162 55 L148 61 H132 Z" fill="#0A1224" stroke="#5CE1E6" strokeWidth="1" />

          {/* Engine Bell */}
          <path d="M36 47 L46 44 V66 L36 63 Z" fill="#64748B" />

          {/* Mars Lander Deploy Indicator */}
          {isMars && (
            <g transform="translate(110, 102)">
              <circle cx="0" cy="0" r="3" fill="#FC3D21" />
              <line x1="0" y1="-3" x2="0" y2="-16" stroke="#FC3D21" strokeDasharray="2 2" />
            </g>
          )}
        </svg>
      </div>

      <div className="spacecraft-hud__readout">
        <span className="font-mono spacecraft-hud__id">CRAFT: DSP-01</span>
        <span className="font-mono spacecraft-hud__state">
          {isLaunching
            ? 'BURN: ORBIT ESCAPE'
            : isMars
            ? 'ROVER RELAY ACTIVE'
            : isFinalStation
            ? 'DOCKING VECTOR LOCKED'
            : `${activeChapterCode} · ${activePlanet}`}
        </span>
      </div>
    </aside>
  );
};

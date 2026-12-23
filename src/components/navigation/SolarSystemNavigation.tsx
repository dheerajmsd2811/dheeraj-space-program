import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Compass, Orbit, Sparkles, X, ArrowUpRight, Radio } from 'lucide-react';
import {
  PLANET_DESTINATIONS,
  SECONDARY_ROUTES,
  type ExpeditionChapter,
  type PlanetDestination,
} from '../../data/navigation';
import { useRouter } from '../../lib/router';
import './SolarSystemNavigation.css';

interface SolarSystemNavigationProps {
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  activeChapter?: ExpeditionChapter;
  isExpeditionActive?: boolean;
}

function polarToCartesian(radiusPct: number, angleDeg: number): { x: number; y: number } {
  const rad = (angleDeg * Math.PI) / 180;
  const r = (radiusPct / 100) * 440;
  return {
    x: 500 + Math.cos(rad) * r,
    y: 500 + Math.sin(rad) * r,
  };
}

export const SolarSystemNavigation: React.FC<SolarSystemNavigationProps> = ({
  reducedMotion,
  onToggleReducedMotion,
  activeChapter,
  isExpeditionActive = false,
}) => {
  const { pathname, activeDestination, navigate } = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [flightTarget, setFlightTarget] = useState<PlanetDestination | null>(null);
  const [orbitTime, setOrbitTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const currentDest = useMemo(() => {
    if (activeChapter) {
      const match = PLANET_DESTINATIONS.find((p) => p.chapterId === activeChapter.id);
      if (match) return match;
    }
    return activeDestination;
  }, [activeChapter, activeDestination]);

  useEffect(() => {
    if (!isOpen || reducedMotion || isPaused || flightTarget) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setOrbitTime((prev) => prev + dt);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isOpen, reducedMotion, isPaused, flightTarget]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const planetPositions = useMemo(() => {
    return PLANET_DESTINATIONS.map((dest, idx) => {
      const speed = reducedMotion ? 0 : (10 - idx * 0.72) * 0.42;
      const angle = dest.startAngle + orbitTime * speed;
      return {
        dest,
        angle,
        pos: polarToCartesian(dest.orbitRadius, angle),
      };
    });
  }, [orbitTime, reducedMotion]);

  const inspectedPlanet = useMemo(() => {
    const id = flightTarget?.id || hoveredId || currentDest.id;
    return PLANET_DESTINATIONS.find((p) => p.id === id) || currentDest;
  }, [flightTarget, hoveredId, currentDest]);

  const activePos = useMemo(() => {
    const found = planetPositions.find((p) => p.dest.id === currentDest.id);
    return found?.pos || { x: 500, y: 500 };
  }, [planetPositions, currentDest]);

  const targetPos = useMemo(() => {
    if (!flightTarget) return activePos;
    const found = planetPositions.find((p) => p.dest.id === flightTarget.id);
    return found?.pos || activePos;
  }, [flightTarget, planetPositions, activePos]);

  const craftPos = flightTarget ? targetPos : activePos;
  const craftAngle = useMemo(() => {
    if (!flightTarget) return -30;
    const dx = targetPos.x - activePos.x;
    const dy = targetPos.y - activePos.y;
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  }, [flightTarget, targetPos, activePos]);

  const executeTravel = (dest: PlanetDestination) => {
    setIsOpen(false);
    setFlightTarget(null);

    if (isExpeditionActive) {
      if (dest.route !== pathname) {
        window.history.pushState({}, '', dest.route);
      }
      const el = document.getElementById(dest.chapterId);
      if (el) {
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 76);
        window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }
    }
    navigate(dest.route, { planetLabel: dest.planet, skipTransition: reducedMotion });
  };

  const handleSelectDestination = (dest: PlanetDestination) => {
    if (reducedMotion) {
      executeTravel(dest);
      return;
    }
    setFlightTarget(dest);
    window.setTimeout(() => {
      executeTravel(dest);
    }, 420);
  };

  const handleSecondaryRoute = (route: string, sector: string) => {
    setIsOpen(false);
    navigate(route, { planetLabel: sector });
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="mission-nav-trigger"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={`Open Mission Control Solar System Overview. Current sector: ${currentDest.planet} (${currentDest.sectionTitle})`}
      >
        <span className="mission-nav-trigger__orb" aria-hidden="true">
          <span className="mission-nav-trigger__ring" />
          <span className="mission-nav-trigger__sat" />
          <span className="mission-nav-trigger__core" />
        </span>
        <span className="mission-nav-trigger__text">
          <span className="mission-nav-trigger__title">MISSION OVERVIEW</span>
          <span className="mission-nav-trigger__sector">
            {currentDest.planet} · {currentDest.sectionTitle.toUpperCase()}
          </span>
        </span>
      </button>

      {isOpen && (
        <div
          className={`solar-nav-overlay ${flightTarget ? 'is-launching' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Solar System Mission Overview"
        >
          <div className="solar-nav-backdrop" aria-hidden="true" />

          <div className="solar-nav-topbar container">
            <div className="solar-nav-topbar__brand">
              <span className="telemetry-label">
                <span className="telemetry-dot" />
                MISSION CONTROL · SOLAR SYSTEM OVERVIEW
              </span>
              <span className="font-mono solar-nav-topbar__route">
                CURRENT VECTOR: {currentDest.planet} ({pathname})
              </span>
            </div>

            <div className="solar-nav-topbar__controls">
              <button
                type="button"
                className="btn btn-ghost solar-nav-motion-btn"
                onClick={onToggleReducedMotion}
                aria-pressed={reducedMotion}
              >
                <Sparkles size={14} aria-hidden="true" />
                {reducedMotion ? 'Motion: Reduced' : 'Motion: Orbital'}
              </button>
              <button
                ref={closeBtnRef}
                type="button"
                className="btn btn-secondary solar-nav-close"
                onClick={() => {
                  setIsOpen(false);
                  triggerRef.current?.focus();
                }}
              >
                <X size={16} aria-hidden="true" />
                Close Overview
              </button>
            </div>
          </div>

          <div className="solar-nav-grid container">
            <div
              className="solar-map-stage"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <svg
                className="solar-map-svg"
                viewBox="0 0 1000 1000"
                role="img"
                aria-label="Interactive Solar System Map with 10 planetary portfolio destinations"
              >
                <defs>
                  <radialGradient id="sol-core-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFF7ED" />
                    <stop offset="30%" stopColor="#FDBA74" />
                    <stop offset="65%" stopColor="rgba(252, 61, 33, 0.35)" />
                    <stop offset="100%" stopColor="rgba(252, 61, 33, 0)" />
                  </radialGradient>
                </defs>

                <line x1="500" y1="35" x2="500" y2="965" stroke="rgba(140,203,255,0.08)" strokeDasharray="4 8" />
                <line x1="35" y1="500" x2="965" y2="500" stroke="rgba(140,203,255,0.08)" strokeDasharray="4 8" />

                <circle cx="500" cy="500" r="68" fill="url(#sol-core-glow)" />
                <circle cx="500" cy="500" r="24" fill="#FFF3D6" stroke="#FC3D21" strokeWidth="1.5" />
                <text
                  x="500"
                  y="544"
                  textAnchor="middle"
                  fill="#AAB5C4"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="2"
                >
                  DHEERAJ CORE
                </text>

                {PLANET_DESTINATIONS.map((dest) => {
                  const r = (dest.orbitRadius / 100) * 440;
                  const isHighlighted =
                    dest.id === hoveredId || dest.id === flightTarget?.id || dest.id === currentDest.id;
                  return (
                    <circle
                      key={`orbit-${dest.id}`}
                      cx="500"
                      cy="500"
                      r={r}
                      fill="none"
                      stroke={
                        dest.id === flightTarget?.id || dest.id === hoveredId
                          ? '#FC3D21'
                          : isHighlighted
                          ? 'rgba(140, 203, 255, 0.45)'
                          : 'rgba(140, 203, 255, 0.14)'
                      }
                      strokeWidth={isHighlighted ? 1.8 : 1}
                      strokeDasharray={dest.isStation ? '4 6' : undefined}
                    />
                  );
                })}

                {flightTarget && (
                  <line
                    x1={activePos.x}
                    y1={activePos.y}
                    x2={targetPos.x}
                    y2={targetPos.y}
                    stroke="#FC3D21"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                  />
                )}

                {planetPositions.map(({ dest, pos }) => {
                  const isActive = dest.id === currentDest.id;
                  const isFocused = dest.id === hoveredId || dest.id === flightTarget?.id;

                  return (
                    <g
                      key={dest.id}
                      className={`solar-planet-node ${isActive ? 'is-active' : ''} ${isFocused ? 'is-focused' : ''}`}
                      transform={`translate(${pos.x}, ${pos.y})`}
                      role="button"
                      tabIndex={0}
                      aria-label={`${dest.planet}: ${dest.sectionTitle} — ${dest.description}`}
                      onMouseEnter={() => setHoveredId(dest.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(dest.id)}
                      onClick={() => handleSelectDestination(dest)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectDestination(dest);
                        }
                      }}
                    >
                      <circle r={Math.max(26, dest.size + 14)} fill="transparent" />

                      {(isActive || isFocused) && (
                        <circle
                          r={dest.size * 0.72 + 10}
                          fill="none"
                          stroke={isFocused ? '#FC3D21' : '#8CCBFF'}
                          strokeWidth="1.5"
                          strokeDasharray="4 3"
                        />
                      )}

                      {dest.ring && (
                        <ellipse
                          rx={dest.size * 1.05}
                          ry={dest.size * 0.32}
                          transform="rotate(-18)"
                          fill="none"
                          stroke="rgba(254, 243, 199, 0.65)"
                          strokeWidth="3"
                        />
                      )}

                      {dest.isStation ? (
                        <g>
                          <rect
                            x={-dest.size * 0.45}
                            y={-dest.size * 0.45}
                            width={dest.size * 0.9}
                            height={dest.size * 0.9}
                            rx="3"
                            transform="rotate(45)"
                            fill="#0A1224"
                            stroke={dest.atmosphereColor}
                            strokeWidth="2"
                          />
                          <circle r="3.5" fill={dest.color} />
                        </g>
                      ) : (
                        <circle
                          r={dest.size * 0.52}
                          fill={dest.color}
                          stroke={dest.atmosphereColor}
                          strokeWidth={isFocused ? 2.5 : 1.2}
                        />
                      )}

                      <text
                        y={dest.size * 0.55 + 16}
                        textAnchor="middle"
                        fill={isActive || isFocused ? '#F3F5F7' : '#AAB5C4'}
                        fontSize="11.5"
                        fontWeight={isActive || isFocused ? '700' : '500'}
                        fontFamily="JetBrains Mono, monospace"
                        letterSpacing="1.2"
                      >
                        {dest.planet}
                      </text>
                      <text
                        y={dest.size * 0.55 + 29}
                        textAnchor="middle"
                        fill={isFocused ? '#FC3D21' : '#8CCBFF'}
                        fontSize="10"
                        fontFamily="Inter, sans-serif"
                      >
                        {dest.sectionTitle}
                      </text>
                    </g>
                  );
                })}

                <g
                  className="solar-spacecraft"
                  transform={`translate(${craftPos.x}, ${craftPos.y - 24}) rotate(${craftAngle})`}
                  style={{
                    transition: reducedMotion ? 'none' : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <polygon points="-10,-6 14,0 -10,6 -5,0" fill="#F3F5F7" stroke="#FC3D21" strokeWidth="1.2" />
                  <circle cx="-11" cy="0" r="2.5" fill="#5CE1E6" />
                </g>
              </svg>
            </div>

            <aside className="solar-nav-sidebar">
              <div className="mission-panel panel-corners solar-telemetry-card">
                <div className="solar-telemetry-card__head">
                  <span className="telemetry-label telemetry-label--orange">
                    <Radio size={13} aria-hidden="true" />
                    {inspectedPlanet.designation}
                  </span>
                  <span className="font-mono solar-telemetry-card__code">{inspectedPlanet.telemetryCode}</span>
                </div>
                <h2 className="display-md">
                  {inspectedPlanet.planet} — {inspectedPlanet.sectionTitle}
                </h2>
                <p className="solar-telemetry-card__desc">{inspectedPlanet.description}</p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handleSelectDestination(inspectedPlanet)}
                >
                  <Compass size={15} aria-hidden="true" />
                  Travel to {inspectedPlanet.planet}
                </button>
              </div>

              <div className="mission-panel solar-list-panel">
                <div className="solar-list-panel__header">
                  <span className="telemetry-label">
                    <Orbit size={13} aria-hidden="true" />
                    EXPEDITION WAYPOINTS
                  </span>
                  <span className="font-mono solar-list-panel__hint">CLICK TO FLY</span>
                </div>
                <ul className="solar-destination-list">
                  {PLANET_DESTINATIONS.map((dest) => {
                    const isCurrent = dest.id === currentDest.id;
                    return (
                      <li key={dest.id}>
                        <button
                          type="button"
                          className={`solar-dest-btn ${isCurrent ? 'is-current' : ''}`}
                          onMouseEnter={() => setHoveredId(dest.id)}
                          onFocus={() => setHoveredId(dest.id)}
                          onClick={() => handleSelectDestination(dest)}
                        >
                          <span
                            className="solar-dest-btn__dot"
                            style={{ backgroundColor: dest.color, boxShadow: `0 0 10px ${dest.atmosphereColor}` }}
                            aria-hidden="true"
                          />
                          <span className="solar-dest-btn__main">
                            <span className="solar-dest-btn__planet">{dest.planet}</span>
                            <span className="solar-dest-btn__title">{dest.sectionTitle}</span>
                          </span>
                          <span className="font-mono solar-dest-btn__route">{dest.route}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <div className="solar-secondary-links">
                  <span className="font-mono solar-secondary-links__label">DIRECT SERVICE &amp; REGIONAL BRIEFS</span>
                  <div className="solar-secondary-links__wrap">
                    {SECONDARY_ROUTES.map((item) => (
                      <button
                        key={item.route}
                        type="button"
                        className="tag-chip solar-secondary-chip"
                        onClick={() => handleSecondaryRoute(item.route, item.sector)}
                      >
                        {item.label}
                        <ArrowUpRight size={11} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}
    </>
  );
};

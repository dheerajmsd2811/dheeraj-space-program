import React from 'react';
import { EXPEDITION_CHAPTERS, type ExpeditionChapter } from '../../data/navigation';
import { PROFILE } from '../../data/profile';
import { useRouter } from '../../lib/router';
import './MissionHeader.css';

interface MissionHeaderProps {
  activeChapter?: ExpeditionChapter;
  scrollProgress?: number;
}

export const MissionHeader: React.FC<MissionHeaderProps> = ({
  activeChapter = EXPEDITION_CHAPTERS[0],
  scrollProgress = 0,
}) => {
  const { navigate } = useRouter();
  const scrollPct = Math.min(100, Math.max(0, Math.round(scrollProgress * 100)));

  return (
    <header className="mission-header">
      <div className="mission-header__inner">
        <a
          href="/"
          className="mission-brand"
          onClick={(e) => {
            e.preventDefault();
            navigate('/', { planetLabel: 'EARTH', skipTransition: true });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="mission-brand__mark" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="28" height="28">
              <rect x="10" y="10" width="11" height="44" rx="2" fill="#FC3D21" />
              <path
                d="M27 10 H36 C49 10 56 19 56 32 C56 45 49 54 36 54 H27 V43 H35 C42 43 45 38.5 45 32 C45 25.5 42 21 35 21 H27 Z"
                fill="#F3F5F7"
              />
            </svg>
          </span>
          <span className="mission-brand__text">
            <span className="mission-brand__name">DHEERAJ</span>
            <span className="font-mono mission-brand__sub">SPACE PROGRAM · DEV-001</span>
          </span>
        </a>

        <div className="mission-header__telemetry" aria-label="Active mission telemetry">
          <span className="mission-header__pill">
            <span className="telemetry-dot" />
            <span className="font-mono">
              {activeChapter.code} · {activeChapter.planet}
            </span>
          </span>
          <span className="font-mono mission-header__coords">{PROFILE.coordinates}</span>
          <span className="font-mono mission-header__progress">
            EXPEDITION {String(scrollPct).padStart(2, '0')}%
          </span>
        </div>
      </div>
    </header>
  );
};

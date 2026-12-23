import React from 'react';
import { EXPEDITION_CHAPTERS } from '../../data/navigation';
import './MissionProgress.css';

interface MissionProgressProps {
  activeChapterIndex: number;
  scrollProgress: number;
  onSelectChapter: (chapterId: string, route: string) => void;
}

export const MissionProgress: React.FC<MissionProgressProps> = ({
  activeChapterIndex,
  scrollProgress,
  onSelectChapter,
}) => {
  return (
    <nav className="mission-progress" aria-label="Interstellar expedition chapters">
      <div className="mission-progress__track">
        <div
          className="mission-progress__fill"
          style={{ height: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>
      <ul className="mission-progress__list">
        {EXPEDITION_CHAPTERS.map((ch, idx) => {
          const isCurrent = idx === activeChapterIndex;
          return (
            <li key={ch.id}>
              <button
                type="button"
                className={`mission-progress__item ${isCurrent ? 'is-active' : ''}`}
                onClick={() => onSelectChapter(ch.id, ch.route)}
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`${ch.code}: ${ch.planet} — ${ch.title}`}
              >
                <span className="mission-progress__dot" aria-hidden="true" />
                <span className="mission-progress__meta">
                  <span className="font-mono mission-progress__code">
                    {ch.code} · {ch.planet}
                  </span>
                  <span className="mission-progress__label">{ch.title}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

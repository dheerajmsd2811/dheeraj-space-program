import React, { useState } from 'react';
import type { ProjectItem } from '../../data/projects';

interface ProjectCoverProps {
  project: ProjectItem;
  className?: string;
}

export const ProjectCover: React.FC<ProjectCoverProps> = ({ project, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.image) && !imgFailed;

  if (showImage) {
    return (
      <div className={`project-cover ${className}`} style={{ position: 'relative', overflow: 'hidden', background: '#0A1224' }}>
        <img
          src={project.image}
          alt={`${project.title} — ${project.category} preview`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
        />
      </div>
    );
  }

  // Architectural Mission Wireframe Card fallback when no screenshot exists
  return (
    <div
      className={`project-cover project-cover--fallback ${className}`}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: `radial-gradient(circle at 80% 20%, ${project.accent}24, #0A1224 62%, #05070D)`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '22px',
        borderBottom: '1px solid rgba(140, 203, 255, 0.14)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <span className="font-mono" style={{ fontSize: '0.68rem', letterSpacing: '0.14em', color: '#8CCBFF' }}>
          {project.missionNumber}
        </span>
        <span className="font-mono" style={{ fontSize: '0.68rem', color: '#AAB5C4' }}>
          {project.region.toUpperCase()}
        </span>
      </div>
      <div>
        <div className="font-mono" style={{ fontSize: '0.7rem', color: project.accent, marginBottom: 4 }}>
          {project.domain}
        </div>
        <div className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700, color: '#F3F5F7' }}>
          {project.title}
        </div>
        <div style={{ fontSize: '0.84rem', color: '#AAB5C4', marginTop: 4 }}>{project.kicker}</div>
      </div>
    </div>
  );
};

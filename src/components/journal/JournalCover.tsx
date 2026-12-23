import React from 'react';
import type { BlogArticleData } from '../../data/blogs';

interface JournalCoverProps {
  article: BlogArticleData;
  tall?: boolean;
}

export const JournalCover: React.FC<JournalCoverProps> = ({ article, tall = false }) => {
  const height = tall ? 320 : 200;

  return (
    <div
      style={{
        position: 'relative',
        height,
        overflow: 'hidden',
        background: `radial-gradient(circle at 75% 25%, ${article.accentColor}26, #0A1224 58%, #05070D)`,
        borderBottom: '1px solid rgba(140, 203, 255, 0.16)',
      }}
    >
      <svg
        viewBox="0 0 640 320"
        preserveAspectRatio="xMidYMid slice"
        width="100%"
        height="100%"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`jc-${article.slug}`} cx="72%" cy="32%" r="55%">
            <stop offset="0%" stopColor={article.accentColor} stopOpacity="0.34" />
            <stop offset="100%" stopColor="#05070D" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="320" fill={`url(#jc-${article.slug})`} />

        {/* Technical telemetry grid */}
        <g stroke="rgba(140,203,255,0.08)" strokeWidth="1">
          <line x1="0" y1="80" x2="640" y2="80" />
          <line x1="0" y1="160" x2="640" y2="160" />
          <line x1="0" y1="240" x2="640" y2="240" />
          <line x1="160" y1="0" x2="160" y2="320" />
          <line x1="320" y1="0" x2="320" y2="320" />
          <line x1="480" y1="0" x2="480" y2="320" />
        </g>

        {/* Orbital plate artwork */}
        <g transform="translate(460, 155)" opacity="0.88">
          <circle r="115" fill="none" stroke="rgba(140,203,255,0.22)" strokeDasharray="5 6" />
          <circle r="82" fill="none" stroke={article.accentColor} strokeOpacity="0.45" />
          <circle r="44" fill="#0A1224" stroke="#8CCBFF" strokeWidth="1.5" />
          <circle cx="82" cy="0" r="5" fill={article.accentColor} />
          <circle cx="-55" cy="-60" r="3" fill="#5CE1E6" />
        </g>

        {/* Distant star pins */}
        <g fill="#F3F5F7" opacity="0.7">
          <circle cx="84" cy="64" r="1.4" />
          <circle cx="142" cy="212" r="1.2" />
          <circle cx="248" cy="48" r="1.6" />
          <circle cx="290" cy="248" r="1.2" />
          <circle cx="58" cy="264" r="1.5" />
        </g>
      </svg>

      <div
        style={{
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 14,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <span className="font-mono" style={{ fontSize: '0.68rem', letterSpacing: '0.12em', color: '#8CCBFF' }}>
          {article.journalCode}
        </span>
        <span className="tag-chip tag-chip--silver">{article.editorialStatus}</span>
      </div>
    </div>
  );
};

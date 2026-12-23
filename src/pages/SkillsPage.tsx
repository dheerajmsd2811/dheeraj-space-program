import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Cpu, Info } from 'lucide-react';
import { SKILL_SUBSYSTEMS } from '../data/skills';
import { SITE_URL } from '../data/profile';
import { useRouter } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { PlanetarySphere } from '../components/home/PlanetarySphere';
import './Pages.css';

export const SkillsPage: React.FC = () => {
  const { navigate } = useRouter();
  const [selectedSubsystem, setSelectedSubsystem] = useState<string>('all');
  const [expandedSkillId, setExpandedSkillId] = useState<string>('wordpress');
  const [hoveredSubsystemId, setHoveredSubsystemId] = useState<string | null>(null);

  usePageSeo({
    title: 'Spacecraft Systems (Skills) | WordPress, Shopify, Frontend & UI/UX — Dheeraj Kumar',
    description:
      'Verified technical capabilities across Frontend Systems, WordPress & Elementor Engineering, Shopify E-Commerce, UI/UX Design, and On-Page SEO.',
    canonicalPath: '/skills/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Spacecraft Systems — Technical Capabilities',
      url: `${SITE_URL}/skills/`,
    },
  });

  const visibleSubsystems =
    selectedSubsystem === 'all'
      ? SKILL_SUBSYSTEMS
      : SKILL_SUBSYSTEMS.filter((s) => s.id === selectedSubsystem);

  const activeDiagramId = hoveredSubsystemId || (selectedSubsystem === 'all' ? 'workflow' : selectedSubsystem);

  return (
    <div className="page-shell">
      <section className="container page-hero">
        <div className="page-hero__top">
          <PlanetarySphere variant="venus" size={108} label="Venus — Spacecraft Systems" />
          <div className="page-hero__title-wrap">
            <span className="telemetry-label telemetry-label--orange">
              <span className="telemetry-dot telemetry-dot--orange" />
              VENUS SECTOR · SPACECRAFT SYSTEMS DIAGNOSTICS
            </span>
            <h1 className="display-xl">Spacecraft Systems</h1>
            <p className="lead-copy page-hero__sub">
              Every verified technology in Dheeraj’s stack operates as an onboard spacecraft subsystem — documented
              honestly by production role without fabricated percentages.
            </p>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="systems-filter-row" role="tablist" aria-label="Filter spacecraft subsystems">
          <button
            type="button"
            role="tab"
            aria-selected={selectedSubsystem === 'all'}
            className={`filter-pill ${selectedSubsystem === 'all' ? 'is-active' : ''}`}
            onClick={() => setSelectedSubsystem('all')}
          >
            All Subsystems ({SKILL_SUBSYSTEMS.length})
          </button>
          {SKILL_SUBSYSTEMS.map((sub) => (
            <button
              key={sub.id}
              type="button"
              role="tab"
              aria-selected={selectedSubsystem === sub.id}
              className={`filter-pill ${selectedSubsystem === sub.id ? 'is-active' : ''}`}
              onClick={() => setSelectedSubsystem(sub.id)}
            >
              {sub.shortTitle}
            </button>
          ))}
        </div>

        <div className="systems-layout">
          {/* Interactive Spacecraft Schematic Diagram */}
          <aside className="mission-panel panel-corners systems-diagram-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span className="telemetry-label">
                <Cpu size={14} aria-hidden="true" />
                ONBOARD SCHEMATIC
              </span>
              <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                CLICK NODE TO FILTER
              </span>
            </div>

            <svg
              viewBox="0 0 640 360"
              className="systems-diagram-svg"
              role="img"
              aria-label="Interactive spacecraft subsystem schematic diagram"
            >
              {/* Spacecraft hull outline */}
              <path
                d="M90 180 L210 70 H450 L570 180 L450 290 H210 Z"
                fill="rgba(10, 18, 36, 0.65)"
                stroke="rgba(140, 203, 255, 0.25)"
                strokeWidth="1.5"
              />
              {/* Animated/Highlighted Bus Connections */}
              {SKILL_SUBSYSTEMS.filter((s) => s.id !== 'workflow').map((sub) => {
                const isActive = activeDiagramId === sub.id || activeDiagramId === 'workflow';
                return (
                  <line
                    key={`bus-${sub.id}`}
                    x1={320}
                    y1={185}
                    x2={sub.diagramNode.x}
                    y2={sub.diagramNode.y}
                    stroke={isActive ? '#FC3D21' : 'rgba(140, 203, 255, 0.28)'}
                    strokeWidth={isActive ? 2.2 : 1.2}
                    strokeDasharray="6 4"
                  />
                );
              })}

              {/* Subsystem Nodes */}
              {SKILL_SUBSYSTEMS.map((sub) => {
                const isSelected = selectedSubsystem === sub.id || activeDiagramId === sub.id;
                return (
                  <g
                    key={sub.id}
                    className="systems-node"
                    transform={`translate(${sub.diagramNode.x}, ${sub.diagramNode.y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Filter by ${sub.title}`}
                    onMouseEnter={() => setHoveredSubsystemId(sub.id)}
                    onMouseLeave={() => setHoveredSubsystemId(null)}
                    onClick={() => setSelectedSubsystem(selectedSubsystem === sub.id ? 'all' : sub.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSubsystem(selectedSubsystem === sub.id ? 'all' : sub.id);
                      }
                    }}
                  >
                    <circle
                      r={isSelected ? 34 : 28}
                      fill={isSelected ? 'rgba(252, 61, 33, 0.18)' : 'rgba(22, 58, 99, 0.6)'}
                      stroke={isSelected ? '#FC3D21' : '#8CCBFF'}
                      strokeWidth={isSelected ? 2 : 1.3}
                    />
                    <circle r="5" fill={isSelected ? '#FC3D21' : '#5CE1E6'} />
                    <text
                      y={48}
                      textAnchor="middle"
                      fill="#F3F5F7"
                      fontSize="11.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {sub.shortTitle.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div
              style={{
                marginTop: 16,
                padding: '12px 14px',
                borderRadius: 6,
                background: 'rgba(5, 7, 13, 0.55)',
                border: '1px solid rgba(140, 203, 255, 0.12)',
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
                fontSize: '0.84rem',
                color: 'var(--text-silver)',
              }}
            >
              <Info size={16} color="#8CCBFF" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
              <span>
                Looking for structured service packages &amp; deliverables? Visit the{' '}
                <button
                  type="button"
                  onClick={() => navigate('/services/', { planetLabel: 'VENUS' })}
                  style={{
                    background: 'none',
                    border: 0,
                    padding: 0,
                    color: 'var(--accent-ice)',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                  }}
                >
                  full Services directory
                </button>
                .
              </span>
            </div>
          </aside>

          {/* Specification Panels */}
          <div style={{ display: 'grid', gap: 22 }}>
            {visibleSubsystems.map((sub) => (
              <section key={sub.id} className="mission-panel panel-corners" style={{ padding: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <span className="telemetry-label telemetry-label--orange">{sub.code}</span>
                  <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)' }}>
                    {sub.role}
                  </span>
                </div>
                <h2 className="display-md" style={{ marginTop: 8 }}>{sub.title}</h2>
                <p style={{ color: 'var(--text-silver)', marginTop: 8 }}>{sub.summary}</p>

                <div className="skill-cards-stack">
                  {sub.skills.map((skill) => {
                    const isOpen = expandedSkillId === skill.id;
                    return (
                      <article
                        key={skill.id}
                        className="skill-spec-card"
                        style={{
                          background: 'rgba(5, 7, 13, 0.58)',
                          border: isOpen
                            ? '1px solid rgba(252, 61, 33, 0.45)'
                            : '1px solid rgba(140, 203, 255, 0.14)',
                          borderRadius: 8,
                        }}
                      >
                        <button
                          type="button"
                          className="skill-spec-card__toggle"
                          aria-expanded={isOpen}
                          onClick={() => setExpandedSkillId(isOpen ? '' : skill.id)}
                          title="Expand technical specification"
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                            <strong style={{ fontSize: '1rem', color: 'var(--text-orbital)' }}>{skill.name}</strong>
                            <span className="tag-chip tag-chip--silver">{skill.status}</span>
                          </div>
                          {isOpen ? (
                            <ChevronUp size={16} color="#8CCBFF" aria-hidden="true" />
                          ) : (
                            <ChevronDown size={16} color="#8CCBFF" aria-hidden="true" />
                          )}
                        </button>

                        {isOpen && (
                          <div style={{ display: 'grid', gap: 10, paddingTop: 6 }}>
                            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-silver)' }}>
                              {skill.summary}
                            </p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                              {skill.applications.map((app) => (
                                <span key={app} className="tag-chip">
                                  {app}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate('/projects/', { planetLabel: 'MARS' })}
              >
                See Systems in Live Missions
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/services/', { planetLabel: 'VENUS' })}
              >
                Explore 6 Service Modules
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

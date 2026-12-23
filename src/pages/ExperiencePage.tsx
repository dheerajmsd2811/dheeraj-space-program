import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { EXPERIENCE_PHASES } from '../data/experience';
import { SITE_URL } from '../data/profile';
import { useRouter } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { PlanetarySphere } from '../components/home/PlanetarySphere';
import './Pages.css';

export const ExperiencePage: React.FC = () => {
  const { navigate } = useRouter();
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCE_PHASES[0].id);

  usePageSeo({
    title: 'Mission History (Experience) — 5+ Years in Web & WordPress Engineering | Dheeraj Kumar',
    description:
      'Career timeline across Bova Technologies (KlipIt), Shopamarketing, Buzzzcraft, and Brandshark.',
    canonicalPath: '/experience/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Mission History — Work Experience',
      url: `${SITE_URL}/experience/`,
    },
  });

  return (
    <div className="page-shell">
      <section className="container page-hero">
        <div className="page-hero__top">
          <PlanetarySphere variant="jupiter" size={112} label="Jupiter — Mission History" />
          <div className="page-hero__title-wrap">
            <span className="telemetry-label telemetry-label--orange">
              <span className="telemetry-dot telemetry-dot--orange" />
              JUPITER SECTOR · MISSION HISTORY TIMELINE
            </span>
            <h1 className="display-xl">Mission History</h1>
            <p className="lead-copy page-hero__sub">
              5+ years of verified web engineering across agency teams and product builds — from initial front-end
              delivery at Brandshark to current work at Bova Technologies (KlipIt).
            </p>
          </div>
        </div>
      </section>

      <section className="container-narrow">
        <div className="timeline-track">
          {EXPERIENCE_PHASES.map((phase) => {
            const isOpen = expandedId === phase.id;
            const isActive = phase.status === 'ACTIVE MISSION';
            return (
              <article
                key={phase.id}
                className={`mission-panel panel-corners timeline-node ${isActive ? 'is-active' : ''}`}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }}>
                  <span className={`telemetry-label ${isActive ? 'telemetry-label--orange' : ''}`}>
                    {phase.phaseCode}
                  </span>
                  <span className={`tag-chip ${isActive ? 'tag-chip--orange' : 'tag-chip--silver'}`}>
                    {phase.status}
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: 10,
                    marginTop: 10,
                  }}
                >
                  <div>
                    <h2 className="display-md">{phase.role}</h2>
                    <div style={{ color: 'var(--accent-ice)', fontWeight: 500, marginTop: 2 }}>
                      {phase.company} · <span style={{ color: 'var(--text-muted)' }}>{phase.location}</span>
                    </div>
                  </div>
                  <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-silver)' }}>
                    {phase.period}
                  </span>
                </div>

                <p style={{ color: 'var(--text-silver)', marginTop: 12 }}>{phase.summary}</p>

                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ minHeight: 36, padding: '6px 12px', marginTop: 4 }}
                  aria-expanded={isOpen}
                  onClick={() => setExpandedId(isOpen ? '' : phase.id)}
                >
                  {isOpen ? 'Hide Mission Details' : 'Inspect Mission Details'}
                  {isOpen ? <ChevronUp size={14} aria-hidden="true" /> : <ChevronDown size={14} aria-hidden="true" />}
                </button>

                {isOpen && (
                  <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border-hairline)' }}>
                    <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-ice)', marginBottom: 8 }}>
                      MISSION RESPONSIBILITIES
                    </div>
                    <ul style={{ margin: '0 0 14px', paddingLeft: 18, color: 'var(--text-silver)' }}>
                      {phase.responsibilities.map((r) => (
                        <li key={r} style={{ marginBottom: 4 }}>
                          {r}
                        </li>
                      ))}
                    </ul>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {phase.technologies.map((tech) => (
                        <span key={tech} className="tag-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 36 }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/projects/', { planetLabel: 'MARS' })}
          >
            Inspect Shipped Projects
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/testimonials/', { planetLabel: 'URANUS' })}
          >
            Read Colleague &amp; Client Feedback
          </button>
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { EDUCATION_RECORDS, CONTINUOUS_DISCIPLINES } from '../data/education';
import { SITE_URL } from '../data/profile';
import { useRouter } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { PlanetarySphere } from '../components/home/PlanetarySphere';
import './Pages.css';

export const EducationPage: React.FC = () => {
  const { navigate } = useRouter();

  usePageSeo({
    title: 'Space Academy (Education) — BSc UX Design & Development | Dheeraj Kumar',
    description:
      'Academic foundation in UX Design & Development and core engineering disciplines.',
    canonicalPath: '/education/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Space Academy — Education Record',
      url: `${SITE_URL}/education/`,
    },
  });

  return (
    <div className="page-shell">
      <section className="container page-hero">
        <div className="page-hero__top">
          <PlanetarySphere variant="saturn" size={112} label="Saturn — Space Academy" />
          <div className="page-hero__title-wrap">
            <span className="telemetry-label telemetry-label--orange">
              <span className="telemetry-dot telemetry-dot--orange" />
              SATURN SECTOR · SPACE ACADEMY
            </span>
            <h1 className="display-xl">Space Academy</h1>
            <p className="lead-copy page-hero__sub">
              Formal academic grounding in user experience design, visual systems, interface prototyping, and web
              engineering.
            </p>
          </div>
        </div>
      </section>

      <section className="container">
        <div style={{ display: 'grid', gap: 24, marginBottom: 42 }}>
          {EDUCATION_RECORDS.map((edu) => (
            <article key={edu.id} className="mission-panel panel-corners" style={{ padding: 'clamp(24px, 4vw, 38px)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
                <span className="telemetry-label telemetry-label--orange">
                  <GraduationCap size={15} aria-hidden="true" />
                  {edu.code}
                </span>
                <span className="tag-chip">{edu.period}</span>
              </div>
              <h2 className="display-lg" style={{ marginTop: 12 }}>{edu.title}</h2>
              <p className="font-mono" style={{ color: 'var(--accent-ice)', fontSize: '0.82rem', marginTop: 6 }}>
                {edu.institution}
              </p>
              <p className="lead-copy" style={{ marginTop: 12 }}>{edu.summary}</p>
              <div className="two-col-grid" style={{ marginTop: 20 }}>
                {edu.pillars.map((pillar, i) => (
                  <div
                    key={pillar}
                    style={{
                      padding: '12px 16px',
                      borderRadius: 8,
                      background: 'rgba(5, 7, 13, 0.55)',
                      border: '1px solid rgba(140, 203, 255, 0.14)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <span className="font-mono" style={{ color: 'var(--accent-orange)', fontSize: '0.76rem' }}>
                      0{i + 1}
                    </span>
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="section-header">
          <span className="telemetry-label">CORE ENGINEERING TRACKS</span>
          <h2 className="display-md">Applied Practice Across 100+ Production Websites</h2>
        </div>

        <div className="three-col-grid">
          {CONTINUOUS_DISCIPLINES.map((track) => (
            <article key={track.code} className="mission-panel" style={{ padding: 24 }}>
              <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-orange)' }}>
                {track.code}
              </span>
              <h3 className="display-md" style={{ marginTop: 8 }}>{track.title}</h3>
              <p style={{ color: 'var(--text-silver)' }}>{track.summary}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {track.tools.map((t) => (
                  <span key={t} className="tag-chip">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 36 }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/skills/', { planetLabel: 'VENUS' })}
          >
            Inspect Spacecraft Systems
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/experience/', { planetLabel: 'JUPITER' })}
          >
            View Career Timeline
          </button>
        </div>
      </section>
    </div>
  );
};

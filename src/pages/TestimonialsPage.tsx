import React from 'react';
import { ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';
import { SITE_URL } from '../data/profile';
import { useRouter } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { PlanetarySphere } from '../components/home/PlanetarySphere';
import './Pages.css';

export const TestimonialsPage: React.FC = () => {
  const { navigate } = useRouter();

  usePageSeo({
    title: 'Mission Control Recognition (Testimonials) | Dheeraj Kumar',
    description:
      'Verified client and teammate endorsements from Buzzzcraft, Shopamarketing, and ABC Tech Solutions.',
    canonicalPath: '/testimonials/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Mission Control Recognition — Testimonials',
      url: `${SITE_URL}/testimonials/`,
    },
  });

  return (
    <div className="page-shell">
      <section className="container page-hero">
        <div className="page-hero__top">
          <PlanetarySphere variant="uranus" size={108} label="Uranus — Testimonials" />
          <div className="page-hero__title-wrap">
            <span className="telemetry-label telemetry-label--orange">
              <span className="telemetry-dot telemetry-dot--orange" />
              URANUS SECTOR · MISSION CONTROL RECOGNITION
            </span>
            <h1 className="display-xl">Mission Recognition</h1>
            <p className="lead-copy page-hero__sub">
              Verified commendations and collaborative feedback from agency leadership, designers, and engineering
              teammates.
            </p>
          </div>
        </div>
      </section>

      <section className="container">
        <div style={{ display: 'grid', gap: 24 }}>
          {TESTIMONIALS.map((t) => (
            <article
              key={t.id}
              className="mission-panel panel-corners"
              style={{ padding: 'clamp(24px, 4vw, 40px)', display: 'grid', gap: 16 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <span className="telemetry-label">{t.code}</span>
                <Quote size={24} color="#FC3D21" aria-hidden="true" />
              </div>
              <blockquote style={{ margin: 0, fontSize: 'clamp(1.08rem, 1.8vw, 1.38rem)', lineHeight: 1.58 }}>
                “{t.quote}”
              </blockquote>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <div>
                  <strong style={{ fontSize: '1.02rem' }}>{t.author}</strong>
                  <div style={{ color: 'var(--accent-ice)', fontSize: '0.88rem' }}>
                    {t.role} · {t.company}
                  </div>
                </div>
                <span className="tag-chip tag-chip--silver">VERIFIED ENDORSEMENT</span>
              </div>
            </article>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 36 }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/contact/', { planetLabel: 'DEEP SPACE STATION' })}
          >
            Start a Mission Together
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/projects/', { planetLabel: 'MARS' })}
          >
            Explore Mission Archives
          </button>
        </div>
      </section>
    </div>
  );
};

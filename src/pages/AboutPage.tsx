import React from 'react';
import { ArrowRight, ExternalLink, MapPin, ShieldCheck } from 'lucide-react';
import { PROFILE, SITE_URL } from '../data/profile';
import { EXPERIENCE_PHASES } from '../data/experience';
import { EDUCATION_RECORDS, CONTINUOUS_DISCIPLINES } from '../data/education';
import { useRouter } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { PlanetarySphere } from '../components/home/PlanetarySphere';
import './Pages.css';

export const AboutPage: React.FC = () => {
  const { navigate } = useRouter();

  usePageSeo({
    title: 'About Dheeraj Kumar | Astronaut Mission Profile — Developer Space Program',
    description: PROFILE.aboutLead,
    canonicalPath: '/about/',
    ogType: 'profile',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: `${SITE_URL}/about/`,
      mainEntity: {
        '@type': 'Person',
        name: PROFILE.name,
        jobTitle: PROFILE.role,
        url: `${SITE_URL}/about/`,
      },
    },
  });

  return (
    <div className="page-shell">
      <section className="container page-hero">
        <div className="page-hero__top">
          <PlanetarySphere variant="mercury" size={108} label="Mercury — Crew Profile" />
          <div className="page-hero__title-wrap">
            <span className="telemetry-label telemetry-label--orange">
              <span className="telemetry-dot telemetry-dot--orange" />
              MERCURY SECTOR · ASTRONAUT MISSION PROFILE
            </span>
            <h1 className="display-xl">{PROFILE.crewMember}</h1>
            <p className="font-mono" style={{ color: 'var(--accent-cyan)', margin: 0, fontSize: '0.84rem' }}>
              {PROFILE.crewRole} · {PROFILE.crewSpecialty}
            </p>
            <p className="lead-copy page-hero__sub">{PROFILE.aboutLead}</p>
          </div>
        </div>
      </section>

      <section className="container" style={{ marginBottom: 56 }}>
        <div className="astronaut-grid">
          <aside className="mission-panel panel-corners astronaut-id-card">
            <div className="astronaut-id-card__photo">
              <img
                src={PROFILE.images.portrait}
                alt="Portrait of Dheeraj Kumar — Web Developer and UI/UX Designer"
              />
              <div className="astronaut-id-card__badge">
                <span>ID: DEV-001</span>
                <span>{PROFILE.shortLocation.toUpperCase()}</span>
              </div>
            </div>

            <ul className="astronaut-facts">
              <li>
                <span>Name</span>
                <strong>{PROFILE.name}</strong>
              </li>
              <li>
                <span>Born</span>
                <span>{PROFILE.dob} · {PROFILE.bornIn}</span>
              </li>
              <li>
                <span>Base Coordinates</span>
                <span className="font-mono">{PROFILE.coordinates}</span>
              </li>
              <li>
                <span>Education</span>
                <span>{PROFILE.education}</span>
              </li>
              <li>
                <span>Delivery Record</span>
                <span>{PROFILE.yearsExperience} Years · {PROFILE.websitesLive} Sites</span>
              </li>
              <li>
                <span>Status</span>
                <span style={{ color: 'var(--accent-cyan)' }}>{PROFILE.availability}</span>
              </li>
            </ul>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate('/contact/', { planetLabel: 'DEEP SPACE STATION' })}
            >
              Start a Project
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </aside>

          <div style={{ display: 'grid', gap: 24 }}>
            <article className="mission-panel panel-corners astronaut-bio-panel">
              <span className="telemetry-label">
                <ShieldCheck size={14} aria-hidden="true" />
                PROFESSIONAL BIOGRAPHY &amp; ENGINEERING PHILOSOPHY
              </span>
              <h2 className="display-md">Bridging Visual Hierarchy with Practical Web Engineering</h2>

              {PROFILE.aboutParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}

              <div className="astronaut-philosophy">
                <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-orange)' }}>
                  DESIGN PHILOSOPHY
                </span>
                <p style={{ margin: '6px 0 0', color: 'var(--text-orbital)', fontWeight: 500 }}>
                  “{PROFILE.designPhilosophy}”
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 6 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate('/projects/', { planetLabel: 'MARS' })}
                >
                  Inspect 12 Mission Archives
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => navigate('/skills/', { planetLabel: 'VENUS' })}
                >
                  Inspect Spacecraft Systems
                </button>
                <a
                  href={PROFILE.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <MapPin size={14} aria-hidden="true" />
                  Bengaluru Base
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </article>

            <div className="three-col-grid">
              {CONTINUOUS_DISCIPLINES.map((disc) => (
                <article key={disc.code} className="mission-panel" style={{ padding: 20 }}>
                  <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--accent-orange)' }}>
                    {disc.code}
                  </span>
                  <h3 style={{ margin: '6px 0 8px', fontSize: '1.05rem' }}>{disc.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-silver)' }}>{disc.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="two-col-grid">
          <div className="mission-panel" style={{ padding: 26 }}>
            <span className="telemetry-label">FLIGHT LOG SUMMARY</span>
            <h2 className="display-md" style={{ margin: '8px 0 16px' }}>Career Timeline</h2>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 14 }}>
              {EXPERIENCE_PHASES.map((exp) => (
                <li key={exp.id} style={{ borderBottom: '1px solid rgba(140,203,255,0.1)', paddingBottom: 12 }}>
                  <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--accent-ice)' }}>
                    {exp.period}
                  </div>
                  <strong>{exp.role}</strong> — {exp.company}
                  <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--text-silver)' }}>{exp.summary}</p>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ marginTop: 16 }}
              onClick={() => navigate('/experience/', { planetLabel: 'JUPITER' })}
            >
              Open Experience Sector
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="mission-panel" style={{ padding: 26 }}>
            <span className="telemetry-label">SPACE ACADEMY</span>
            <h2 className="display-md" style={{ margin: '8px 0 16px' }}>Academic Background</h2>
            {EDUCATION_RECORDS.map((edu) => (
              <div key={edu.id}>
                <span className="tag-chip tag-chip--orange">{edu.code}</span>
                <h3 style={{ margin: '10px 0 6px' }}>{edu.title}</h3>
                <p style={{ color: 'var(--text-silver)' }}>{edu.summary}</p>
                <ul style={{ color: 'var(--text-silver)', paddingLeft: 18 }}>
                  {edu.pillars.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-ghost"
              style={{ marginTop: 12 }}
              onClick={() => navigate('/education/', { planetLabel: 'SATURN' })}
            >
              Explore Education Sector
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

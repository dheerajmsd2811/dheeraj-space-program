import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { LOCATION_PAGES, SERVICES } from '../data/services';
import { PROJECTS } from '../data/projects';
import { SITE_URL } from '../data/profile';
import { useRouter } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { PlanetarySphere } from '../components/home/PlanetarySphere';
import { ProjectCover } from '../components/shared/ProjectCover';
import './Pages.css';

interface ServicesPageProps {
  slug?: string;
  locationSlug?: 'freelance-web-developer-bangalore' | 'freelance-web-developer-india';
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ slug, locationSlug }) => {
  const { navigate } = useRouter();
  const [activeTabIdx, setActiveTabIdx] = useState(0);

  const locationData = locationSlug
    ? LOCATION_PAGES.find((l) => l.slug === locationSlug)
    : undefined;
  const serviceData = slug ? SERVICES.find((s) => s.slug === slug) : undefined;

  const activeDetail = locationData || serviceData;

  usePageSeo({
    title: activeDetail
      ? `${activeDetail.headline} | Dheeraj Kumar`
      : 'Web Design & Development Services in Bangalore | Dheeraj Kumar',
    description: activeDetail
      ? activeDetail.intro
      : 'UI/UX Design, Web Development, Shopify Development, Responsive Design, CMS Development, and Website Management.',
    canonicalPath: locationData
      ? `/${locationData.slug}/`
      : serviceData
      ? `/services/${serviceData.slug}/`
      : '/services/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: activeDetail ? activeDetail.title : 'Web Design & Development Services',
      provider: { '@type': 'Person', name: 'Dheeraj Kumar', url: SITE_URL },
      url: `${SITE_URL}${
        locationData
          ? `/${locationData.slug}/`
          : serviceData
          ? `/services/${serviceData.slug}/`
          : '/services/'
      }`,
    },
  });

  if (activeDetail) {
    const featured =
      serviceData?.featuredProjectIds
        ? PROJECTS.filter((p) => serviceData.featuredProjectIds?.includes(p.id))
        : locationData
        ? PROJECTS.slice(0, 4)
        : [];
    const inquiryParam = serviceData ? `?service=${encodeURIComponent(serviceData.title)}` : '';

    return (
      <div className="page-shell">
        <div className="container">
          <button
            type="button"
            className="btn btn-ghost"
            style={{ marginBottom: 22 }}
            onClick={() => navigate('/services/', { planetLabel: 'VENUS' })}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            All Engineering Services
          </button>

          <div className="section-header">
            <span className="telemetry-label telemetry-label--orange">
              {locationData ? locationData.regionLabel : `VENUS SECTOR · SERVICE ${serviceData?.index}`}
            </span>
            <h1 className="display-xl">{activeDetail.headline}</h1>
            <p className="lead-copy" style={{ margin: 0, maxWidth: '66ch' }}>
              {activeDetail.intro}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 8 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate(`/contact/${inquiryParam}`, { planetLabel: 'DEEP SPACE STATION' })}
              >
                Get a Quote
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/projects/', { planetLabel: 'MARS' })}
              >
                See My Work
              </button>
            </div>
          </div>

          <div className="two-col-grid" style={{ marginBottom: 42 }}>
            <article className="mission-panel panel-corners" style={{ padding: 28 }}>
              <span className="telemetry-label">OVERVIEW</span>
              <h2 className="display-md" style={{ marginTop: 8 }}>{activeDetail.approachTitle}</h2>
              {activeDetail.approachCopy.map((p, i) => (
                <p key={i} style={{ color: 'var(--text-silver)' }}>
                  {p}
                </p>
              ))}
            </article>

            <article className="mission-panel" style={{ padding: 28 }}>
              <span className="telemetry-label">WHAT’S INCLUDED</span>
              <h2 className="display-md" style={{ marginTop: 8 }}>Deliverables &amp; Scope</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'grid', gap: 10 }}>
                {activeDetail.included.map((item) => (
                  <li key={item} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', color: 'var(--text-silver)' }}>
                    <CheckCircle2 size={17} color="#5CE1E6" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {featured.length > 0 && (
            <section style={{ marginBottom: 48 }}>
              <div className="section-header">
                <span className="telemetry-label">SELECTED WORK</span>
                <h2 className="display-md">Related Shipped Missions</h2>
              </div>
              <div className="two-col-grid">
                {featured.map((p) => (
                  <article key={p.id} className="mission-panel mission-panel--interactive" style={{ overflow: 'hidden' }}>
                    <div style={{ height: 190 }}>
                      <ProjectCover project={p} />
                    </div>
                    <div style={{ padding: 20 }}>
                      <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-orange)' }}>
                        {p.missionNumber} · {p.region}
                      </div>
                      <h3 style={{ margin: '6px 0' }}>{p.title}</h3>
                      <p style={{ margin: '0 0 12px', color: 'var(--text-silver)', fontSize: '0.9rem' }}>
                        {p.summary}
                      </p>
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost"
                        style={{ minHeight: 36, padding: '6px 12px' }}
                      >
                        {p.domain}
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <section style={{ marginBottom: 48 }}>
            <div className="section-header">
              <span className="telemetry-label">PROCESS</span>
              <h2 className="display-md">How We Work Together</h2>
            </div>
            <div className="two-col-grid">
              {activeDetail.process.map((step) => (
                <article key={step.step} className="mission-panel" style={{ padding: 22 }}>
                  <span className="font-mono" style={{ color: 'var(--accent-orange)', fontSize: '0.78rem' }}>
                    STEP {step.step}
                  </span>
                  <h3 style={{ margin: '6px 0 8px' }}>{step.title}</h3>
                  <p style={{ margin: 0, color: 'var(--text-silver)' }}>{step.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section style={{ marginBottom: 48 }}>
            <div className="section-header">
              <span className="telemetry-label">COMMON QUESTIONS</span>
              <h2 className="display-md">Service FAQ</h2>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {activeDetail.faqs.map((faq) => (
                <article key={faq.q} className="mission-panel" style={{ padding: 20 }}>
                  <h3 style={{ margin: '0 0 8px', fontSize: '1.04rem' }}>{faq.q}</h3>
                  <p style={{ margin: 0, color: 'var(--text-silver)' }}>{faq.a}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  const currentService = SERVICES[activeTabIdx] || SERVICES[0];

  return (
    <div className="page-shell">
      <section className="container page-hero">
        <div className="page-hero__top">
          <PlanetarySphere variant="venus" size={108} label="Venus — Services" />
          <div className="page-hero__title-wrap">
            <span className="telemetry-label telemetry-label--orange">
              <span className="telemetry-dot telemetry-dot--orange" />
              VENUS SECTOR · CAPABILITIES &amp; SERVICES
            </span>
            <h1 className="display-xl">Engineering Services</h1>
            <p className="lead-copy page-hero__sub">
              Six specialized web design, WordPress, Shopify, and maintenance capabilities delivered for clients across
              India, Australia, and the UAE.
            </p>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="mission-panel panel-corners service-console" style={{ marginBottom: 36 }}>
          <div className="service-console__body">
            <div className="service-console__tabs" role="tablist" aria-label="Services list">
              {SERVICES.map((svc, idx) => (
                <button
                  key={svc.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeTabIdx}
                  className={`service-console__tab ${idx === activeTabIdx ? 'is-selected' : ''}`}
                  onClick={() => setActiveTabIdx(idx)}
                >
                  <span className="font-mono service-console__tab-idx">{svc.index}</span>
                  <span>{svc.title}</span>
                </button>
              ))}
            </div>

            <div className="service-console__detail" role="tabpanel">
              <span className="font-mono service-console__detail-code">SERVICE {currentService.index}</span>
              <h2 className="display-md">{currentService.title}</h2>
              <p className="lead-copy">{currentService.summary}</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
                {currentService.included.map((inc) => (
                  <li key={inc} style={{ display: 'flex', gap: 8, color: 'var(--text-silver)', fontSize: '0.92rem' }}>
                    <CheckCircle2 size={16} color="#5CE1E6" style={{ flexShrink: 0, marginTop: 3 }} aria-hidden="true" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
              <div className="service-console__links">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() =>
                    navigate(`/contact/?service=${encodeURIComponent(currentService.title)}`, {
                      planetLabel: 'DEEP SPACE STATION',
                    })
                  }
                >
                  Inquire About {currentService.title}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate(`/services/${currentService.slug}/`, { planetLabel: 'VENUS' })}
                >
                  Full {currentService.title} Page
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="three-col-grid">
          {SERVICES.map((svc) => (
            <article key={svc.id} className="mission-panel mission-panel--interactive" style={{ padding: 22, display: 'grid', gap: 10 }}>
              <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-orange)' }}>
                MODULE {svc.index}
              </span>
              <h3 className="display-md">{svc.title}</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-silver)' }}>{svc.shortDesc}</p>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ justifySelf: 'start', marginTop: 6 }}
                onClick={() => navigate(`/services/${svc.slug}/`, { planetLabel: 'VENUS' })}
              >
                Explore Module
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

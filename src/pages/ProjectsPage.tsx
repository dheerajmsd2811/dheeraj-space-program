import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, LayoutGrid, List, Search } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { SITE_URL } from '../data/profile';
import { useRouter } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { PlanetarySphere } from '../components/home/PlanetarySphere';
import { ProjectCover } from '../components/shared/ProjectCover';
import './Pages.css';

interface ProjectsPageProps {
  slug?: string;
}

const CATEGORIES = ['All', 'Shopify', 'Development', 'UI/UX & Dev', 'Design'] as const;

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ slug }) => {
  const { navigate } = useRouter();
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'showcase' | 'index'>('showcase');

  const selectedProject: ProjectItem | undefined = useMemo(
    () => (slug ? PROJECTS.find((p) => p.slug === slug) : undefined),
    [slug]
  );

  usePageSeo({
    title: selectedProject
      ? `${selectedProject.title} (${selectedProject.missionNumber}) | Dheeraj Kumar`
      : 'Mission Archives (Projects) — 12 Shipped Websites & Shopify Stores | Dheeraj Kumar',
    description: selectedProject
      ? selectedProject.summary
      : 'Explore 12 archived websites and Shopify storefronts delivered across India, Australia, and the UAE.',
    canonicalPath: selectedProject ? `/projects/${selectedProject.slug}/` : '/projects/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: selectedProject ? selectedProject.title : 'Mission Archives — Portfolio Projects',
      url: `${SITE_URL}${selectedProject ? `/projects/${selectedProject.slug}/` : '/projects/'}`,
    },
  });

  if (selectedProject) {
    const idx = PROJECTS.findIndex((p) => p.slug === selectedProject.slug);
    const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

    return (
      <div className="page-shell">
        <div className="container">
          <button
            type="button"
            className="btn btn-ghost"
            style={{ marginBottom: 24 }}
            onClick={() => navigate('/projects/', { planetLabel: 'MARS' })}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to Mission Archives
          </button>

          <div className="section-header">
            <span className="telemetry-label telemetry-label--orange">
              <span className="telemetry-dot telemetry-dot--orange" />
              {selectedProject.missionLabel} · {selectedProject.region.toUpperCase()}
            </span>
            <h1 className="display-xl">{selectedProject.title}</h1>
            <p className="lead-copy" style={{ margin: 0, maxWidth: '66ch' }}>
              {selectedProject.description}
            </p>
          </div>

          <div className="case-study-hero-img">
            <ProjectCover project={selectedProject} />
          </div>

          <div className="case-study-grid">
            <div style={{ display: 'grid', gap: 20 }}>
              <article className="mission-panel panel-corners" style={{ padding: 26 }}>
                <span className="telemetry-label">01 · PROBLEM STATEMENT</span>
                <p style={{ color: 'var(--text-silver)', marginBottom: 0 }}>
                  {selectedProject.problemStatement}
                </p>
              </article>

              <article className="mission-panel" style={{ padding: 26 }}>
                <span className="telemetry-label">02 · ENGINEERING CONTRIBUTION</span>
                <p style={{ color: 'var(--text-silver)', marginBottom: 0 }}>
                  {selectedProject.contribution}
                </p>
              </article>

              <article className="mission-panel" style={{ padding: 26 }}>
                <span className="telemetry-label">03 · IMPLEMENTATION DETAILS</span>
                <ul style={{ color: 'var(--text-silver)', paddingLeft: 18, marginBottom: 0 }}>
                  {selectedProject.implementationDetails.map((item) => (
                    <li key={item} style={{ marginBottom: 6 }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>

              <article className="mission-panel" style={{ padding: 26 }}>
                <span className="telemetry-label telemetry-label--orange">04 · VERIFIED MISSION OUTCOME</span>
                <ul style={{ color: 'var(--text-orbital)', paddingLeft: 18, marginBottom: 0 }}>
                  {selectedProject.verifiedResults.map((res) => (
                    <li key={res} style={{ marginBottom: 6 }}>
                      {res}
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            <aside className="mission-panel panel-corners" style={{ padding: 24, display: 'grid', gap: 16 }}>
              <span className="telemetry-label">MISSION TELEMETRY</span>
              <div>
                <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                  CATEGORY
                </div>
                <strong>{selectedProject.category}</strong>
              </div>
              <div>
                <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                  REGION &amp; DOMAIN
                </div>
                <strong>
                  {selectedProject.region} · {selectedProject.domain}
                </strong>
              </div>
              <div>
                <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                  TECHNOLOGIES USED
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {selectedProject.tags.map((t) => (
                    <span key={t} className="tag-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Launch Live Mission Site
                <ExternalLink size={15} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() =>
                  navigate(`/contact/?service=${encodeURIComponent(selectedProject.category)}`, {
                    planetLabel: 'DEEP SPACE STATION',
                  })
                }
              >
                Request Similar Build
              </button>
              <div className="divider-line" />
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => navigate(`/projects/${nextProject.slug}/`, { planetLabel: 'MARS' })}
              >
                Next: {nextProject.title}
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </aside>
          </div>
        </div>
      </div>
    );
  }

  const filtered = PROJECTS.filter((p) => {
    const matchesCat = category === 'All' || p.shortCategory === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.region.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <div className="page-shell">
      <section className="container page-hero">
        <div className="page-hero__top">
          <PlanetarySphere variant="mars" size={108} label="Mars — Mission Archives" />
          <div className="page-hero__title-wrap">
            <span className="telemetry-label telemetry-label--orange">
              <span className="telemetry-dot telemetry-dot--orange" />
              MARS SECTOR · MISSION ARCHIVES
            </span>
            <h1 className="display-xl">Mission Archives</h1>
            <p className="lead-copy page-hero__sub">
              12 archived production builds selected from 100+ live websites delivered across India, Australia, and
              the UAE. Select any mission for its full technical briefing.
            </p>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="mission-panel archive-controls">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="tablist" aria-label="Filter projects">
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.shortCategory === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  className={`filter-pill ${category === cat ? 'is-active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <label className="archive-search-wrap">
              <Search size={15} color="#8CCBFF" aria-hidden="true" />
              <span className="sr-only">Search client or stack</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search client, region, or stack..."
              />
            </label>

            <div style={{ display: 'inline-flex', gap: 6 }}>
              <button
                type="button"
                className={`filter-pill ${viewMode === 'showcase' ? 'is-active' : ''}`}
                onClick={() => setViewMode('showcase')}
                aria-label="Editorial Showcase View"
              >
                <LayoutGrid size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={`filter-pill ${viewMode === 'index' ? 'is-active' : ''}`}
                onClick={() => setViewMode('index')}
                aria-label="Mission Index Table View"
              >
                <List size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <p className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--accent-ice)', marginBottom: 20 }}>
          DISPLAYING {filtered.length} OF {PROJECTS.length} ARCHIVED MISSIONS
        </p>

        {filtered.length === 0 ? (
          <div className="mission-panel" style={{ padding: 36, textAlign: 'center' }}>
            <p className="lead-copy">No missions matched “{query}”. Clear your search filter to inspect all 12 records.</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
            >
              Reset Telemetry Filters
            </button>
          </div>
        ) : viewMode === 'index' ? (
          <div className="mission-panel" style={{ overflowX: 'auto' }}>
            <table className="archive-index-table">
              <thead>
                <tr>
                  <th>Mission</th>
                  <th>Project</th>
                  <th>Category</th>
                  <th>Region</th>
                  <th>Stack</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id}>
                    <td className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--accent-orange)' }}>
                      {p.missionNumber}
                    </td>
                    <td>
                      <strong>{p.title}</strong>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{p.domain}</div>
                    </td>
                    <td>{p.category}</td>
                    <td>{p.region}</td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {p.tags.map((t) => (
                          <span key={t} className="tag-chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          type="button"
                          className="btn btn-ghost"
                          style={{ minHeight: 34, padding: '6px 12px' }}
                          onClick={() => navigate(`/projects/${p.slug}/`, { planetLabel: 'MARS' })}
                        >
                          Case Study
                        </button>
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary"
                          style={{ minHeight: 34, padding: '6px 12px' }}
                        >
                          Live <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mission-archive-list">
            {filtered.map((p) => (
              <article key={p.id} className="mission-panel mission-panel--interactive mission-showcase">
                <ProjectCover project={p} className="mission-showcase__media" />
                <div className="mission-showcase__body">
                  <div className="mission-showcase__meta">
                    <span className="telemetry-label telemetry-label--orange">{p.missionLabel}</span>
                    <span className="tag-chip tag-chip--silver">{p.region}</span>
                  </div>
                  <h2 className="display-md">{p.title}</h2>
                  <p style={{ margin: 0, color: 'var(--text-silver)' }}>{p.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {p.tags.map((t) => (
                      <span key={t} className="tag-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mission-showcase__actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => navigate(`/projects/${p.slug}/`, { planetLabel: 'MARS' })}
                    >
                      Open Case Briefing
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      Visit {p.domain}
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

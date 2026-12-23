import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { FAQ_ENTRIES } from '../data/faqs';
import { SITE_URL } from '../data/profile';
import { useRouter } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { PlanetarySphere } from '../components/home/PlanetarySphere';
import './Pages.css';

const FAQ_CATEGORIES = [
  'All',
  'Capabilities & Availability',
  'WordPress Development',
  'Shopify & E-Commerce',
  'Frontend & UI/UX',
  'Services & Collaboration',
] as const;

export const FaqPage: React.FC = () => {
  const { navigate } = useRouter();
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string>(FAQ_ENTRIES[0].id);

  usePageSeo({
    title: 'Mission Support (FAQ) — Web, WordPress & Shopify Answers | Dheeraj Kumar',
    description:
      'Answers to common questions about hiring Dheeraj Kumar for WordPress, Shopify, UI/UX design, timelines, and ongoing website maintenance.',
    canonicalPath: '/faq/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      url: `${SITE_URL}/faq/`,
      mainEntity: FAQ_ENTRIES.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  });

  const filtered = FAQ_ENTRIES.filter((item) => {
    const matchesCat = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="page-shell">
      <section className="container page-hero">
        <div className="page-hero__top">
          <PlanetarySphere variant="lunar" size={108} label="Lunar Station — Mission Support" />
          <div className="page-hero__title-wrap">
            <span className="telemetry-label telemetry-label--orange">
              <span className="telemetry-dot telemetry-dot--orange" />
              LUNAR STATION · MISSION SUPPORT
            </span>
            <h1 className="display-xl">Mission Support &amp; FAQ</h1>
            <p className="lead-copy page-hero__sub">
              Clear answers on capabilities, WordPress and Shopify builds, timelines, collaboration, and ongoing site
              maintenance.
            </p>
          </div>
        </div>
      </section>

      <section className="container-narrow">
        <div className="mission-panel archive-controls" style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${category === cat ? 'is-active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <label className="archive-search-wrap" style={{ maxWidth: '100%' }}>
            <Search size={15} color="#8CCBFF" aria-hidden="true" />
            <span className="sr-only">Search FAQ questions</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g. Shopify, Arabic, WordPress, timeline)..."
            />
          </label>
        </div>

        <div style={{ display: 'grid', gap: 12 }}>
          {filtered.length === 0 ? (
            <div className="mission-panel" style={{ padding: 28, textAlign: 'center' }}>
              <p className="lead-copy">No FAQ records matched “{query}”.</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
              >
                Reset Search
              </button>
            </div>
          ) : (
            filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <article key={item.id} className="mission-panel" style={{ padding: '18px 22px' }}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 16,
                      background: 'transparent',
                      border: 0,
                      padding: 0,
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <div>
                      <span
                        className="font-mono"
                        style={{ display: 'block', fontSize: '0.68rem', color: 'var(--accent-ice)', marginBottom: 4 }}
                      >
                        {item.category.toUpperCase()}
                      </span>
                      <strong style={{ fontSize: '1.05rem', color: 'var(--text-orbital)' }}>{item.question}</strong>
                    </div>
                    {isOpen ? (
                      <ChevronUp size={18} color="#FC3D21" aria-hidden="true" />
                    ) : (
                      <ChevronDown size={18} color="#8CCBFF" aria-hidden="true" />
                    )}
                  </button>

                  {isOpen && (
                    <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(140,203,255,0.12)' }}>
                      <p style={{ margin: 0, color: 'var(--text-silver)' }}>{item.answer}</p>
                      {item.relatedRoute && (
                        <button
                          type="button"
                          className="btn btn-ghost"
                          style={{ marginTop: 12, minHeight: 34, padding: '6px 12px' }}
                          onClick={() => navigate(item.relatedRoute!)}
                        >
                          Open Related Sector
                          <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};

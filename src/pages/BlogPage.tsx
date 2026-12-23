import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Copy,
  Search,
  Share2,
} from 'lucide-react';
import { BLOG_ARTICLES, BLOG_CATEGORIES, type BlogArticleData } from '../data/blogs';
import { PROFILE, SITE_URL } from '../data/profile';
import { useRouter } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { PlanetarySphere } from '../components/home/PlanetarySphere';
import { JournalCover } from '../components/journal/JournalCover';
import './Pages.css';
import './BlogPage.css';

interface BlogPageProps {
  slug?: string;
}

const ARTICLES_PER_PAGE = 4;

export const BlogPage: React.FC<BlogPageProps> = ({ slug }) => {
  const { navigate } = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(ARTICLES_PER_PAGE);
  const [readProgress, setReadProgress] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [shareCopied, setShareCopied] = useState(false);

  const activeArticle: BlogArticleData | undefined = useMemo(
    () => (slug ? BLOG_ARTICLES.find((a) => a.slug === slug) : undefined),
    [slug]
  );

  usePageSeo({
    title: activeArticle
      ? `${activeArticle.title} | The Deep Space Journal`
      : 'The Deep Space Journal — Web Engineering & UX Publications | Dheeraj Kumar',
    description: activeArticle
      ? activeArticle.excerpt
      : 'Discoveries, experiments, technical insights, and ideas from the frontier of web development.',
    canonicalPath: activeArticle ? `/blog/${activeArticle.slug}/` : '/blog/',
    ogType: activeArticle ? 'article' : 'website',
    jsonLd: activeArticle
      ? {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: activeArticle.title,
          description: activeArticle.excerpt,
          datePublished: activeArticle.publishedAt,
          author: { '@type': 'Person', name: PROFILE.name, url: SITE_URL },
          url: `${SITE_URL}/blog/${activeArticle.slug}/`,
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'The Deep Space Journal',
          url: `${SITE_URL}/blog/`,
        },
  });

  useEffect(() => {
    if (!activeArticle) {
      setReadProgress(0);
      return;
    }
    const onScroll = () => {
      const doc = document.documentElement;
      const total = Math.max(1, doc.scrollHeight - window.innerHeight);
      setReadProgress(Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeArticle]);

  const handleCopyCode = (key: string, text: string) => {
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);

    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch {
      // Ignore fallback error
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  };

  const handleShareLink = () => {
    setShareCopied(true);
    window.setTimeout(() => setShareCopied(false), 1800);
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
  };

  // ==========================================================
  // INDIVIDUAL ARTICLE VIEW (/blog/[slug]/)
  // ==========================================================
  if (activeArticle) {
    const idx = BLOG_ARTICLES.findIndex((a) => a.slug === activeArticle.slug);
    const prevArticle = idx > 0 ? BLOG_ARTICLES[idx - 1] : null;
    const nextArticle = idx < BLOG_ARTICLES.length - 1 ? BLOG_ARTICLES[idx + 1] : null;
    const related = BLOG_ARTICLES.filter(
      (a) =>
        a.slug !== activeArticle.slug &&
        (a.category === activeArticle.category || a.tags.some((t) => activeArticle.tags.includes(t)))
    ).slice(0, 2);

    return (
      <div className="page-shell">
        {/* Reading Progress Bar */}
        <div className="article-progress-bar" aria-hidden="true">
          <div className="article-progress-bar__fill" style={{ width: `${readProgress}%` }} />
        </div>

        <div className="container">
          <button
            type="button"
            className="btn btn-ghost"
            style={{ marginBottom: 22 }}
            onClick={() => navigate('/blog/', { planetLabel: 'NEPTUNE' })}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to Deep Space Journal
          </button>

          <article className="article-header">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
              <span className="telemetry-label telemetry-label--orange">{activeArticle.category.toUpperCase()}</span>
              <span className="tag-chip tag-chip--silver">{activeArticle.editorialStatus}</span>
            </div>

            <h1 className="display-xl" style={{ marginTop: 12 }}>{activeArticle.title}</h1>
            <p className="lead-copy" style={{ marginTop: 12, maxWidth: '66ch' }}>
              {activeArticle.subtitle}
            </p>

            <div className="article-meta-bar">
              <span>Author: <strong>{PROFILE.name}</strong></span>
              <span className="font-mono">Published: {activeArticle.publishedAt}</span>
              <span className="font-mono">
                <Clock size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} aria-hidden="true" />
                {activeArticle.readingTime}
              </span>
              <button type="button" className="btn btn-ghost" style={{ minHeight: 34, padding: '6px 12px' }} onClick={handleShareLink}>
                <Share2 size={13} aria-hidden="true" />
                {shareCopied ? 'Link Copied' : 'Share Article'}
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
              {activeArticle.tags.map((t) => (
                <span key={t} className="tag-chip">
                  #{t}
                </span>
              ))}
            </div>
          </article>

          <div className="mission-panel" style={{ overflow: 'hidden', marginBottom: 34 }}>
            <JournalCover article={activeArticle} tall />
          </div>

          <div className="article-layout">
            {/* Table of Contents */}
            <aside className="mission-panel article-toc">
              <div className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--accent-ice)', marginBottom: 10 }}>
                TABLE OF CONTENTS · {readProgress}% READ
              </div>
              <ul>
                {activeArticle.sections.map((sec, i) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      <span className="font-mono">0{i + 1}</span>
                      <span>{sec.heading}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Main Article Body */}
            <div className="article-body">
              {activeArticle.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="mission-panel article-section">
                  <h2 className="display-md">{sec.heading}</h2>
                  {sec.paragraphs.map((p, idxP) => (
                    <p key={idxP}>{p}</p>
                  ))}

                  {sec.bullets && (
                    <ul className="article-bullets">
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {sec.code && (
                    <div className="article-code-block">
                      <div className="article-code-block__head">
                        <span className="font-mono">
                          {sec.code.filename} · {sec.code.language.toUpperCase()}
                        </span>
                        <button
                          type="button"
                          className="btn btn-ghost"
                          style={{ minHeight: 30, padding: '4px 10px' }}
                          onClick={() => handleCopyCode(sec.id, sec.code!.snippet)}
                        >
                          {copiedKey === sec.id ? (
                            <>
                              <Check size={13} aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy size={13} aria-hidden="true" />
                              Copy Code
                            </>
                          )}
                        </button>
                      </div>
                      <pre>
                        <code>{sec.code.snippet}</code>
                      </pre>
                    </div>
                  )}

                  {sec.callout && (
                    <div className="article-callout">
                      <span className="font-mono">{sec.callout.label}</span>
                      <p>{sec.callout.text}</p>
                    </div>
                  )}
                </section>
              ))}

              {/* Prev / Next Navigation */}
              <nav className="article-prev-next" aria-label="Article pagination">
                {prevArticle ? (
                  <button
                    type="button"
                    className="mission-panel article-nav-card"
                    onClick={() => navigate(`/blog/${prevArticle.slug}/`, { planetLabel: 'NEPTUNE' })}
                  >
                    <span className="font-mono">← PREVIOUS PUBLICATION</span>
                    <strong>{prevArticle.title}</strong>
                  </button>
                ) : (
                  <div />
                )}

                {nextArticle && (
                  <button
                    type="button"
                    className="mission-panel article-nav-card"
                    style={{ textAlign: 'right' }}
                    onClick={() => navigate(`/blog/${nextArticle.slug}/`, { planetLabel: 'NEPTUNE' })}
                  >
                    <span className="font-mono">NEXT PUBLICATION →</span>
                    <strong>{nextArticle.title}</strong>
                  </button>
                )}
              </nav>

              {/* Related Articles */}
              {related.length > 0 && (
                <section style={{ marginTop: 28 }}>
                  <h3 className="display-md" style={{ marginBottom: 16 }}>Related Publications</h3>
                  <div className="two-col-grid">
                    {related.map((rel) => (
                      <article key={rel.slug} className="mission-panel mission-panel--interactive" style={{ padding: 20 }}>
                        <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--accent-ice)' }}>
                          {rel.category}
                        </span>
                        <h4 style={{ margin: '6px 0 8px' }}>{rel.title}</h4>
                        <button
                          type="button"
                          className="btn btn-ghost"
                          style={{ minHeight: 34, padding: '6px 12px' }}
                          onClick={() => navigate(`/blog/${rel.slug}/`, { planetLabel: 'NEPTUNE' })}
                        >
                          Read Article
                          <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================
  // JOURNAL LANDING PAGE (/blog/)
  // ==========================================================
  const allTags = Array.from(new Set(BLOG_ARTICLES.flatMap((a) => a.tags)));
  const featuredArticle = BLOG_ARTICLES.find((a) => a.featured) || BLOG_ARTICLES[0];

  const filtered = BLOG_ARTICLES.filter((a) => {
    const matchesCat = selectedCategory === 'All' || a.category === selectedCategory;
    const matchesTag = !selectedTag || a.tags.includes(selectedTag);
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesTag && matchesQ;
  });

  const shownArticles = filtered.slice(0, visibleCount);
  const canLoadMore = visibleCount < filtered.length;

  return (
    <div className="page-shell">
      <section className="container page-hero">
        <div className="page-hero__top">
          <PlanetarySphere variant="neptune" size={112} label="Neptune — The Deep Space Journal" />
          <div className="page-hero__title-wrap">
            <span className="telemetry-label telemetry-label--orange">
              <BookOpen size={14} aria-hidden="true" />
              NEPTUNE SECTOR · SCIENTIFIC &amp; ENGINEERING PUBLICATION
            </span>
            <h1 className="display-xl">THE DEEP SPACE JOURNAL</h1>
            <p className="lead-copy page-hero__sub">
              Discoveries, experiments, technical insights, and ideas from the frontier of web development.
            </p>
          </div>
        </div>
      </section>

      <section className="container">
        {/* Featured Editorial Publication */}
        <article className="mission-panel panel-corners journal-featured">
          <JournalCover article={featuredArticle} tall />
          <div className="journal-featured__body">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }}>
              <span className="telemetry-label telemetry-label--orange">FEATURED PUBLICATION</span>
              <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-silver)' }}>
                {featuredArticle.publishedAt} · {featuredArticle.readingTime}
              </span>
            </div>
            <h2 className="display-lg">{featuredArticle.title}</h2>
            <p className="lead-copy" style={{ margin: 0 }}>{featuredArticle.excerpt}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {featuredArticle.tags.map((t) => (
                <span key={t} className="tag-chip">
                  #{t}
                </span>
              ))}
            </div>
            <div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate(`/blog/${featuredArticle.slug}/`, { planetLabel: 'NEPTUNE' })}
              >
                Read Featured Article
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>

        {/* Search, Categories & Tags */}
        <div className="mission-panel archive-controls" style={{ marginTop: 28 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              type="button"
              className={`filter-pill ${selectedCategory === 'All' ? 'is-active' : ''}`}
              onClick={() => {
                setSelectedCategory('All');
                setVisibleCount(ARTICLES_PER_PAGE);
              }}
            >
              All Topics ({BLOG_ARTICLES.length})
            </button>
            {BLOG_CATEGORIES.map((cat) => {
              const count = BLOG_ARTICLES.filter((a) => a.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${selectedCategory === cat ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleCount(ARTICLES_PER_PAGE);
                  }}
                >
                  {cat} {count > 0 ? `(${count})` : ''}
                </button>
              );
            })}
          </div>

          <label className="archive-search-wrap" style={{ maxWidth: '100%' }}>
            <Search size={15} color="#8CCBFF" aria-hidden="true" />
            <span className="sr-only">Search articles</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, WordPress, Shopify, SEO, React..."
            />
          </label>
        </div>

        {/* Tag Strip */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 24 }}>
          <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            TAGS:
          </span>
          {selectedTag && (
            <button
              type="button"
              className="tag-chip tag-chip--orange"
              style={{ cursor: 'pointer' }}
              onClick={() => setSelectedTag('')}
            >
              Clear #{selectedTag} ×
            </button>
          )}
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`tag-chip ${selectedTag === tag ? 'tag-chip--orange' : ''}`}
              style={{ cursor: 'pointer' }}
              onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
            >
              #{tag}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {shownArticles.length === 0 ? (
          <div className="mission-panel" style={{ padding: 36, textAlign: 'center' }}>
            <p className="lead-copy">No publications matched your current filter.</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedTag('');
                setQuery('');
              }}
            >
              Reset Journal Filters
            </button>
          </div>
        ) : (
          <div className="journal-grid">
            {shownArticles.map((art, i) => (
              <article
                key={art.slug}
                className={`mission-panel mission-panel--interactive journal-card ${
                  i === 0 && shownArticles.length > 2 ? 'journal-card--wide' : ''
                }`}
              >
                <JournalCover article={art} />
                <div className="journal-card__body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                    <span className="telemetry-label">{art.category}</span>
                    <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {art.publishedAt} · {art.readingTime}
                    </span>
                  </div>
                  <h3 className="display-md">{art.title}</h3>
                  <p style={{ margin: 0, color: 'var(--text-silver)', fontSize: '0.92rem' }}>{art.excerpt}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {art.tags.map((t) => (
                      <span key={t} className="tag-chip">
                        #{t}
                      </span>
                    ))}
                  </div>
                  <div style={{ marginTop: 'auto', paddingTop: 8 }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => navigate(`/blog/${art.slug}/`, { planetLabel: 'NEPTUNE' })}
                    >
                      Read Article
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {canLoadMore && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 30 }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setVisibleCount((c) => c + ARTICLES_PER_PAGE)}
            >
              Load More Publications ({filtered.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

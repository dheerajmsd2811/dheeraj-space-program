import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  ExternalLink,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Quote,
  Radio,
  Rocket,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { EXPEDITION_CHAPTERS, type ExpeditionChapter } from '../data/navigation';
import { PROFILE, SITE_URL } from '../data/profile';
import { SKILL_SUBSYSTEMS } from '../data/skills';
import { SERVICES } from '../data/services';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { EXPERIENCE_PHASES } from '../data/experience';
import { EDUCATION_RECORDS, CONTINUOUS_DISCIPLINES } from '../data/education';
import { TESTIMONIALS } from '../data/testimonials';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '../data/blogs';
import { FAQ_ENTRIES } from '../data/faqs';
import { useRouter } from '../lib/router';
import { usePageSeo } from '../lib/seo';
import { MissionProgress } from '../components/home/MissionProgress';
import { ProjectCover } from '../components/shared/ProjectCover';
import { JournalCover } from '../components/journal/JournalCover';
import './InterstellarMissionPage.css';

gsap.registerPlugin(ScrollTrigger);

interface InterstellarMissionPageProps {
  initialChapterId: string | null;
  reducedMotion: boolean;
  scrollProgress: number;
  scrollVelocity: number;
  onActiveChapterChange: (chapter: ExpeditionChapter) => void;
}

const PROJECT_CATEGORIES = ['All', 'Shopify', 'Development', 'UI/UX & Dev', 'Design'] as const;
const FAQ_CATEGORIES = [
  'All',
  'Capabilities & Availability',
  'WordPress Development',
  'Shopify & E-Commerce',
  'Frontend & UI/UX',
  'Services & Collaboration',
] as const;
const PROJECT_TYPES = [
  'General Inquiry',
  'UI/UX Design',
  'Web Development',
  'Shopify Development',
  'Responsive Design',
  'CMS Development',
  'Website Management',
];

export const InterstellarMissionPage: React.FC<InterstellarMissionPageProps> = ({
  initialChapterId,
  reducedMotion,
  scrollProgress,
  scrollVelocity,
  onActiveChapterChange,
}) => {
  const { pathname, search, navigate } = useRouter();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const initialJumpedRef = useRef(false);

  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(() => {
    if (!initialChapterId) return 0;
    const targetId = initialChapterId === 'chapter-faq-anchor' ? 'chapter-station' : initialChapterId;
    const found = EXPEDITION_CHAPTERS.findIndex((c) => c.id === targetId);
    return found >= 0 ? found : 0;
  });

  // Chapter 4: Mercury Technical Systems state
  const [selectedSubsystem, setSelectedSubsystem] = useState<string>('all');
  const [expandedSkillId, setExpandedSkillId] = useState<string>('wordpress');
  const [hoveredSubsystemId, setHoveredSubsystemId] = useState<string | null>(null);

  // Chapter 5: Venus Capabilities state
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  // Chapter 6: Mars Project Expeditions state
  const [projectCat, setProjectCat] = useState<string>('All');
  const [projectQuery, setProjectQuery] = useState('');
  const [selectedExpeditionId, setSelectedExpeditionId] = useState<string>(PROJECTS[0].id);

  // Chapter 7: Jupiter Experience state
  const [expandedExpId, setExpandedExpId] = useState<string>(EXPERIENCE_PHASES[0].id);

  // Chapter 10: Neptune Deep Space Journal state
  const [blogCat, setBlogCat] = useState<string>('All');
  const [blogTag, setBlogTag] = useState<string>('');
  const [blogQuery, setBlogQuery] = useState('');
  const [blogCount, setBlogCount] = useState(4);

  // Chapter 11: Deep Space Station FAQ & Contact state
  const [faqCat, setFaqCat] = useState<string>('All');
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ENTRIES[0].id);

  const startedAtRef = useRef<number>(Date.now());
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState('General Inquiry');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{ id: string; mode: string; receivedAt: string } | null>(null);
  const [showMap, setShowMap] = useState(false);

  const currentChapter = EXPEDITION_CHAPTERS[activeChapterIdx] || EXPEDITION_CHAPTERS[0];

  usePageSeo({
    title: currentChapter.seoTitle,
    description: currentChapter.seoDescription,
    canonicalPath: pathname === '/' ? '/' : currentChapter.route,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: `${PROFILE.name} — ${PROFILE.appTitle}`,
        url: `${SITE_URL}/`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: PROFILE.name,
        jobTitle: PROFILE.role,
        url: `${SITE_URL}/`,
        email: `mailto:${PROFILE.email}`,
        telephone: PROFILE.phone,
        knowsAbout: PROFILE.knowsAbout,
        sameAs: PROFILE.socials.map((s) => s.url),
      },
    ],
  });

  // Sync ?service= prefill on Contact form
  useEffect(() => {
    const params = new URLSearchParams(search);
    const svc = params.get('service');
    if (svc) {
      const match = PROJECT_TYPES.find((t) => t.toLowerCase() === svc.toLowerCase());
      if (match) setProjectType(match);
    }
  }, [search]);

  // Scroll to deep-linked chapter when route changes or on initial load
  useEffect(() => {
    if (!initialChapterId) return;
    const targetEl = document.getElementById(initialChapterId);
    if (!targetEl) return;

    const behavior: ScrollBehavior =
      !initialJumpedRef.current || reducedMotion ? 'auto' : 'smooth';
    initialJumpedRef.current = true;

    const alignToChapter = () => {
      const top = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - 76);
      window.scrollTo({ top, behavior });
    };

    const raf = window.requestAnimationFrame(alignToChapter);
    // Re-verify alignment once layout settles after initial route mount
    const settleTimer = window.setTimeout(() => {
      if (behavior === 'auto') {
        const top = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - 76);
        window.scrollTo({ top, behavior: 'auto' });
      }
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
    };
  }, [initialChapterId, pathname, reducedMotion]);

  // Deterministic Scroll Spy + GSAP ScrollTrigger spatial chapter reveals
  useEffect(() => {
    const updateActiveFromScroll = () => {
      const marker = window.innerHeight * 0.34;
      let detectedIdx = 0;
      for (let i = 0; i < EXPEDITION_CHAPTERS.length; i++) {
        const el = document.getElementById(EXPEDITION_CHAPTERS[i].id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) {
          detectedIdx = i;
        }
      }
      setActiveChapterIdx(detectedIdx);
      onActiveChapterChange(EXPEDITION_CHAPTERS[detectedIdx]);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });

    const ctx = gsap.context(() => {
      EXPEDITION_CHAPTERS.forEach((chapter, idx) => {
        const el = document.getElementById(chapter.id);
        if (!el || reducedMotion || idx === 0) return;

        const panel = el.querySelector('.chapter-reveal');
        if (panel) {
          gsap.fromTo(
            panel,
            { opacity: 0.3, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 84%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, rootRef);

    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      ctx.revert();
    };
  }, [reducedMotion, onActiveChapterChange]);

  const travelToChapter = (chapterId: string, route?: string) => {
    const target = document.getElementById(chapterId);
    if (route && route !== pathname) {
      window.history.pushState({}, '', route);
    }
    if (target) {
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 76);
      window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  // Computed filters
  const visibleSubsystems =
    selectedSubsystem === 'all'
      ? SKILL_SUBSYSTEMS
      : SKILL_SUBSYSTEMS.filter((s) => s.id === selectedSubsystem);
  const activeDiagramId = hoveredSubsystemId || (selectedSubsystem === 'all' ? 'workflow' : selectedSubsystem);

  const activeService = SERVICES[activeServiceIdx] || SERVICES[0];

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesCat = projectCat === 'All' || p.shortCategory === projectCat;
    const q = projectQuery.trim().toLowerCase();
    const matchesQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.region.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQ;
  });

  const activeExpedition: ProjectItem = useMemo(() => {
    const found = filteredProjects.find((p) => p.id === selectedExpeditionId);
    return found || filteredProjects[0] || PROJECTS[0];
  }, [filteredProjects, selectedExpeditionId]);

  const allBlogTags = useMemo(() => Array.from(new Set(BLOG_ARTICLES.flatMap((a) => a.tags))), []);
  const filteredBlogs = BLOG_ARTICLES.filter((a) => {
    const matchesCat = blogCat === 'All' || a.category === blogCat;
    const matchesTag = !blogTag || a.tags.includes(blogTag);
    const q = blogQuery.trim().toLowerCase();
    const matchesQ =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesTag && matchesQ;
  });

  const filteredFaqs = FAQ_ENTRIES.filter((item) => {
    const matchesCat = faqCat === 'All' || item.category === faqCat;
    const q = faqQuery.trim().toLowerCase();
    const matchesQ = !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusError(null);
    if (!name.trim() || !email.trim() || message.trim().length < 5) {
      setStatusError('Please provide your name, a valid email address, and a brief project message (5+ chars).');
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          projectType,
          budget: budget.trim(),
          message: message.trim(),
          _gotcha: honeypot,
          _startedAt: startedAtRef.current,
        }),
      });
      const data = await resp.json().catch(() => ({ ok: false, error: 'Unexpected server response.' }));
      if (!resp.ok || !data?.ok) {
        setStatusError(data?.error || 'Transmission failed. Please email dheerajmsd2404@gmail.com directly.');
        return;
      }
      setConfirmation({
        id: data.id || 'DSP-TX',
        mode: data.mode || 'relay',
        receivedAt: data.receivedAt || new Date().toISOString(),
      });
      setName('');
      setEmail('');
      setCompany('');
      setBudget('');
      setMessage('');
    } catch {
      setStatusError('Network uplink unreachable. Please email dheerajmsd2404@gmail.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  // Telemetry metrics computed continuously from scrollProgress
  const altitudeKm = Math.round(410 + scrollProgress * 4490000);
  const velocityKms = (7.66 + Math.min(42, Math.abs(scrollVelocity) * 3.5 + scrollProgress * 18.4)).toFixed(2);

  return (
    <div ref={rootRef} className="interstellar-expedition">
      <MissionProgress
        activeChapterIndex={activeChapterIdx}
        scrollProgress={scrollProgress}
        onSelectChapter={travelToChapter}
      />

      {/* ====================================================================
          CHAPTER 01 — MISSION INITIALIZATION · EARTH
          ==================================================================== */}
      <section id="chapter-earth-init" className="expedition-chapter chapter-earth-init">
        <div className="container">
          <div className="earth-init-layout">
            <div className="earth-init-copy">
              <div className="earth-init-badges">
                <span className="telemetry-label">
                  <span className="telemetry-dot" />
                  {PROFILE.appTitle}
                </span>
                <span className="font-mono earth-init-code">{PROFILE.missionCode} · SYSTEMS ONLINE</span>
              </div>

              <h1 className="display-xl earth-init-title">
                {PROFILE.shortName}
                <span className="earth-init-subtitle">{PROFILE.heroQuote}</span>
              </h1>

              <p className="font-mono earth-init-roles">{PROFILE.designation}</p>
              <p className="lead-copy earth-init-desc">{PROFILE.tagline}</p>

              <div className="earth-init-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => travelToChapter('chapter-launch', '/')}
                >
                  <Rocket size={16} aria-hidden="true" />
                  Initiate Mission Launch
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => travelToChapter('chapter-projects', '/projects/')}
                >
                  Jump to Mars Expeditions (12)
                </button>
              </div>
            </div>

            <div className="mission-panel panel-corners earth-init-telemetry">
              <span className="telemetry-label telemetry-label--orange">
                <span className="telemetry-dot telemetry-dot--orange" />
                ORBITAL TELEMETRY · PRE-LAUNCH
              </span>
              <div className="telemetry-readout-grid">
                <div>
                  <span className="font-mono">ALTITUDE</span>
                  <strong>{altitudeKm.toLocaleString()} KM</strong>
                </div>
                <div>
                  <span className="font-mono">VELOCITY</span>
                  <strong>{velocityKms} KM/S</strong>
                </div>
                <div>
                  <span className="font-mono">DELIVERY</span>
                  <strong>{PROFILE.websitesLive} LIVE SITES</strong>
                </div>
                <div>
                  <span className="font-mono">EXPERIENCE</span>
                  <strong>{PROFILE.yearsExperience} YEARS</strong>
                </div>
              </div>
              <p className="font-mono earth-init-hint">
                SCROLL CONTINUOUSLY TO LAUNCH FROM EARTH AND TRAVEL THROUGH THE SOLAR SYSTEM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 02 — THE LAUNCH · FIRST DESCENT INTO SPACE
          ==================================================================== */}
      <section id="chapter-launch" className="expedition-chapter chapter-launch">
        <div className="container">
          <div className="mission-panel panel-corners chapter-reveal launch-corridor-card">
            <span className="telemetry-label telemetry-label--orange">
              <span className="telemetry-dot telemetry-dot--orange" />
              CHAPTER 02 · ORBITAL DEPARTURE BURN
            </span>
            <h2 className="display-lg">Leaving Earth Atmosphere — Entering Deep Space</h2>
            <p className="lead-copy">
              {PROFILE.missionIntroCopy}
            </p>
            <div className="launch-metrics">
              <div>
                <span className="font-mono">STAGE 01</span>
                <strong>ATMOSPHERIC SCATTERING FADE</strong>
              </div>
              <div>
                <span className="font-mono">STAGE 02</span>
                <strong>ESCAPE VECTOR LOCKED</strong>
              </div>
              <div>
                <span className="font-mono">NEXT WAYPOINT</span>
                <strong>EARTH ORBIT BRIEFING</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 03 — EARTH ORBIT · ASTRONAUT PROFILE (/about/)
          ==================================================================== */}
      <section id="chapter-about" className="expedition-chapter">
        <div className="container chapter-reveal">
          <div className="chapter-heading">
            <span className="telemetry-label">
              <span className="telemetry-dot" />
              CHAPTER 03 · EARTH ORBIT · {PROFILE.crewMember}
            </span>
            <h2 className="display-lg">Astronaut Profile &amp; Engineering Philosophy</h2>
          </div>

          <div className="about-expedition-grid">
            <aside className="mission-panel panel-corners about-id-panel">
              <div className="about-photo-frame">
                <img
                  src={PROFILE.images.portrait}
                  alt="Portrait of Dheeraj Kumar — Web Developer and UI/UX Designer"
                  loading="lazy"
                />
                <div className="about-photo-badge font-mono">
                  <span>{PROFILE.crewMember}</span>
                  <span>{PROFILE.shortLocation.toUpperCase()}</span>
                </div>
              </div>

              <ul className="about-facts-list">
                <li>
                  <span>Role</span>
                  <strong>{PROFILE.role}</strong>
                </li>
                <li>
                  <span>Speciality</span>
                  <strong>DIGITAL ENGINEERING</strong>
                </li>
                <li>
                  <span>Coordinates</span>
                  <span className="font-mono">{PROFILE.coordinates}</span>
                </li>
                <li>
                  <span>Education</span>
                  <span>{PROFILE.education}</span>
                </li>
                <li>
                  <span>Born</span>
                  <span>{PROFILE.dob} · {PROFILE.bornIn}</span>
                </li>
              </ul>
            </aside>

            <article className="mission-panel panel-corners about-briefing-panel">
              <span className="telemetry-label telemetry-label--orange">
                <ShieldCheck size={14} aria-hidden="true" />
                {PROFILE.crewRole} · {PROFILE.crewSpecialty}
              </span>
              <h3 className="display-md">{PROFILE.aboutLead}</h3>
              {PROFILE.aboutParagraphs.map((para, i) => (
                <p key={i} className="chapter-body-copy">
                  {para}
                </p>
              ))}
              <blockquote className="philosophy-callout">
                <span className="font-mono">DESIGN PHILOSOPHY</span>
                <p>“{PROFILE.designPhilosophy}”</p>
              </blockquote>
              <div className="chapter-actions-row">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => travelToChapter('chapter-skills', '/skills/')}
                >
                  Continue to Mercury Systems
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
                <a href={PROFILE.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <MapPin size={14} aria-hidden="true" />
                  Bengaluru Base
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 04 — MERCURY · TECHNICAL SYSTEMS (/skills/)
          ==================================================================== */}
      <section id="chapter-skills" className="expedition-chapter">
        <div className="container chapter-reveal">
          <div className="chapter-heading">
            <span className="telemetry-label telemetry-label--orange">
              <span className="telemetry-dot telemetry-dot--orange" />
              CHAPTER 04 · MERCURY APPROACH · SPACECRAFT SYSTEMS
            </span>
            <h2 className="display-lg">Onboard Technical Systems &amp; Diagnostics</h2>
            <p className="lead-copy">
              Interactive engineering telemetry documenting verified front-end, WordPress, Shopify, UI/UX, and SEO
              subsystems — with descriptive operational roles and zero fabricated percentages.
            </p>
          </div>

          <div className="filter-pill-row" role="tablist" aria-label="Filter spacecraft subsystems">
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

          <div className="systems-grid">
            <aside className="mission-panel panel-corners systems-schematic-card">
              <div className="systems-schematic-head">
                <span className="telemetry-label">
                  <Cpu size={14} aria-hidden="true" />
                  SYSTEM BUS SCHEMATIC
                </span>
                <span className="font-mono">MERCURY TELEMETRY</span>
              </div>

              <svg viewBox="0 0 640 360" width="100%" role="img" aria-label="Spacecraft systems diagnostic diagram">
                <path
                  d="M90 180 L210 70 H450 L570 180 L450 290 H210 Z"
                  fill="rgba(10, 18, 36, 0.72)"
                  stroke="rgba(140, 203, 255, 0.25)"
                  strokeWidth="1.5"
                />
                {SKILL_SUBSYSTEMS.filter((s) => s.id !== 'workflow').map((sub) => {
                  const isActive = activeDiagramId === sub.id || activeDiagramId === 'workflow';
                  return (
                    <line
                      key={sub.id}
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
                {SKILL_SUBSYSTEMS.map((sub) => {
                  const isSelected = selectedSubsystem === sub.id || activeDiagramId === sub.id;
                  return (
                    <g
                      key={sub.id}
                      transform={`translate(${sub.diagramNode.x}, ${sub.diagramNode.y})`}
                      style={{ cursor: 'pointer' }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${sub.title}`}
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
                        r={isSelected ? 33 : 27}
                        fill={isSelected ? 'rgba(252, 61, 33, 0.2)' : 'rgba(22, 58, 99, 0.65)'}
                        stroke={isSelected ? '#FC3D21' : '#8CCBFF'}
                        strokeWidth={isSelected ? 2 : 1.3}
                      />
                      <circle r="5" fill={isSelected ? '#FC3D21' : '#5CE1E6'} />
                      <text y={47} textAnchor="middle" fill="#F3F5F7" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
                        {sub.shortTitle.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </aside>

            <div className="systems-modules-list">
              {visibleSubsystems.map((sub) => (
                <article key={sub.id} className="mission-panel panel-corners subsystem-panel">
                  <div className="subsystem-panel__head">
                    <span className="telemetry-label telemetry-label--orange">{sub.code}</span>
                    <span className="font-mono subsystem-panel__role">{sub.role}</span>
                  </div>
                  <h3 className="display-md">{sub.title}</h3>
                  <p className="chapter-body-copy">{sub.summary}</p>
                  <div className="subsystem-skills-stack">
                    {sub.skills.map((skill) => {
                      const isOpen = expandedSkillId === skill.id;
                      return (
                        <div key={skill.id} className={`subsystem-skill-row ${isOpen ? 'is-open' : ''}`}>
                          <button
                            type="button"
                            className="subsystem-skill-row__btn"
                            aria-expanded={isOpen}
                            onClick={() => setExpandedSkillId(isOpen ? '' : skill.id)}
                          >
                            <div>
                              <strong>{skill.name}</strong>
                              <span className="tag-chip tag-chip--silver">{skill.status}</span>
                            </div>
                            {isOpen ? (
                              <ChevronUp size={16} color="#FC3D21" aria-hidden="true" />
                            ) : (
                              <ChevronDown size={16} color="#8CCBFF" aria-hidden="true" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="subsystem-skill-row__body">
                              <p>{skill.summary}</p>
                              <div className="chip-wrap">
                                {skill.applications.map((a) => (
                                  <span key={a} className="tag-chip">
                                    {a}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 05 — VENUS · DEVELOPMENT CAPABILITIES (/services/)
          ==================================================================== */}
      <section id="chapter-services" className="expedition-chapter">
        <div className="container chapter-reveal">
          <div className="chapter-heading">
            <span className="telemetry-label telemetry-label--orange">
              <Layers size={14} aria-hidden="true" />
              CHAPTER 05 · VENUS ATMOSPHERE · DEVELOPMENT CAPABILITIES
            </span>
            <h2 className="display-lg">Turning Spacecraft Systems into Client Solutions</h2>
            <p className="lead-copy">
              Connected directly to Mercury’s technical core: six production engineering capabilities tailored for
              businesses across India, Australia, and the UAE.
            </p>
          </div>

          <div className="mission-panel panel-corners service-console">
            <div className="service-console__body">
              <div className="service-console__tabs" role="tablist" aria-label="Development capabilities">
                {SERVICES.map((svc, idx) => (
                  <button
                    key={svc.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeServiceIdx}
                    className={`service-console__tab ${idx === activeServiceIdx ? 'is-selected' : ''}`}
                    onClick={() => setActiveServiceIdx(idx)}
                  >
                    <span className="font-mono service-console__tab-idx">{svc.index}</span>
                    <span>{svc.title}</span>
                  </button>
                ))}
              </div>

              <div className="service-console__detail" role="tabpanel">
                <span className="font-mono service-console__detail-code">CAPABILITY MODULE {activeService.index}</span>
                <h3 className="display-md">{activeService.title}</h3>
                <p className="lead-copy">{activeService.summary}</p>
                <ul className="service-included-list">
                  {activeService.included.map((inc) => (
                    <li key={inc}>
                      <CheckCircle2 size={16} color="#5CE1E6" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <div className="chapter-actions-row">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setProjectType(activeService.title);
                      travelToChapter('chapter-station', `/contact/?service=${encodeURIComponent(activeService.title)}`);
                    }}
                  >
                    Request {activeService.title}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate(`/services/${activeService.slug}/`, { planetLabel: 'VENUS' })}
                  >
                    Full Service Spec
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 06 — MARS · PROJECT EXPEDITIONS (/projects/)
          ==================================================================== */}
      <section id="chapter-projects" className="expedition-chapter">
        <div className="container chapter-reveal">
          <div className="chapter-heading">
            <span className="telemetry-label telemetry-label--orange">
              <span className="telemetry-dot telemetry-dot--orange" />
              CHAPTER 06 · MARS LANDER DEPLOYMENT · PROJECT EXPEDITIONS
            </span>
            <h2 className="display-lg">Research Mission Archive — 12 Shipped Expeditions</h2>
            <p className="lead-copy">
              Selected builds from 100+ live websites across India, Australia, and the UAE. Select any expedition to
              inspect its screenshot, architecture, stack, and verified live deployment.
            </p>
          </div>

          <div className="mission-panel archive-toolbar">
            <div className="filter-pill-row" style={{ marginBottom: 0 }} role="tablist" aria-label="Filter project expeditions">
              {PROJECT_CATEGORIES.map((cat) => {
                const count =
                  cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.shortCategory === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={projectCat === cat}
                    className={`filter-pill ${projectCat === cat ? 'is-active' : ''}`}
                    onClick={() => setProjectCat(cat)}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            <label className="archive-search-input">
              <Search size={15} color="#8CCBFF" aria-hidden="true" />
              <span className="sr-only">Search project expeditions</span>
              <input
                type="search"
                value={projectQuery}
                onChange={(e) => setProjectQuery(e.target.value)}
                placeholder="Search client, region, or stack..."
              />
            </label>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="mission-panel" style={{ padding: 32, textAlign: 'center' }}>
              <p className="lead-copy">No expeditions matched “{projectQuery}”.</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setProjectCat('All');
                  setProjectQuery('');
                }}
              >
                Reset Archive Filters
              </button>
            </div>
          ) : (
            <div className="mars-archive-workbench">
              {/* Left Expedition Log Index */}
              <div className="mission-panel mars-expedition-list" role="listbox" aria-label="Expedition records">
                <div className="mars-expedition-list__head font-mono">
                  SHOWING {filteredProjects.length} OF {PROJECTS.length} EXPEDITIONS
                </div>
                {filteredProjects.map((proj) => {
                  const selected = proj.id === activeExpedition.id;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      className={`mars-expedition-item ${selected ? 'is-selected' : ''}`}
                      onClick={() => setSelectedExpeditionId(proj.id)}
                    >
                      <div className="mars-expedition-item__top font-mono">
                        <span>{proj.missionNumber}</span>
                        <span>{proj.region.toUpperCase()}</span>
                      </div>
                      <strong>{proj.title}</strong>
                      <span className="mars-expedition-item__cat">{proj.category}</span>
                    </button>
                  );
                })}
              </div>

              {/* Right Active Expedition Telemetry & Screenshot Stage */}
              <article className="mission-panel panel-corners mars-expedition-stage">
                <div className="mars-expedition-stage__media">
                  <ProjectCover project={activeExpedition} />
                </div>
                <div className="mars-expedition-stage__body">
                  <div className="mars-expedition-stage__meta">
                    <span className="telemetry-label telemetry-label--orange">
                      {activeExpedition.missionLabel} · {activeExpedition.region.toUpperCase()}
                    </span>
                    <span className="font-mono" style={{ color: 'var(--accent-ice)', fontSize: '0.74rem' }}>
                      {activeExpedition.domain}
                    </span>
                  </div>
                  <h3 className="display-md">{activeExpedition.title}</h3>
                  <p className="chapter-body-copy">{activeExpedition.description}</p>

                  <div className="mars-stage-details">
                    <div>
                      <span className="font-mono">MISSION CHALLENGE</span>
                      <p>{activeExpedition.problemStatement}</p>
                    </div>
                    <div>
                      <span className="font-mono">VERIFIED OUTCOME</span>
                      <p>{activeExpedition.verifiedResults[0]}</p>
                    </div>
                  </div>

                  <div className="chip-wrap">
                    {activeExpedition.tags.map((t) => (
                      <span key={t} className="tag-chip">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="chapter-actions-row">
                    <a
                      href={activeExpedition.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      Visit Live Project
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => navigate(`/projects/${activeExpedition.slug}/`, { planetLabel: 'MARS' })}
                    >
                      Full Case Briefing
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 07 — JUPITER · PROFESSIONAL EXPANSION (/experience/)
          ==================================================================== */}
      <section id="chapter-experience" className="expedition-chapter">
        <div className="container chapter-reveal">
          <div className="chapter-heading">
            <span className="telemetry-label">
              <span className="telemetry-dot" />
              CHAPTER 07 · JUPITER FLYBY · PROFESSIONAL EXPANSION
            </span>
            <h2 className="display-lg">Mission Assignments &amp; Career Flight Log</h2>
            <p className="lead-copy">
              5+ years of verified delivery across Bova Technologies (KlipIt), Shopamarketing, Buzzzcraft, and
              Brandshark.
            </p>
          </div>

          <div className="timeline-track">
            {EXPERIENCE_PHASES.map((phase) => {
              const isOpen = expandedExpId === phase.id;
              const isActive = phase.status === 'ACTIVE MISSION';
              return (
                <article
                  key={phase.id}
                  className={`mission-panel panel-corners timeline-node ${isActive ? 'is-active' : ''}`}
                >
                  <div className="timeline-node__top">
                    <span className={`telemetry-label ${isActive ? 'telemetry-label--orange' : ''}`}>
                      {phase.phaseCode}
                    </span>
                    <span className={`tag-chip ${isActive ? 'tag-chip--orange' : 'tag-chip--silver'}`}>
                      {phase.status}
                    </span>
                  </div>
                  <div className="timeline-node__header">
                    <div>
                      <h3 className="display-md">{phase.role}</h3>
                      <div className="timeline-node__company">
                        {phase.company} · <span>{phase.location}</span>
                      </div>
                    </div>
                    <span className="font-mono timeline-node__period">{phase.period}</span>
                  </div>
                  <p className="chapter-body-copy">{phase.summary}</p>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ minHeight: 36, padding: '6px 12px', marginTop: 8 }}
                    aria-expanded={isOpen}
                    onClick={() => setExpandedExpId(isOpen ? '' : phase.id)}
                  >
                    {isOpen ? 'Hide Assignment Details' : 'Inspect Assignment Details'}
                    {isOpen ? <ChevronUp size={14} aria-hidden="true" /> : <ChevronDown size={14} aria-hidden="true" />}
                  </button>
                  {isOpen && (
                    <div className="timeline-node__details">
                      <ul>
                        {phase.responsibilities.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                      <div className="chip-wrap">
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
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 08 — SATURN · LEARNING ORBIT (/education/)
          ==================================================================== */}
      <section id="chapter-education" className="expedition-chapter">
        <div className="container chapter-reveal">
          <div className="chapter-heading">
            <span className="telemetry-label telemetry-label--orange">
              <GraduationCap size={14} aria-hidden="true" />
              CHAPTER 08 · SATURN RINGS · LEARNING ORBIT
            </span>
            <h2 className="display-lg">Archived Academic Credentials &amp; Disciplines</h2>
          </div>

          {EDUCATION_RECORDS.map((edu) => (
            <article key={edu.id} className="mission-panel panel-corners education-credential-card">
              <div className="education-credential-card__top">
                <span className="telemetry-label">{edu.code}</span>
                <span className="tag-chip">{edu.period}</span>
              </div>
              <h3 className="display-md">{edu.title}</h3>
              <p className="font-mono education-credential-card__inst">{edu.institution}</p>
              <p className="chapter-body-copy">{edu.summary}</p>
              <div className="education-pillars-grid">
                {edu.pillars.map((pillar, i) => (
                  <div key={pillar} className="education-pillar-box">
                    <span className="font-mono">0{i + 1}</span>
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}

          <div className="three-col-grid" style={{ marginTop: 22 }}>
            {CONTINUOUS_DISCIPLINES.map((track) => (
              <article key={track.code} className="mission-panel discipline-track-card">
                <span className="font-mono discipline-track-card__code">{track.code}</span>
                <h4>{track.title}</h4>
                <p>{track.summary}</p>
                <div className="chip-wrap">
                  {track.tools.map((t) => (
                    <span key={t} className="tag-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 09 — URANUS · CREW RECOGNITION (/testimonials/)
          ==================================================================== */}
      <section id="chapter-testimonials" className="expedition-chapter">
        <div className="container chapter-reveal">
          <div className="chapter-heading">
            <span className="telemetry-label">
              <span className="telemetry-dot" />
              CHAPTER 09 · URANUS ORBIT · CREW RECOGNITION
            </span>
            <h2 className="display-lg">Transmissions from Mission Collaborators</h2>
          </div>

          <div className="three-col-grid">
            {TESTIMONIALS.map((t) => (
              <article key={t.id} className="mission-panel panel-corners recognition-card">
                <div className="recognition-card__head">
                  <span className="font-mono">{t.code}</span>
                  <Quote size={20} color="#FC3D21" aria-hidden="true" />
                </div>
                <blockquote className="recognition-card__quote">“{t.quote}”</blockquote>
                <footer className="recognition-card__footer">
                  <strong>{t.author}</strong>
                  <span>
                    {t.role} · {t.company}
                  </span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 10 — NEPTUNE · THE DEEP SPACE JOURNAL (/blog/)
          ==================================================================== */}
      <section id="chapter-blog" className="expedition-chapter">
        <div className="container chapter-reveal">
          <div className="chapter-heading">
            <span className="telemetry-label telemetry-label--orange">
              <BookOpen size={14} aria-hidden="true" />
              CHAPTER 10 · NEPTUNE DEEP FIELD · THE DEEP SPACE JOURNAL
            </span>
            <h2 className="display-lg">THE DEEP SPACE JOURNAL</h2>
            <p className="lead-copy">
              Discoveries, experiments, technical insights, and ideas from the frontier of web development.
            </p>
          </div>

          <div className="mission-panel archive-toolbar">
            <div className="filter-pill-row" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`filter-pill ${blogCat === 'All' ? 'is-active' : ''}`}
                onClick={() => {
                  setBlogCat('All');
                  setBlogCount(4);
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
                    className={`filter-pill ${blogCat === cat ? 'is-active' : ''}`}
                    onClick={() => {
                      setBlogCat(cat);
                      setBlogCount(4);
                    }}
                  >
                    {cat} {count > 0 ? `(${count})` : ''}
                  </button>
                );
              })}
            </div>

            <label className="archive-search-input">
              <Search size={15} color="#8CCBFF" aria-hidden="true" />
              <span className="sr-only">Search Deep Space Journal articles</span>
              <input
                type="search"
                value={blogQuery}
                onChange={(e) => setBlogQuery(e.target.value)}
                placeholder="Search articles, WordPress, Shopify, SEO..."
              />
            </label>
          </div>

          <div className="journal-tag-strip">
            <span className="font-mono">TAGS:</span>
            {blogTag && (
              <button type="button" className="tag-chip tag-chip--orange" onClick={() => setBlogTag('')}>
                Clear #{blogTag} ×
              </button>
            )}
            {allBlogTags.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`tag-chip ${blogTag === tag ? 'tag-chip--orange' : ''}`}
                onClick={() => setBlogTag(blogTag === tag ? '' : tag)}
              >
                #{tag}
              </button>
            ))}
          </div>

          <div className="journal-expedition-grid">
            {filteredBlogs.slice(0, blogCount).map((art) => (
              <article key={art.slug} className="mission-panel mission-panel--interactive journal-expedition-card">
                <JournalCover article={art} />
                <div className="journal-expedition-card__body">
                  <div className="journal-expedition-card__meta">
                    <span className="telemetry-label">{art.category}</span>
                    <span className="font-mono">
                      {art.publishedAt} · {art.readingTime}
                    </span>
                  </div>
                  <h3 className="display-md">{art.title}</h3>
                  <p className="chapter-body-copy">{art.excerpt}</p>
                  <div className="chip-wrap">
                    {art.tags.map((t) => (
                      <span key={t} className="tag-chip">
                        #{t}
                      </span>
                    ))}
                  </div>
                  <div className="chapter-actions-row">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => navigate(`/blog/${art.slug}/`, { planetLabel: 'NEPTUNE' })}
                    >
                      Read Full Publication
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="chapter-actions-row" style={{ marginTop: 22 }}>
            {blogCount < filteredBlogs.length && (
              <button type="button" className="btn btn-secondary" onClick={() => setBlogCount((c) => c + 4)}>
                Load More Articles ({filteredBlogs.length - blogCount} remaining)
              </button>
            )}
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate('/blog/', { planetLabel: 'NEPTUNE' })}
            >
              Open Full Journal Index (/blog/)
            </button>
          </div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 11 — DEEP SPACE STATION · FINAL DESTINATION (/faq/ & /contact/)
          ==================================================================== */}
      <section id="chapter-station" className="expedition-chapter chapter-station-final">
        <div className="container chapter-reveal">
          <div className="chapter-heading">
            <span className="telemetry-label telemetry-label--orange">
              <Radio size={14} aria-hidden="true" />
              CHAPTER 11 · DEEP SPACE RESEARCH STATION · FINAL DESTINATION
            </span>
            <h2 className="display-xl">MISSION CONTROL IS READY TO HEAR FROM YOU.</h2>
            <p className="lead-copy">
              Have a project worth exploring? Review mission support answers or open a direct communication uplink
              from the Deep Space Station.
            </p>
          </div>

          {/* Embedded Searchable FAQ Support Console */}
          <div id="chapter-faq-anchor" className="mission-panel panel-corners station-faq-block">
            <div className="station-faq-head">
              <div>
                <span className="telemetry-label">LUNAR &amp; STATION SUPPORT BRIEFING</span>
                <h3 className="display-md">Frequently Asked Questions</h3>
              </div>
              <label className="archive-search-input">
                <Search size={15} color="#8CCBFF" aria-hidden="true" />
                <span className="sr-only">Search mission support FAQs</span>
                <input
                  type="search"
                  value={faqQuery}
                  onChange={(e) => setFaqQuery(e.target.value)}
                  placeholder="Search Shopify, WordPress, timeline..."
                />
              </label>
            </div>

            <div className="filter-pill-row">
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${faqCat === cat ? 'is-active' : ''}`}
                  onClick={() => setFaqCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="station-faq-list">
              {filteredFaqs.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <article key={item.id} className="station-faq-item">
                    <button
                      type="button"
                      className="station-faq-item__q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    >
                      <span>{item.question}</span>
                      {isOpen ? (
                        <ChevronUp size={16} color="#FC3D21" aria-hidden="true" />
                      ) : (
                        <ChevronDown size={16} color="#8CCBFF" aria-hidden="true" />
                      )}
                    </button>
                    {isOpen && <p className="station-faq-item__a">{item.answer}</p>}
                  </article>
                );
              })}
            </div>
          </div>

          {/* Deep Space Communications Uplink & Contact Form */}
          <div className="station-contact-grid">
            <div className="station-direct-col">
              <article className="mission-panel panel-corners station-direct-card">
                <span className="telemetry-label">DIRECT CHANNELS</span>
                <a href={`mailto:${PROFILE.email}`} className="station-link">
                  <Mail size={16} color="#8CCBFF" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
                <a href={PROFILE.phoneHref} className="station-link">
                  <Phone size={16} color="#8CCBFF" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
                <div className="station-link">
                  <MapPin size={16} color="#FC3D21" aria-hidden="true" />
                  <span>
                    {PROFILE.location} · <span className="font-mono">{PROFILE.coordinates}</span>
                  </span>
                </div>
                <div className="chip-wrap">
                  {PROFILE.socials.map((s) => (
                    <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="tag-chip">
                      {s.label}: {s.handle}
                      <ExternalLink size={11} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>

              <article className="mission-panel station-map-card">
                <span className="telemetry-label">BENGALURU GROUND CONTROL</span>
                {!showMap ? (
                  <div className="chapter-actions-row" style={{ marginTop: 12 }}>
                    <button type="button" className="btn btn-secondary" onClick={() => setShowMap(true)}>
                      <MapPin size={14} aria-hidden="true" />
                      Load Interactive Map
                    </button>
                    <a href={PROFILE.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                      Open Google Maps
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                ) : (
                  <iframe
                    title="Bengaluru location map"
                    src={PROFILE.mapEmbedUrl}
                    width="100%"
                    height="220"
                    style={{ border: '1px solid rgba(140,203,255,0.25)', borderRadius: 8, marginTop: 12 }}
                    loading="lazy"
                  />
                )}
              </article>
            </div>

            <div className="mission-panel panel-corners station-form-card">
              <span className="telemetry-label telemetry-label--orange">SECURE COMMUNICATION TRANSMISSION</span>
              <h3 className="display-md" style={{ margin: '8px 0 18px' }}>
                Send a Project Brief
              </h3>

              {confirmation ? (
                <div role="status" aria-live="polite" className="station-tx-confirmed">
                  <div className="station-tx-confirmed__head">
                    <CheckCircle2 size={22} aria-hidden="true" />
                    <strong className="font-mono">TRANSMISSION CONFIRMED · {confirmation.id}</strong>
                  </div>
                  <p>
                    Your brief has been logged cleanly ({confirmation.mode}). Dheeraj will review your requirements and
                    reply directly.
                  </p>
                  <button type="button" className="btn btn-secondary" onClick={() => setConfirmation(null)}>
                    Send Another Transmission
                  </button>
                </div>
              ) : (
                <form className="space-form" onSubmit={handleContactSubmit} noValidate>
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="exp-gotcha">Leave empty</label>
                    <input
                      id="exp-gotcha"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="space-form__row">
                    <div className="space-field">
                      <label htmlFor="exp-name">Name *</label>
                      <input
                        id="exp-name"
                        type="text"
                        required
                        maxLength={120}
                        autoComplete="name"
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="space-field">
                      <label htmlFor="exp-email">Email *</label>
                      <input
                        id="exp-email"
                        type="email"
                        required
                        maxLength={180}
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-form__row">
                    <div className="space-field">
                      <label htmlFor="exp-company">Company (optional)</label>
                      <input
                        id="exp-company"
                        type="text"
                        maxLength={120}
                        autoComplete="organization"
                        placeholder="Organization or brand"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                      />
                    </div>
                    <div className="space-field">
                      <label htmlFor="exp-type">Project Type</label>
                      <select id="exp-type" value={projectType} onChange={(e) => setProjectType(e.target.value)}>
                        {PROJECT_TYPES.map((pt) => (
                          <option key={pt} value={pt}>
                            {pt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-field">
                    <label htmlFor="exp-budget">Estimated Budget (optional)</label>
                    <input
                      id="exp-budget"
                      type="text"
                      maxLength={80}
                      placeholder="e.g. Flexible, ₹50k–₹1.5L, or $2,000+"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                    />
                  </div>

                  <div className="space-field">
                    <label htmlFor="exp-message">Project Brief / Message *</label>
                    <textarea
                      id="exp-message"
                      rows={5}
                      required
                      maxLength={2500}
                      placeholder="Tell me about your goals, timeline, reference websites, or project scope..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  {statusError && (
                    <p role="status" aria-live="polite" className="station-tx-error">
                      {statusError}
                    </p>
                  )}

                  <button type="submit" className="btn btn-primary" disabled={submitting}>
                    <Send size={15} aria-hidden="true" />
                    {submitting ? 'Transmitting Signal...' : 'Transmit Mission Brief'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

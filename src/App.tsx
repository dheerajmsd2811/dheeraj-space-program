import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { InterstellarSpaceEngine } from './components/mission/InterstellarSpaceEngine';
import { SpacecraftVehicle } from './components/mission/SpacecraftVehicle';
import { MissionHeader } from './components/layout/MissionHeader';
import { MissionFooter } from './components/layout/MissionFooter';
import { SolarSystemNavigation } from './components/navigation/SolarSystemNavigation';
import { MissionControlAI } from './components/ai/MissionControlAI';
import { InterstellarMissionPage } from './pages/InterstellarMissionPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import { BlogPage } from './pages/BlogPage';
import {
  EXPEDITION_CHAPTERS,
  resolveChapterIdForRoute,
  type ExpeditionChapter,
} from './data/navigation';
import { PROJECTS } from './data/projects';
import { BLOG_ARTICLES } from './data/blogs';
import { SERVICES } from './data/services';

function NotFoundView() {
  const { navigate } = useRouter();
  return (
    <div className="page-shell">
      <div className="container-narrow">
        <div className="mission-panel panel-corners" style={{ padding: 40, textAlign: 'center' }}>
          <span className="telemetry-label telemetry-label--orange">SECTOR 404 · UNCHARTED COORDINATES</span>
          <h1 className="display-xl" style={{ marginTop: 12 }}>Signal Lost in Deep Space</h1>
          <p className="lead-copy">
            The requested coordinates do not match a charted planetary destination in the Developer Space Program.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/', { planetLabel: 'EARTH' })}
          >
            Return to Earth Orbit
          </button>
        </div>
      </div>
    </div>
  );
}

const AppShell: React.FC = () => {
  const { pathname, isTransitioning, transitionTarget } = useRouter();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const [activeChapter, setActiveChapter] = useState<ExpeditionChapter>(EXPEDITION_CHAPTERS[0]);
  const lastScrollRef = useRef<{ y: number; t: number }>({ y: 0, t: performance.now() });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = localStorage.getItem('dsp_reduced_motion');
      if (saved === '1') return true;
      if (saved === '0') return false;
    } catch {
      // Ignore
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reducedMotion);
    try {
      localStorage.setItem('dsp_reduced_motion', reducedMotion ? '1' : '0');
    } catch {
      // Ignore
    }
  }, [reducedMotion]);

  const expeditionChapterId = resolveChapterIdForRoute(pathname);
  const isExpeditionRoute = expeditionChapterId !== null;

  useEffect(() => {
    let decayTimer = 0;
    const onScroll = () => {
      const doc = document.documentElement;
      const total = Math.max(1, doc.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      const now = performance.now();
      const dt = Math.max(8, now - lastScrollRef.current.t);
      const vel = (y - lastScrollRef.current.y) / dt;
      lastScrollRef.current = { y, t: now };

      setScrollProgress(Math.min(1, Math.max(0, y / total)));
      setScrollVelocity(vel);

      window.clearTimeout(decayTimer);
      decayTimer = window.setTimeout(() => setScrollVelocity(0), 120);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(decayTimer);
    };
  }, [pathname]);

  const handleActiveChapterChange = useCallback((chapter: ExpeditionChapter) => {
    setActiveChapter(chapter);
  }, []);

  // Derive orbital depth for standalone deep-dive routes so spacecraft & planet stay present
  const effectiveProgress = isExpeditionRoute
    ? scrollProgress
    : pathname.startsWith('/projects/')
    ? 0.53
    : pathname.startsWith('/services/')
    ? 0.41
    : pathname.startsWith('/blog/')
    ? 0.91
    : 0.24;

  const effectiveChapter = isExpeditionRoute
    ? activeChapter
    : pathname.startsWith('/projects/')
    ? EXPEDITION_CHAPTERS[5]
    : pathname.startsWith('/services/')
    ? EXPEDITION_CHAPTERS[4]
    : pathname.startsWith('/blog/')
    ? EXPEDITION_CHAPTERS[9]
    : EXPEDITION_CHAPTERS[2];

  const renderStandaloneRoute = () => {
    if (pathname.startsWith('/projects/')) {
      const slug = pathname.replace('/projects/', '').replace(/\/$/, '');
      if (PROJECTS.some((p) => p.slug === slug)) return <ProjectsPage slug={slug} />;
      return <NotFoundView />;
    }
    if (pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '').replace(/\/$/, '');
      if (SERVICES.some((s) => s.slug === slug)) return <ServicesPage slug={slug} />;
      return <NotFoundView />;
    }
    if (pathname === '/freelance-web-developer-bangalore/') {
      return <ServicesPage locationSlug="freelance-web-developer-bangalore" />;
    }
    if (pathname === '/freelance-web-developer-india/') {
      return <ServicesPage locationSlug="freelance-web-developer-india" />;
    }
    if (pathname.startsWith('/blog/')) {
      const slug = pathname.replace('/blog/', '').replace(/\/$/, '');
      if (BLOG_ARTICLES.some((b) => b.slug === slug)) return <BlogPage slug={slug} />;
      return <NotFoundView />;
    }
    return <NotFoundView />;
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main mission content
      </a>

      <InterstellarSpaceEngine
        scrollProgress={effectiveProgress}
        scrollVelocity={scrollVelocity}
        reducedMotion={reducedMotion}
      />

      {!isExpeditionRoute && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1,
            background: 'radial-gradient(circle at 30% 25%, rgba(5, 7, 13, 0.72), rgba(5, 7, 13, 0.42))',
            pointerEvents: 'none',
          }}
        />
      )}

      <SpacecraftVehicle
        scrollProgress={effectiveProgress}
        scrollVelocity={scrollVelocity}
        activeChapterCode={effectiveChapter.code}
        activePlanet={effectiveChapter.planet}
        reducedMotion={reducedMotion}
      />

      <MissionHeader activeChapter={effectiveChapter} scrollProgress={effectiveProgress} />

      <SolarSystemNavigation
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
        activeChapter={effectiveChapter}
        isExpeditionActive={isExpeditionRoute}
      />

      {isTransitioning && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 5500,
            background: 'radial-gradient(circle at center, rgba(22, 58, 99, 0.45), #05070D 78%)',
            backdropFilter: 'blur(8px)',
            display: 'grid',
            placeItems: 'center',
            pointerEvents: 'none',
          }}
        >
          <div className="font-mono" style={{ letterSpacing: '0.2em', fontSize: '0.82rem', color: '#8CCBFF' }}>
            VECTOR LOCKED → {transitionTarget || 'DESTINATION'}
          </div>
        </div>
      )}

      <main id="main-content" style={{ position: 'relative', zIndex: 2 }}>
        {isExpeditionRoute ? (
          <InterstellarMissionPage
            initialChapterId={expeditionChapterId}
            reducedMotion={reducedMotion}
            scrollProgress={scrollProgress}
            scrollVelocity={scrollVelocity}
            onActiveChapterChange={handleActiveChapterChange}
          />
        ) : (
          renderStandaloneRoute()
        )}
      </main>

      <MissionFooter />
      <MissionControlAI />
    </>
  );
};

export const App: React.FC = () => (
  <RouterProvider>
    <AppShell />
  </RouterProvider>
);

export default App;

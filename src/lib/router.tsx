import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  resolveActiveDestination,
  resolveChapterIdForRoute,
  type PlanetDestination,
} from '../data/navigation';

interface RouterContextValue {
  pathname: string;
  search: string;
  activeDestination: PlanetDestination;
  isTransitioning: boolean;
  transitionTarget: string | null;
  navigate: (to: string, options?: { planetLabel?: string; skipTransition?: boolean }) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function normalizePath(rawUrl: string): { pathname: string; search: string; hash: string } {
  if (typeof window === 'undefined') {
    return { pathname: '/', search: '', hash: '' };
  }
  const url = new URL(rawUrl, window.location.origin);
  let p = url.pathname || '/';
  if (p !== '/' && !p.endsWith('/') && !p.includes('.')) {
    p = `${p}/`;
  }
  return { pathname: p, search: url.search, hash: url.hash };
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.href).pathname : '/'
  );
  const [search, setSearch] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.search : ''
  );
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      const next = normalizePath(window.location.href);
      setPathname(next.pathname);
      setSearch(next.search);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (to: string, options?: { planetLabel?: string; skipTransition?: boolean }) => {
      if (typeof window === 'undefined') return;

      if (to.startsWith('#')) {
        const el = document.getElementById(to.slice(1));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const parsed = normalizePath(to);
      const fullTarget = `${parsed.pathname}${parsed.search}${parsed.hash}`;

      if (parsed.pathname === pathname && parsed.search === search && !parsed.hash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const prefersReduced =
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.classList.contains('reduced-motion');

      const stayingInExpedition =
        resolveChapterIdForRoute(pathname) !== null &&
        resolveChapterIdForRoute(parsed.pathname) !== null;

      const commitRoute = () => {
        window.history.pushState({}, '', fullTarget);
        setPathname(parsed.pathname);
        setSearch(parsed.search);
        if (parsed.hash) {
          requestAnimationFrame(() => {
            const targetEl = document.getElementById(parsed.hash.slice(1));
            if (targetEl) targetEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
          });
        } else if (!stayingInExpedition) {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      };

      if (prefersReduced || options?.skipTransition || stayingInExpedition) {
        commitRoute();
        return;
      }

      setTransitionTarget(options?.planetLabel || resolveActiveDestination(parsed.pathname).planet);
      setIsTransitioning(true);
      window.setTimeout(() => {
        commitRoute();
        window.setTimeout(() => {
          setIsTransitioning(false);
          setTransitionTarget(null);
        }, 220);
      }, 240);
    },
    [pathname, search]
  );

  const activeDestination = resolveActiveDestination(pathname);

  return (
    <RouterContext.Provider
      value={{ pathname, search, activeDestination, isTransitioning, transitionTarget, navigate }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}

import { useEffect } from 'react';
import { PROFILE, SITE_URL } from '../data/profile';

export interface RouteSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article' | 'profile';
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function usePageSeo(config: RouteSeoConfig) {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${config.canonicalPath}`;
    document.title = config.title;
    upsertMeta('name', 'description', config.description);
    upsertLink('canonical', canonicalUrl);

    upsertMeta('property', 'og:title', config.title);
    upsertMeta('property', 'og:description', config.description);
    upsertMeta('property', 'og:type', config.ogType || 'website');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', `${SITE_URL}${PROFILE.images.ogCover}`);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', config.title);
    upsertMeta('name', 'twitter:description', config.description);
    upsertMeta('name', 'twitter:image', `${SITE_URL}${PROFILE.images.ogCover}`);

    const scriptId = 'route-structured-data';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (config.jsonLd) {
      if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(config.jsonLd);
    } else if (script) {
      script.remove();
    }
  }, [config.title, config.description, config.canonicalPath, config.ogType, config.jsonLd]);
}

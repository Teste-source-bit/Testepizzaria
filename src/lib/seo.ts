import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import seo from '../seo.json';
import { site } from '../site';

/** Título e descrição escolhidos para uma página (src/seo.json). */
type Entry = { title?: string; description?: string };

const stored = seo.pages as Record<string, Entry>;

const clean = (path: string) => `/${path}`.replace(/\/+/g, '/').replace(/\/$/, '') || '/';

function meta(name: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function property(key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[property="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('property', key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Cada página com o seu título e a sua descrição, também ao trocar de página
 * sem recarregar (o Google e o cartão de compartilhamento leem daqui). A
 * publicação já grava um HTML por página; isto mantém tudo igual depois.
 */
export function usePageSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = clean(pathname);
    const item =
      site.nav.find((n) => clean(n.path) === path) ?? site.nav.find((n) => clean(n.path) === '/');
    const chosen = stored[path] ?? {};
    const title =
      chosen.title ?? (path === '/' ? site.name : `${item?.label ?? ''} | ${site.name}`.trim());
    const description =
      chosen.description ??
      (path === '/'
        ? `${site.name}. ${site.tagline}`
        : `${item?.label ?? site.name} — ${site.name}. ${site.tagline}`);
    document.title = title;
    meta('description', description.trim().slice(0, 160));
    property('og:title', title);
    property('og:description', description.trim().slice(0, 160));
    property('og:url', window.location.href);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.href;
  }, [pathname]);
}

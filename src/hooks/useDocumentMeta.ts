import { useEffect } from 'react';
import { getRouteMeta } from '../config/seo';

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/**
 * Keep <title>, description, Open Graph and canonical tags in sync on client-side navigation.
 * The initial values are written into static HTML by scripts/prerender.mjs from the same config.
 */
export function useDocumentMeta(pathname: string) {
  useEffect(() => {
    const meta = getRouteMeta(pathname);
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
    setMeta('meta[name="robots"]', 'content', meta.index === false ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) {
      const origin = new URL(canonical.getAttribute('href') ?? window.location.href).origin;
      const href = origin + (meta.path === '/' ? '/' : meta.path);
      canonical.setAttribute('href', href);
      setMeta('meta[property="og:url"]', 'content', href);
    }
  }, [pathname]);
}

import { useEffect } from 'react';
import { getDisplayName, siteConfig } from '../data/siteConfig';

const DEFAULT_DESC =
  'Professional wall and floor tiling for domestic and commercial projects. Careful preparation, accurate setting-out and clean finishes.';

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    const name = getDisplayName();
    const fullTitle = title ? `${title} | ${name}` : name;
    document.title = fullTitle;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description || DEFAULT_DESC);

    
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (siteConfig.websiteDomain) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = `${siteConfig.websiteDomain.replace(/\/$/, '')}${window.location.pathname}`;
    }
  }, [title, description]);
}

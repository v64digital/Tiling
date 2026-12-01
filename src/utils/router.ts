import { useCallback, useEffect, useState } from 'react';

export type RouteParams = Record<string, string>;

export function usePathname(): string {
  const [path, setPath] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return path;
}

export function navigate(to: string, options?: { replace?: boolean }) {
  if (typeof window === 'undefined') return;
  const method = options?.replace ? 'replaceState' : 'pushState';
  window.history[method]({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
  
  if (!to.includes('#')) {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }
}

export function useNavigate() {
  return useCallback((to: string, options?: { replace?: boolean }) => {
    navigate(to, options);
  }, []);
}


export function matchServiceSlug(pathname: string): string | null {
  const m = pathname.match(/^\/tiling-services\/([a-z0-9-]+)\/?$/);
  return m ? m[1] : null;
}

export function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(href + '/');
}

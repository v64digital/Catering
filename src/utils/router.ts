export type RouteParams = Record<string, string>;

export interface RouteMatch {
  path: string;
  params: RouteParams;
}

export function getCurrentPath(): string {
  return window.location.pathname || '/';
}

export function navigate(to: string, replace = false): void {
  if (to.startsWith('http') || to.startsWith('tel:') || to.startsWith('mailto:')) {
    window.location.href = to;
    return;
  }
  if (replace) {
    window.history.replaceState({}, '', to);
  } else {
    window.history.pushState({}, '', to);
  }
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function matchRoute(pattern: string, path: string): RouteMatch | null {
  if (pattern === path) return { path, params: {} };
  if (pattern === '*') return { path, params: {} };

  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts = path.split('/').filter(Boolean);

  if (pattern.includes(':')) {
    if (patternParts.length !== pathParts.length) return null;
    const params: RouteParams = {};
    for (let i = 0; i < patternParts.length; i++) {
      const pp = patternParts[i];
      const vp = pathParts[i];
      if (pp.startsWith(':')) {
        params[pp.slice(1)] = decodeURIComponent(vp);
      } else if (pp !== vp) {
        return null;
      }
    }
    return { path, params };
  }
  return null;
}

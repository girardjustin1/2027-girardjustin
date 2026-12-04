declare global {
  interface Window {
    /** Google Analytics, when it is loaded (index.html; never on a local machine). */
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * The page an address belongs to, for counting visits. The site is one document with addresses
 * after the #, and many of those are places within a page (a section of the home page, a section
 * of About, one picture of a project): they count as their page, so scrolling does not look like
 * a string of visits.
 */
export function pageOf(route: string): string {
  if (route === '/about' || route.startsWith('/about/')) return '/about';
  if (route === '/resume' || route === '/showcase/resume') return '/resume';
  if (route.startsWith('/resume/')) return route;
  if (route === '/showcase/about') return route;
  if (route.startsWith('/showcase/')) return `/showcase/${route.split('/')[2]}`;
  if (route.startsWith('/work/') || route.startsWith('/first-build')) return route;
  return '/';
}

let last: string | null = null;

/** Tells Google Analytics the visitor is on a page, once each time the page changes. Does nothing where analytics is not loaded. */
export function trackPage(route: string) {
  const page = pageOf(route);
  if (page === last) return;
  last = page;
  window.gtag?.('event', 'page_view', {
    page_path: page,
    page_location: `${window.location.origin}${window.location.pathname}#${page}`,
    page_title: document.title,
  });
}

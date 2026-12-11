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
    // The part after the ? stays: a tagged link (?utm_source=linkedin) tells Analytics where the visit came from.
    page_location: `${window.location.origin}${window.location.pathname}${window.location.search}#${page}`,
    page_title: document.title,
  });
}

/**
 * Counts a click on an email or phone link as `contact_click`, with `method` "email" or "phone".
 * The address itself is never sent (Analytics does not allow personal details). Analytics does not
 * see these links on its own: they open a mail or phone app, not another site. Listens once, on
 * the whole document, so every such link on any page counts. Returns a function that stops it.
 */
export function listenForContactClicks(): () => void {
  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest?.('a[href]');
    const href = link?.getAttribute('href') ?? '';
    const method = href.startsWith('mailto:') ? 'email' : href.startsWith('tel:') ? 'phone' : null;
    if (!method) return;
    window.gtag?.('event', 'contact_click', { method, page_path: pageOf(window.location.hash.slice(1) || '/') });
  };
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
}

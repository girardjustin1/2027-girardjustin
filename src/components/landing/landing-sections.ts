import { useEffect, useRef } from 'react';

/**
 * The landing page's sections, top to bottom: the word each one has in an address (`#/work`,
 * `#/faq`, …) and the id of its heading. The page may leave some out (process and quotes, for now).
 */
export const LANDING_SECTIONS = [
  { slug: 'what-i-do', titleId: 'about-design' },
  // The dock of tools at the foot of "What I do": a section inside that one.
  { slug: 'tools', titleId: 'about-tools' },
  { slug: 'work', titleId: 'about-work' },
  { slug: 'process', titleId: 'about-process' },
  { slug: 'why', titleId: 'about-why' },
  { slug: 'clients', titleId: 'about-logos' },
  { slug: 'quotes', titleId: 'about-quotes' },
  { slug: 'faq', titleId: 'about-faq' },
  { slug: 'contact', titleId: 'about-booking' },
] as const;

export type LandingSection = (typeof LANDING_SECTIONS)[number]['slug'];

export const isLandingSection = (slug: string): slug is LandingSection => LANDING_SECTIONS.some((section) => section.slug === slug);

/** A section's element on the page (the `<section>` round its heading), or null if the page leaves it out. */
export function landingSectionElement(slug: LandingSection, root: ParentNode = document): HTMLElement | null {
  const titleId = LANDING_SECTIONS.find((section) => section.slug === slug)?.titleId;
  return titleId ? (root.querySelector<HTMLElement>(`#${titleId}`)?.closest('section') ?? null) : null;
}

/** How far down the window a section's top has to have come for that section to be the one in view. */
const MARK = 0.4;

/** The section in view: the last one whose top has passed the mark, or null above the first (the header). */
export function landingSectionInView(root: ParentNode = document): LandingSection | null {
  const page = document.scrollingElement ?? document.documentElement;
  // At the very foot of the page the last section counts, however short it is.
  const atFoot = window.innerHeight + page.scrollTop >= page.scrollHeight - 2 && page.scrollTop > 0;
  let current: LandingSection | null = null;
  for (const { slug } of LANDING_SECTIONS) {
    const el = landingSectionElement(slug, root);
    if (!el) continue;
    if (atFoot || el.getBoundingClientRect().top <= window.innerHeight * MARK) current = slug;
  }
  return current;
}

/**
 * Reports the section in view as the page scrolls, each time it changes. Pass `null` for no
 * reporting (while something lies over the page, say).
 */
export function useLandingSection(root: { current: ParentNode | null }, onChange: ((section: LandingSection | null) => void) | null | undefined) {
  const report = useRef(onChange);
  useEffect(() => {
    report.current = onChange;
  });
  const on = onChange != null;
  useEffect(() => {
    if (!on) return;
    let frame = 0;
    let last: LandingSection | null | undefined;
    const read = () => {
      frame = 0;
      const now = landingSectionInView(root.current ?? document);
      if (now === last) return;
      // The first reading is only where the page already is: nothing has changed yet.
      const first = last === undefined;
      last = now;
      if (!first) report.current?.(now);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [on, root]);
}

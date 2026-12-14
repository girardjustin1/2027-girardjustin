import { sectionElement, sectionInView, useSectionInView } from './page-sections';

/**
 * The landing page's sections, top to bottom: the word each one has in an address (`#/work`,
 * `#/faq`, …) and the id of its heading. The page may leave some out (process and quotes, for now).
 */
export const LANDING_SECTIONS = [
  // In page order (the section in view is the last one whose top has passed the mark). Since Dec 14 2026 the work
  // comes first, straight under the hero, and What I do follows Why Justin.
  { slug: 'work', titleId: 'about-work' },
  { slug: 'process', titleId: 'about-process' },
  { slug: 'why', titleId: 'about-why' },
  { slug: 'what-i-do', titleId: 'about-design' },
  // The dock of tools at the foot of "What I do": a section inside that one.
  { slug: 'tools', titleId: 'about-tools' },
  { slug: 'clients', titleId: 'about-logos' },
  { slug: 'quotes', titleId: 'about-quotes' },
  { slug: 'faq', titleId: 'about-faq' },
  { slug: 'contact', titleId: 'about-booking' },
] as const;

export type LandingSection = (typeof LANDING_SECTIONS)[number]['slug'];

export const isLandingSection = (slug: string): slug is LandingSection => LANDING_SECTIONS.some((section) => section.slug === slug);

/** A section's element on the page (the `<section>` round its heading), or null if the page leaves it out. */
export const landingSectionElement = (slug: LandingSection, root: ParentNode = document) => sectionElement(LANDING_SECTIONS, slug, root);

/** The section in view: the last one whose top has passed the mark, or null above the first (the header). */
export const landingSectionInView = (root: ParentNode = document): LandingSection | null => sectionInView(LANDING_SECTIONS, root);

/**
 * Reports the section in view as the page scrolls, each time it changes. Pass `null` for no
 * reporting (while something lies over the page, say).
 */
export const useLandingSection = (root: { current: ParentNode | null }, onChange: ((section: LandingSection | null) => void) | null | undefined) =>
  useSectionInView(LANDING_SECTIONS, root, onChange);

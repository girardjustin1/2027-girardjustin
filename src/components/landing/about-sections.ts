import { sectionElement, sectionInView, useSectionInView } from './page-sections';

/**
 * The About page's sections, top to bottom: the word each one has in an address (`#/about/experience`,
 * `#/about/contact`, …) and the id of its heading. A role in the work history has an address under
 * its section: `#/about/experience/<role>` (see `roleSlug`).
 */
export const ABOUT_SECTIONS = [
  { slug: 'me', titleId: 'about-intro' },
  { slug: 'convictions', titleId: 'about-values' },
  { slug: 'fit', titleId: 'about-readers' },
  { slug: 'experience', titleId: 'about-experience' },
  { slug: 'projects', titleId: 'about-projects' },
  { slug: 'away', titleId: 'about-outside' },
  { slug: 'contact', titleId: 'about-booking' },
] as const;

export type AboutSection = (typeof ABOUT_SECTIONS)[number]['slug'];

export const isAboutSection = (slug: string): slug is AboutSection => ABOUT_SECTIONS.some((section) => section.slug === slug);

/** A section's element on the page, or null if the page leaves it out. */
export const aboutSectionElement = (slug: AboutSection, root: ParentNode = document) => sectionElement(ABOUT_SECTIONS, slug, root);

/** The section in view, or null above the first (the headline and photos). */
export const aboutSectionInView = (root: ParentNode = document): AboutSection | null => sectionInView(ABOUT_SECTIONS, root);

/** Reports the section in view as the page scrolls, each time it changes. Pass `null` for no reporting. */
export const useAboutSection = (root: { current: ParentNode | null }, onChange: ((section: AboutSection | null) => void) | null | undefined) =>
  useSectionInView(ABOUT_SECTIONS, root, onChange);

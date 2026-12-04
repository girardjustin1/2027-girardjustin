import { useEffect, useRef } from 'react';

import { onScrollFrames } from '@/lib/scroll-frames';

/** A section of a page: the word it has in an address, and the id of its heading. */
export type PageSection = { slug: string; titleId: string };

/** A section's element on the page (the `<section>` round its heading), or null if the page leaves it out. */
export function sectionElement(sections: readonly PageSection[], slug: string, root: ParentNode = document): HTMLElement | null {
  const titleId = sections.find((section) => section.slug === slug)?.titleId;
  return titleId ? (root.querySelector<HTMLElement>(`#${titleId}`)?.closest('section') ?? null) : null;
}

/** How far down the window a section's top has to have come for that section to be the one in view. */
const MARK = 0.4;

/** The section in view: the last one whose top has passed the mark, or null above the first. */
export function sectionInView<S extends PageSection>(sections: readonly S[], root: ParentNode = document): S['slug'] | null {
  const page = document.scrollingElement ?? document.documentElement;
  // At the very foot of the page the last section counts, however short it is.
  const atFoot = window.innerHeight + page.scrollTop >= page.scrollHeight - 2 && page.scrollTop > 0;
  let current: S['slug'] | null = null;
  for (const { slug } of sections) {
    const el = sectionElement(sections, slug, root);
    if (!el) continue;
    if (atFoot || el.getBoundingClientRect().top <= window.innerHeight * MARK) current = slug;
  }
  return current;
}

/**
 * Reports the section in view as the page scrolls, each time it changes. Pass `null` for no
 * reporting (while something lies over the page, say).
 */
export function useSectionInView<S extends PageSection>(sections: readonly S[], root: { current: ParentNode | null }, onChange: ((section: S['slug'] | null) => void) | null | undefined) {
  const report = useRef(onChange);
  useEffect(() => {
    report.current = onChange;
  });
  const on = onChange != null;
  useEffect(() => {
    if (!on) return;
    let last: S['slug'] | null | undefined;
    let read = -Infinity;
    // Read while the page is moving and for a moment after: where its scrolling is smoothed, the
    // page goes on gliding after the last scroll event, and the last word must be where it settles.
    return onScrollFrames(() => {
      const time = performance.now();
      if (time - read < 80) return;
      read = time;
      const now = sectionInView(sections, root.current ?? document);
      if (now === last) return;
      // The first reading is only where the page already is: nothing has changed yet.
      const first = last === undefined;
      last = now;
      if (!first) report.current?.(now);
    });
  }, [on, root, sections]);
}

import { useEffect, type RefObject } from 'react';

import { onScrollFrames } from '@/lib/scroll-frames';

/** How small a card is when it comes in from below, and where on the way up the window it reaches full size. */
const SMALL = 0.5;
/** A card starts to grow when its top is this far down (in window heights), over this much travel. */
const START = 1.3;
const TRAVEL = 0.72;
/** Cards further right start later: by this many window heights across the full width. */
const LAG = 0.5;

/**
 * Cards that grow with the scroll. Inside `box`, every element marked `data-grow-cell` keeps its
 * card's place in the grid, and the card (its first child) comes up from below at half size and
 * grows as the page scrolls until the cards close into the grid; the ones further right catch up a
 * little later. The growth follows the scroll both ways. Nothing happens with reduced motion.
 * `count` is how many cards there are: the cells are found again when it changes.
 * Motion reference: the client logos on outcrowd.io (seen Dec 3 2026). Their code is not used.
 */
export function useScrollGrow(box: RefObject<HTMLElement | null>, count: number) {
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cells = [...el.querySelectorAll<HTMLElement>('[data-grow-cell]')];
    const last = new WeakMap<HTMLElement, string>();
    const stop = onScrollFrames(() => {
      const view = window.innerHeight;
      const row = el.getBoundingClientRect();
      // Nowhere near the window: nothing to do.
      if (row.bottom < -view || row.top > view * 2.5) return;
      for (const cell of cells) {
        const card = cell.firstElementChild as HTMLElement | null;
        if (!card) continue;
        // The cell keeps the card's place in the grid; only the card inside it changes size.
        const place = cell.getBoundingClientRect();
        const across = row.width > 0 ? (place.left - row.left) / row.width : 0;
        const come = Math.min(1, Math.max(0, (view * (START - across * LAG) - place.top) / (view * TRAVEL)));
        const scale = (SMALL + (1 - SMALL) * (1 - (1 - come) ** 3)).toFixed(4);
        if (last.get(card) === scale) continue;
        last.set(card, scale);
        card.style.scale = scale;
      }
    });
    return () => {
      stop();
      for (const cell of cells) (cell.firstElementChild as HTMLElement | null)?.style.removeProperty('scale');
    };
  }, [box, count]);
}

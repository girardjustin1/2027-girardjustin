import { useLayoutEffect } from 'react';

/**
 * Holds the page where it is while `locked`: the window cannot be scrolled by wheel, keys, touch or
 * the scroll bar, and nothing on the page moves when the scroll bar goes (its room is kept). The
 * page scrolls again the moment the lock is let go. For something that lies over the page and has
 * to find the page as it left it (a project that folds back onto its card).
 */
export function useScrollLock(locked: boolean) {
  useLayoutEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const before = { overflow: root.style.overflow, gutter: root.style.scrollbarGutter };
    root.style.scrollbarGutter = 'stable';
    root.style.overflow = 'hidden';
    root.dataset.scrollLocked = '';
    return () => {
      root.style.overflow = before.overflow;
      root.style.scrollbarGutter = before.gutter;
      delete root.dataset.scrollLocked;
    };
  }, [locked]);
}

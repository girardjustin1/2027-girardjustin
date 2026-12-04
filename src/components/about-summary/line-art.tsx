import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

import './line-art.css';

export type LineArtProps = {
  /** SVG markup from src/assets/about/abstract/line (import with `?raw`). Our own files only. */
  svg: string;
  /** Start the animation without waiting for the icon to scroll into view. */
  play?: boolean;
  className?: string;
};

/**
 * One abstract line icon. Its outlines draw and its green shape arrives the first time the icon
 * scrolls into view. Decorative: hidden from screen readers. With reduced motion it is simply shown.
 */
export function LineArt({ svg, play, className }: LineArtProps) {
  const ref = useRef<HTMLSpanElement>(null);
  // Without IntersectionObserver there is nothing to wait for: show the icon.
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === 'undefined');
  const drawn = play ?? seen;

  useEffect(() => {
    const el = ref.current;
    if (!el || seen || play != null) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setSeen(true);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [seen, play]);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-drawn={drawn ? 'true' : 'false'}
      className={cn('line-art', className)}
      // Static markup from our own asset files, never user input.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

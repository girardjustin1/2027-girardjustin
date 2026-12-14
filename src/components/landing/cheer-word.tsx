import { useEffect, useRef, useState, type CSSProperties } from 'react';

import { whenWipeDone } from '@/components/site/page-wipe';
import { cn } from '@/lib/utils';

export type CheerWordProps = {
  /** The word. */
  children: string;
  /** The colours of the band that runs through the letters, left to right. */
  colors: string[];
  /** Called each time the pointer comes onto the word, or it is tapped, with the word's element. */
  onCheer?: (word: HTMLElement) => void;
  /** Shimmer (and cheer) once by itself, this long (ms) after the colours are known, as the line loads. */
  autoAfter?: number;
  className?: string;
};

/**
 * A word in a headline that shimmers when the pointer comes onto it: a band of colours runs once
 * through its letters, left to right, and the word is back in the headline's own ink when it has
 * passed. It tells whoever holds it each time, so they can celebrate too. With reduced motion the
 * letters simply take the colours while the pointer is on the word.
 */
export function CheerWord({ children, colors, onCheer, autoAfter, className }: CheerWordProps) {
  const [shimmering, setShimmering] = useState(false);
  const self = useRef<HTMLSpanElement>(null);
  const fired = useRef(false);
  const told = useRef(onCheer);
  useEffect(() => {
    told.current = onCheer;
  });
  const ready = colors.length > 0;
  // As the line loads: once the colours are known, the band runs through by itself and the celebration plays
  // (Justin, Dec 14 2026: "when the line loads can we do the rainbow gradient effect with the celebration").
  useEffect(() => {
    if (autoAfter == null || !ready || fired.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // After a wipe between pages, it waits until the wipe has finished and the guide has handed over the page's own
    // avatar, then goes almost at once, so the landing flows straight into the celebration (hiring-auditor, Dec 14 2026).
    let timer = 0;
    const cancel = whenWipeDone((waited) => {
      timer = window.setTimeout(
        () => {
          fired.current = true;
          setShimmering(true);
          if (self.current) told.current?.(self.current);
        },
        waited ? Math.min(autoAfter, 120) : autoAfter,
      );
    });
    return () => {
      cancel();
      window.clearTimeout(timer);
    };
  }, [autoAfter, ready]);
  // Three words wide: ink, the colours across the middle third, ink. Sliding it through shows each in turn.
  const band = colors.map((color, i) => `${color} ${(36 + (28 * (i + 0.5)) / colors.length).toFixed(1)}%`);
  const image = `linear-gradient(90deg, var(--foreground) 0%, var(--foreground) 33.4%, ${band.join(', ')}, var(--foreground) 66.6%, var(--foreground) 100%)`;
  const still = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <span
      ref={self}
      data-cheer-word=""
      data-shimmering={shimmering ? '' : undefined}
      onPointerEnter={(event) => {
        if (colors.length > 0) setShimmering(true);
        onCheer?.(event.currentTarget);
      }}
      onPointerLeave={() => {
        if (still()) setShimmering(false);
      }}
      onAnimationEnd={() => setShimmering(false)}
      // The padding gives the colours room behind letters that reach past the word's own box.
      className={cn(
        'cursor-default',
        shimmering && '-mx-[0.06em] animate-shimmer-through bg-clip-text px-[0.06em] py-[0.14em] text-transparent motion-reduce:animate-none motion-reduce:[background-position:50%_0]',
        className,
      )}
      style={shimmering ? ({ backgroundImage: image, backgroundSize: '300% 100%' } as CSSProperties) : undefined}
    >
      {children}
    </span>
  );
}

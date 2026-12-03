import { useState, type CSSProperties } from 'react';

import { cn } from '@/lib/utils';

export type CheerWordProps = {
  /** The word. */
  children: string;
  /** The colours of the band that runs through the letters, left to right. */
  colors: string[];
  /** Called each time the pointer comes onto the word, or it is tapped, with the word's element. */
  onCheer?: (word: HTMLElement) => void;
  className?: string;
};

/**
 * A word in a headline that shimmers when the pointer comes onto it: a band of colours runs once
 * through its letters, left to right, and the word is back in the headline's own ink when it has
 * passed. It tells whoever holds it each time, so they can celebrate too. With reduced motion the
 * letters simply take the colours while the pointer is on the word.
 */
export function CheerWord({ children, colors, onCheer, className }: CheerWordProps) {
  const [shimmering, setShimmering] = useState(false);
  // Three words wide: ink, the colours across the middle third, ink. Sliding it through shows each in turn.
  const band = colors.map((color, i) => `${color} ${(36 + (28 * (i + 0.5)) / colors.length).toFixed(1)}%`);
  const image = `linear-gradient(90deg, var(--foreground) 0%, var(--foreground) 33.4%, ${band.join(', ')}, var(--foreground) 66.6%, var(--foreground) 100%)`;
  const still = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <span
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

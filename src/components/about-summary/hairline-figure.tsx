import {
  Branches,
  Cabinet,
  Dish,
  Exploded,
  Format,
  Hub,
  Keyboard,
  Laptop,
  Loupe,
  Phone,
  Query,
  Rebuild,
  Relay,
  Riffle,
  Settle,
  Slow,
  Stack,
  Terminal,
  Terrain,
} from '@lucasmarkes/hairline/react';

import { cn } from '@/lib/utils';

/** The Hairline figures tried on the About draft (the package has thirty-three). */
const FIGURES = {
  branches: Branches,
  cabinet: Cabinet,
  dish: Dish,
  exploded: Exploded,
  format: Format,
  hub: Hub,
  keyboard: Keyboard,
  laptop: Laptop,
  loupe: Loupe,
  phone: Phone,
  query: Query,
  rebuild: Rebuild,
  relay: Relay,
  riffle: Riffle,
  settle: Settle,
  slow: Slow,
  stack: Stack,
  terminal: Terminal,
  terrain: Terrain,
} as const;

export type HairlineName = keyof typeof FIGURES;

export type HairlineFigureProps = {
  figure: HairlineName;
  /** How strongly the figure answers the pointer, 0 to 1. */
  intensity?: number;
  /** Walk through its answer on its own until a pointer arrives. Rests under reduced motion. */
  play?: boolean;
  /** Draw the lit strokes in the brand green instead of the text colour. */
  accent?: boolean;
  /** 'bright' lifts the resting lines, for a figure on a near-black card. */
  tone?: 'default' | 'bright';
  className?: string;
};

/**
 * One isometric line figure from @lucasmarkes/hairline (MIT), dressed in the site's warm greys.
 * It answers the pointer. Decorative here: the text beside it carries the meaning.
 * The plate colour must match what the figure sits on, so it follows `--hairline-surface`.
 */
export function HairlineFigure({ figure, intensity = 0.5, play = true, accent = false, tone = 'default', className }: HairlineFigureProps) {
  const Figure = FIGURES[figure];
  return (
    <Figure
      intensity={intensity}
      play={play}
      aria-hidden="true"
      className={cn(
        '[--hairline-plate:var(--hairline-surface,var(--muted))] [--hairline-stroke:1.1]',
        '[--hairline-edge:#8f8985] [--hairline-lo:#e2ddd9] [--hairline-mid:#c4bfbb]',
        tone === 'bright'
          ? 'dark:[--hairline-edge:#b9b4af] dark:[--hairline-lo:#3d3a37] dark:[--hairline-mid:#75716c]'
          : 'dark:[--hairline-edge:#77726e] dark:[--hairline-lo:#2b2927] dark:[--hairline-mid:#45423f]',
        accent ? '[--hairline-hi:var(--color-brand)]' : '[--hairline-hi:var(--foreground)]',
        className,
      )}
    />
  );
}

import type { CSSProperties } from 'react';

import { cn } from '@/lib/utils';

/** One real component (a cropped capture from the design system's Storybook) placed in the tile. */
export type CollageItem = {
  src: string;
  alt: string;
  /** Width as a share of the tile (0–1). */
  width: number;
  /** Horizontal centre (0–1). Values outside 0–1 let the piece run off the edge. */
  x: number;
  /** Top edge (0–1). */
  y: number;
  /** Put the capture on a white card with padding. Use for loose elements with no surface of their own. */
  card?: boolean;
  /** Corner radius of the piece, in tile-width units (default 1.4). 0 for pieces with their own shape. */
  radius?: number;
  /** No shadow, for logos and illustrations that should sit flat on the surface. */
  flat?: boolean;
  rotate?: number;
  z?: number;
};

export type Collage = {
  aspect?: string;
  /** Surface behind the pieces (CSS). Default: the warm container colour. */
  background?: string;
  /** Brand colour; a few percent of it tints the surface so each project reads differently. */
  tint?: string;
  items: CollageItem[];
  caption?: string;
};

/**
 * A cover built from real components of one design system: cropped captures of live Storybook
 * stories, arranged on the warm container surface. No devices, no generated backgrounds.
 * Sizes inside the tile use container units, so the layout holds at any tile size.
 */
export function ComponentCollage({
  collage,
  className,
  rounded = false,
}: {
  collage: Collage;
  className?: string;
  rounded?: boolean;
}) {
  const { aspect = '4 / 3', background, tint, items, caption } = collage;
  const surface =
    background ?? (tint ? `color-mix(in oklab, ${tint} 7%, var(--muted))` : 'var(--muted)');
  return (
    <figure className={cn('flex flex-col gap-2.5', className)}>
      <div
        className={cn('group relative w-full overflow-hidden [container-type:inline-size]', rounded && 'rounded-2xl')}
        style={{ aspectRatio: aspect, background: surface }}
      >
        {items.map((item, i) => {
          const radius = `${item.radius ?? 1.4}cqw`;
          const box: CSSProperties = {
            width: `${item.width * 100}%`,
            left: `${(item.x - item.width / 2) * 100}%`,
            top: `${item.y * 100}%`,
            zIndex: item.z ?? i + 1,
            rotate: item.rotate ? `${item.rotate}deg` : undefined,
            // Pieces drift up a little on hover, later ones a touch more.
            transitionDelay: `${i * 25}ms`,
          };
          const shadow = item.flat
            ? undefined
            : '0 0.15cqw 0.4cqw rgb(12 10 8 / 0.05), 0 1.6cqw 3.6cqw -1cqw rgb(12 10 8 / 0.16)';
          return (
            <div
              key={item.src + i}
              className="absolute transition-transform duration-700 ease-out group-hover:-translate-y-[1.2cqw] motion-reduce:transition-none"
              style={box}
            >
              {item.card ? (
                <div className="bg-white" style={{ borderRadius: radius, padding: '1.8cqw', boxShadow: shadow }}>
                  <img src={item.src} alt={item.alt} className="block w-full" />
                </div>
              ) : (
                <img
                  src={item.src}
                  alt={item.alt}
                  className="block w-full"
                  style={{ borderRadius: radius, boxShadow: shadow }}
                />
              )}
            </div>
          );
        })}
      </div>
      {caption && <figcaption className="text-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

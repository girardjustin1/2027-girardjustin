import type { CSSProperties } from 'react';

import { cn } from '@/lib/utils';

export type FanPhoto = { src: string; alt: string; /** `object-position`, to keep the people in the crop. */ position?: string };

export type PhotoFanProps = {
  photos: FanPhoto[];
  className?: string;
};

/** How each print leans, in degrees, and how far it sits below the line, as a share of its height. */
const LEAN = [-5, 3, -2, 4, -3, 2];
const DROP = [2, -3, 3, -1, 2, -2];

/**
 * A handful of photos laid out like prints dealt on a table: upright ones, each leaning a little
 * and overlapping the next, with a white edge. They are in black and white until the pointer is on
 * one; that one straightens, comes to the front and shows its colour. On a phone they are a row to
 * swipe through instead, upright and side by side. A list of images, nothing to press.
 */
export function PhotoFan({ photos, className }: PhotoFanProps) {
  const count = Math.max(1, photos.length);
  // On a wide screen the prints share the width, each overlapping the one before by a fifth of itself.
  const width = 100 / (count - (count - 1) * 0.2);
  return (
    <ul
      data-photo-fan=""
      className={cn(
        'm-0 flex list-none p-0 max-md:-mx-[clamp(20px,5vw,80px)] max-md:snap-x max-md:snap-mandatory max-md:gap-3 max-md:overflow-x-auto max-md:px-[clamp(20px,5vw,80px)] max-md:pb-2 max-md:[scrollbar-width:none] md:items-center md:py-[4%]',
        className,
      )}
      style={{ '--print': `${width}%`, '--lap': `${-width * 0.2}%` } as CSSProperties}
    >
      {photos.map((photo, i) => (
        <li
          key={photo.src}
          className={cn(
            'group/print relative flex-none max-md:w-[62%] max-md:snap-center md:w-[var(--print)] md:not-first:ml-[var(--lap)]',
            'md:[rotate:var(--lean)] md:[translate:0_var(--drop)] md:transition-[rotate,translate,scale] md:duration-500 md:ease-[cubic-bezier(0.16,1,0.3,1)] md:hover:z-10 md:hover:[rotate:0deg] md:hover:[scale:1.08] md:hover:[translate:0_-3%] motion-reduce:transition-none',
          )}
          style={{ '--lean': `${LEAN[i % LEAN.length]}deg`, '--drop': `${DROP[i % DROP.length]}%` } as CSSProperties}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            decoding="async"
            loading="lazy"
            draggable={false}
            className="block aspect-[4/5] w-full rounded-[clamp(12px,1.3vw,20px)] bg-muted object-cover shadow-[0_10px_30px_-12px_rgb(0_0_0/0.35)] ring-[clamp(3px,0.35vw,5px)] ring-background grayscale transition-[filter] duration-500 group-hover/print:grayscale-0 motion-reduce:transition-none"
            style={{ objectPosition: photo.position ?? '50% 50%' }}
          />
        </li>
      ))}
    </ul>
  );
}

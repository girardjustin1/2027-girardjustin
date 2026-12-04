import { Reorder } from 'motion/react';
import { useEffect, useState, type CSSProperties } from 'react';

import { cn } from '@/lib/utils';

export type FanPhoto = { src: string; alt: string; /** `object-position`, to keep the people in the crop. */ position?: string };

export type PhotoFanProps = {
  photos: FanPhoto[];
  /** How much of itself each print lays over the one before, 0 to 0.6. More overlap makes the prints larger. Default 0.2. */
  lap?: number;
  /**
   * The prints can be picked up and dragged into another order, the others making room as one
   * passes. On a wide screen only (on a phone the row is swiped). Default false.
   */
  sortable?: boolean;
  className?: string;
};

/** How each print leans, in degrees, and how far it sits below the line, as a share of its height. */
const LEAN = [-5, 3, -2, 4, -3, 2];
const DROP = [2, -3, 3, -1, 2, -2];

const PRINT =
  'group/print relative flex-none max-md:w-[62%] max-md:snap-center md:w-[var(--print)] md:not-first:ml-[var(--lap)] ' +
  'md:[rotate:var(--lean)] md:[translate:0_var(--drop)] md:transition-[rotate,translate,scale] md:duration-500 md:ease-[cubic-bezier(0.16,1,0.3,1)] md:hover:z-10 md:hover:[rotate:0deg] md:hover:[scale:1.08] md:hover:[translate:0_-3%] motion-reduce:transition-none';
const PICTURE =
  'block aspect-[4/5] w-full rounded-[clamp(12px,1.3vw,20px)] bg-muted object-cover shadow-[0_10px_30px_-12px_rgb(0_0_0/0.35)] ring-[clamp(3px,0.35vw,5px)] ring-background grayscale transition-[filter] duration-500 group-hover/print:grayscale-0 motion-reduce:transition-none';

/**
 * A handful of photos laid out like prints dealt on a table: upright ones, each leaning a little
 * and overlapping the next, with a white edge. They are in black and white until the pointer is on
 * one; that one straightens, comes to the front and shows its colour. With `sortable` a print can
 * be picked up and dragged along the row into another place. On a phone they are a row to swipe
 * through instead, upright and side by side. A list of images.
 * The dragging uses Motion's `Reorder`.
 */
export function PhotoFan({ photos, lap = 0.2, sortable = false, className }: PhotoFanProps) {
  const [order, setOrder] = useState(photos);
  // Other photos given: start again from their order.
  const given = photos.map((photo) => photo.src).join(' ');
  const [held, setHeld] = useState(given);
  if (held !== given) {
    setHeld(given);
    setOrder(photos);
  }
  /** Dragging is for a wide screen with a fine pointer; the phone's row is swiped. */
  const [roomy, setRoomy] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const read = () => setRoomy(query.matches);
    read();
    query.addEventListener('change', read);
    return () => query.removeEventListener('change', read);
  }, []);
  const [dragging, setDragging] = useState<string | null>(null);

  const count = Math.max(1, order.length);
  // On a wide screen the prints share the width, each overlapping the one before by `lap` of itself.
  const over = Math.min(0.6, Math.max(0, lap));
  const width = 100 / (count - (count - 1) * over);
  const frame = cn(
    'm-0 flex list-none p-0 max-md:-mx-[clamp(20px,5vw,80px)] max-md:snap-x max-md:snap-mandatory max-md:gap-3 max-md:overflow-x-auto max-md:px-[clamp(20px,5vw,80px)] max-md:pb-2 max-md:[scrollbar-width:none] md:items-center md:py-[4%]',
    className,
  );
  const vars = { '--print': `${width}%`, '--lap': `${-width * over}%` } as CSSProperties;
  const lean = (i: number) => ({ '--lean': `${LEAN[i % LEAN.length]}deg`, '--drop': `${DROP[i % DROP.length]}%` }) as CSSProperties;
  const picture = (photo: FanPhoto) => (
    <img src={photo.src} alt={photo.alt} decoding="async" loading="lazy" draggable={false} className={PICTURE} style={{ objectPosition: photo.position ?? '50% 50%' }} />
  );

  if (!sortable) {
    return (
      <ul data-photo-fan="" className={frame} style={vars}>
        {order.map((photo, i) => (
          <li key={photo.src} className={PRINT} style={lean(i)}>
            {picture(photo)}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <Reorder.Group as="ul" axis="x" values={order} onReorder={setOrder} data-photo-fan="" data-sortable="" className={frame} style={vars}>
      {order.map((photo, i) => (
        <Reorder.Item
          as="li"
          key={photo.src}
          value={photo}
          drag={roomy ? 'x' : false}
          onDragStart={() => setDragging(photo.src)}
          onDragEnd={() => setDragging(null)}
          // The cursor's dot stays small over a print, so the picture under it can be seen.
          data-cursor="dot"
          data-dragging={dragging === photo.src ? '' : undefined}
          className={cn(PRINT, roomy && 'cursor-grab touch-pan-y select-none active:cursor-grabbing data-[dragging]:z-20 data-[dragging]:[rotate:0deg] data-[dragging]:[scale:1.08]')}
          style={lean(i)}
        >
          {picture(photo)}
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
}

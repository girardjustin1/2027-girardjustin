import { motion } from 'motion/react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

import { cn } from '@/lib/utils';

import { PhotoFan, type FanPhoto } from './photo-fan';

/**
 * A thing lying on the table: a cut-out picture of it, seen from above. `x` and `y` are where its
 * middle is, as shares (0 to 100) of the table's width and height; `w` is its width as a share of
 * the table's width; `turn` is how it is turned, in degrees. `name` is only for telling them apart.
 */
export type TableObject = { name: string; src: string; x: number; y: number; w: number; turn?: number };

export type PhotoTableProps = {
  photos: FanPhoto[];
  objects: TableObject[];
  /** How much of itself each print lays over the one before (see `PhotoFan`). Default 0.3. */
  lap?: number;
  /**
   * How much of the table's width the fan of prints takes, 30 to 100. With few prints a narrower
   * fan keeps them a sensible size and leaves the sides free for things. Default 100.
   */
  fan?: number;
  className?: string;
};

/**
 * A table seen from above, with no table drawn: a fan of prints across the middle (they can be
 * dragged into another order) and, scattered round them on the white of the page, small things
 * that say who the photos' owner is. Each thing can be picked up and moved. They arrive one after
 * another when the table comes into view. On a phone the prints are a row to swipe and the things
 * sit in a strip under it. The things are decoration: screen readers get the photos only.
 * The things are cut-outs with a transparent ground, so they can lie on the page or over a print.
 */
export function PhotoTable({ photos, objects, lap = 0.3, fan = 100, className }: PhotoTableProps) {
  const table = useRef<HTMLDivElement>(null);
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    const el = table.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setArrived(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setArrived(true);
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={table} data-photo-table="" data-in={arrived ? '' : undefined} className={cn('group/table relative', className)}>
      {/* Room above and below the prints (and, with a narrow fan, beside them) for the things round them. */}
      <div className="md:mx-auto md:w-[var(--fan)] md:py-[11%]" style={{ '--fan': `${Math.min(100, Math.max(30, fan))}%` } as CSSProperties}>
        <PhotoFan photos={photos} lap={lap} sortable />
      </div>
      {objects.map((object, i) => (
        <motion.img
          key={object.name}
          src={object.src}
          alt=""
          aria-hidden="true"
          data-table-object={object.name}
          // The cursor's dot stays small over a thing, so it can be seen.
          data-cursor="dot"
          draggable={false}
          loading="lazy"
          decoding="async"
          drag
          dragConstraints={table}
          dragElastic={0.12}
          dragMomentum={false}
          whileDrag={{ scale: 1.08, zIndex: 40 }}
          className={cn(
            'absolute z-10 h-auto cursor-grab touch-none drop-shadow-[0_6px_10px_rgb(0_0_0/0.14)] select-none active:cursor-grabbing max-md:hidden',
            // It arrives a moment after the one before it. (`translate`, `rotate` and `scale` are its place; dragging moves it by `transform`.)
            '[rotate:var(--turn)] [scale:0.7] [translate:-50%_-50%] opacity-0 transition-[opacity,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [transition-delay:var(--d)] group-data-[in]/table:[scale:1] group-data-[in]/table:opacity-100 motion-reduce:[scale:1] motion-reduce:opacity-100 motion-reduce:transition-none',
          )}
          style={{ left: `${object.x}%`, top: `${object.y}%`, width: `${object.w}%`, '--turn': `${object.turn ?? 0}deg`, '--d': `${120 + i * 55}ms` } as CSSProperties}
        />
      ))}
      {/* On a phone: the same things, small, in a strip under the row of prints. */}
      <ul aria-hidden="true" className="m-0 mt-5 flex list-none flex-wrap items-center justify-center gap-x-4 gap-y-3 p-0 md:hidden">
        {objects.slice(0, 10).map((object) => (
          <li key={object.name} className="w-[15%]">
            <img src={object.src} alt="" loading="lazy" decoding="async" draggable={false} className="block h-auto w-full" style={{ rotate: `${object.turn ?? 0}deg` }} />
          </li>
        ))}
      </ul>
    </div>
  );
}

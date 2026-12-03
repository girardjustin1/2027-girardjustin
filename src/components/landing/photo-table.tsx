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
  className?: string;
};

/** How each print leans, in degrees, and how far its middle sits off the table's middle line, in hundredths of the table's height. */
const LEAN = [-5, 3, -2, 4, -3, 2];
const DROP = [1.5, -2.5, 2.5, -1, 1.5, -2];
/** The most a print is wide, as a share of the table's width, and how much of itself it lays over the next at the start. */
const PRINT_MOST = 21;
const LAP = 0.2;

/**
 * A table seen from above, with no table drawn: prints laid across the middle, each leaning a
 * little, and scattered round them on the white of the page small things that say who the photos'
 * owner is. Everything on it can be picked up, moved anywhere on the table and left there: prints
 * and things alike. A print that is picked up comes to the top of the prints; the things always lie
 * over the prints. The prints are black and white until the pointer is on one. Everything arrives
 * in turn when the table comes into view. On a phone the prints are a row to swipe and the things
 * sit in a strip under it. The things are decoration: screen readers get the photos only.
 * The things are cut-outs with a transparent ground, so they can lie on the page or over a print.
 */
export function PhotoTable({ photos, objects, className }: PhotoTableProps) {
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
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  /** Which print was picked up last, and after which: the later, the higher it lies. */
  const [lifted, setLifted] = useState<Record<string, number>>({});
  const lifts = useRef(0);

  // The prints share the table's width at the start, each laid a little over the one before, up to a sensible size.
  const count = Math.max(1, photos.length);
  const width = Math.min(PRINT_MOST, 92 / (count - (count - 1) * LAP));
  const step = width * (1 - LAP);
  const first = 50 - (step * (count - 1)) / 2;
  const arrive =
    'opacity-0 transition-[opacity,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [transition-delay:var(--d)] group-data-[in]/table:opacity-100 motion-reduce:opacity-100 motion-reduce:transition-none';

  return (
    <div data-photo-table="" data-in={arrived ? '' : undefined} className={cn('group/table', className)}>
      {/* A wide screen: the table itself, where everything can be moved. */}
      <div ref={table} className="relative aspect-[7/4] max-md:hidden">
        {photos.map((photo, i) => (
          <motion.div
            key={photo.src}
            data-table-print=""
            // The cursor's dot stays small over a print, so the picture under it can be seen.
            data-cursor="dot"
            drag
            dragConstraints={table}
            dragElastic={0.1}
            dragMomentum={false}
            onDragStart={() => setLifted((now) => ({ ...now, [photo.src]: ++lifts.current }))}
            whileDrag={{ scale: 1.05 }}
            className={cn(
              'group/print absolute cursor-grab touch-none select-none active:cursor-grabbing',
              // Its place and lean are `translate` and `rotate`; dragging moves it by `transform`, and leaves it where it is let go.
              '[rotate:var(--lean)] [scale:0.92] [translate:-50%_-50%] hover:[rotate:0deg] group-data-[in]/table:[scale:1] motion-reduce:[scale:1]',
              'transition-[opacity,scale,rotate] duration-500',
              arrive,
            )}
            style={
              {
                left: `${first + i * step}%`,
                top: `${50 + DROP[i % DROP.length]}%`,
                width: `${width}%`,
                zIndex: 1 + (lifted[photo.src] ?? 0),
                '--lean': `${LEAN[i % LEAN.length]}deg`,
                '--d': `${i * 70}ms`,
              } as CSSProperties
            }
          >
            <img
              src={photo.src}
              alt={photo.alt}
              decoding="async"
              draggable={false}
              className="block aspect-[4/5] w-full rounded-[clamp(12px,1.3vw,20px)] bg-muted object-cover shadow-[0_10px_30px_-12px_rgb(0_0_0/0.35)] ring-[clamp(3px,0.35vw,5px)] ring-background grayscale transition-[filter] duration-500 group-hover/print:grayscale-0 motion-reduce:transition-none"
              style={{ objectPosition: photo.position ?? '50% 50%' }}
            />
          </motion.div>
        ))}
        {objects.map((object, i) => (
          <motion.img
            key={object.name}
            src={object.src}
            alt=""
            aria-hidden="true"
            data-table-object={object.name}
            data-cursor="dot"
            draggable={false}
            loading="lazy"
            decoding="async"
            drag
            dragConstraints={table}
            dragElastic={0.12}
            dragMomentum={false}
            whileDrag={{ scale: 1.08, zIndex: 2000 }}
            className={cn(
              'absolute z-[1000] h-auto cursor-grab touch-none drop-shadow-[0_6px_10px_rgb(0_0_0/0.14)] select-none active:cursor-grabbing',
              '[rotate:var(--turn)] [scale:0.7] [translate:-50%_-50%] group-data-[in]/table:[scale:1] motion-reduce:[scale:1]',
              arrive,
            )}
            style={{ left: `${object.x}%`, top: `${object.y}%`, width: `${object.w}%`, '--turn': `${object.turn ?? 0}deg`, '--d': `${photos.length * 70 + 80 + i * 55}ms` } as CSSProperties}
          />
        ))}
      </div>

      {/* A phone: the prints as a row to swipe, and the things, small, in a strip under it. */}
      <div className="md:hidden">
        <PhotoFan photos={photos} />
        <ul aria-hidden="true" className="m-0 mt-5 flex list-none flex-wrap items-center justify-center gap-x-4 gap-y-3 p-0">
          {objects.slice(0, 10).map((object) => (
            <li key={object.name} className="w-[15%]">
              <img src={object.src} alt="" loading="lazy" decoding="async" draggable={false} className="block h-auto w-full" style={{ rotate: `${object.turn ?? 0}deg` }} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

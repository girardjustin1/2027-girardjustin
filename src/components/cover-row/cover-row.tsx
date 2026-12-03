import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { useHoverIntent } from '@/lib/use-hover-intent';
import { cn } from '@/lib/utils';

export type CoverRowItem = {
  id: string;
  name: string;
  /** Shown beside the name on the wide card. */
  category?: string;
  href: string;
  image: { src: string; alt: string; position?: string };
};

export type CoverRowProps = {
  /** Names the list for screen readers, e.g. "Selected work". */
  label: string;
  items: CoverRowItem[];
  /** How many cards show at once on a wide screen. Fewer on smaller ones. */
  inView?: number;
  previousLabel?: string;
  nextLabel?: string;
  /** For the scrolling box. */
  className?: string;
  /** For the row inside it, e.g. padding at its end. */
  rowClassName?: string;
};

/** Width over height of a card at rest. */
const ASPECT = 0.72;
/** How much of the next card peeks in when there are more than fit. */
const PEEK = 0.3;
/** How wide the hovered card grows, in card widths, and the most another card gives up for it. */
const GROW = 2.2;
const GIVE = 0.28;
const EASE = 'cubic-bezier(0.5, 0, 0.15, 1)';

/**
 * A row of tall round cards, each a link. The card under the pointer (or reached with the keyboard)
 * grows wide and shows more of its picture while the others narrow, so the row keeps its length;
 * its name sits on a pill at the foot. With more cards than fit, the next one peeks in and the row
 * scrolls sideways, by trackpad, swipe, keyboard or the two arrow buttons.
 * The same cards as the Showcase covers. Layout reference: a card row on klarna.com/us (Dec 3 2026).
 */
export function CoverRow({ label, items, inView = 4, previousLabel = 'Previous', nextLabel = 'Next', className, rowClassName }: CoverRowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ width: 0, inset: 0 });
  const [ends, setEnds] = useState({ start: true, end: true });
  const [reduced, setReduced] = useState(false);
  const hover = useHoverIntent();
  const count = items.length;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const row = el.firstElementChild;
      const inset = row ? parseFloat(getComputedStyle(row).paddingRight) || 0 : 0;
      setBox({ width: el.clientWidth, inset });
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener('change', read);
    return () => query.removeEventListener('change', read);
  }, []);

  const { width, inset } = box;
  // Whole cards in view: the asked-for number on a wide box, three on a middling one, one on a phone.
  const whole = width >= 900 ? inView : width >= 600 ? Math.min(inView, 3) : 1;
  const gap = Math.round(Math.min(28, Math.max(10, width * 0.016)));
  const more = count > whole;
  const card = more ? (width - gap * whole) / (whole + PEEK) : (width - inset - gap * (whole - 1)) / whole;
  const rowWidth = card * count + gap * Math.max(0, count - 1);
  const grows = !reduced && whole > 1 && count > 1;
  const grown = grows ? hover.hovered : null;
  const wide = Math.min(GROW, 1 + (count - 1) * GIVE);
  // The flex share that makes the hovered card `wide` cards across while the rest split what is left.
  const share = (wide * (count - 1)) / (count - wide);

  const readEnds = () => {
    const el = ref.current;
    if (!el) return;
    setEnds({ start: el.scrollLeft <= 1, end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 1 });
  };
  useEffect(readEnds, [width, count]);

  const step = (direction: 1 | -1) =>
    ref.current?.scrollBy({ left: direction * (card + gap) * Math.max(1, whole - 1), behavior: reduced ? 'auto' : 'smooth' });

  return (
    <div>
      <div
        ref={ref}
        onScroll={readEnds}
        className={cn('overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', className)}
      >
        <ul
          aria-label={label}
          className={cn('m-0 box-content flex list-none p-0', rowClassName)}
          style={{ gap, width: width ? rowWidth : undefined, visibility: width ? undefined : 'hidden' }}
        >
          {items.map((item, i) => (
            <li
              key={item.id}
              className="min-w-0"
              style={{
                flex: `${grown === i ? share : 1} 1 0`,
                transition: reduced ? 'none' : `flex-grow 640ms ${EASE}`,
              }}
              onPointerEnter={(e) => hover.over(i, e)}
              onPointerMove={(e) => hover.over(i, e)}
              onPointerLeave={hover.out}
            >
              <a
                href={item.href}
                onFocus={(e) => {
                  if (e.currentTarget.matches(':focus-visible')) hover.set(i);
                }}
                onBlur={() => hover.release(i)}
                className="group relative block overflow-hidden bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring"
                style={{ height: `min(${card / ASPECT}px, 64svh)`, borderRadius: Math.min(56, card * 0.18) }}
              >
                <img
                  src={item.image.src}
                  alt={item.image.alt}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                  style={{ objectPosition: item.image.position ?? '50% 50%' }}
                />
                {/* The name, on a pill: on a settled hover and on focus, and always where there is no hover. */}
                <span
                  className={cn(
                    'pointer-events-none absolute inset-x-0 bottom-[7%] flex translate-y-1.5 justify-center px-3 opacity-0 transition-[opacity,transform] duration-300 ease-out',
                    'group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100',
                    grows ? hover.hovered === i && 'translate-y-0 opacity-100' : 'group-hover:translate-y-0 group-hover:opacity-100',
                  )}
                >
                  <span className="max-w-full truncate rounded-full bg-[rgb(96_96_96/0.55)] px-5 py-2 text-[13px] leading-5 font-semibold text-white backdrop-blur-md">
                    {item.name}
                    {grown === i && item.category ? <span className="ml-2.5 font-normal text-white/75">{item.category}</span> : null}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {more && (
        <div className="mt-5 flex gap-2">
          {(
            [
              [-1, previousLabel, ends.start, ChevronLeft],
              [1, nextLabel, ends.end, ChevronRight],
            ] as const
          ).map(([direction, name, off, Icon]) => (
            <button
              key={name}
              type="button"
              aria-label={name}
              disabled={off}
              onClick={() => step(direction)}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-foreground/25 outline-offset-4 transition-colors hover:border-foreground disabled:cursor-default disabled:opacity-30 disabled:hover:border-foreground/25"
            >
              <Icon aria-hidden="true" className="size-5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

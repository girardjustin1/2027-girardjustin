import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { useHoverIntent } from '@/lib/use-hover-intent';
import { cn } from '@/lib/utils';

export type CoverRowItem = {
  id: string;
  name: string;
  /** Shown beside the name on the wide card. */
  category?: string;
  href: string;
  image: { src: string; alt: string; position?: string };
  /** Kinds of work the project covers (for a filter above the row), e.g. `websites`, `branding`. */
  tags?: string[];
  /** A small tag that always shows in the card's top corner, e.g. "Personal project". */
  badge?: string;
};

export type CoverRowProps = {
  /** Names the list for screen readers, e.g. "Selected work". */
  label: string;
  items: CoverRowItem[];
  /** How many cards sit in one row on a wide screen. Three on a middling one, two on a phone. */
  perRow?: number;
  /**
   * A card to keep in place but not draw, while something else stands in for it (the Showcase, when
   * that card's project is open over the page and its pictures are flying out of or back onto it).
   */
  hiddenId?: string | null;
  /** Hold every card at rest and ignore the pointer, e.g. while the Showcase lies over the page. */
  still?: boolean;
  /**
   * A card (by its place, from 0) to show grown, as if hovered, the first time the row scrolls into
   * view: it shows that the cards answer the pointer. It stays so until a pointer comes onto the row.
   */
  grownOnArrival?: number;
  /**
   * The window width, in px, from which the cards answer the pointer by growing. In a narrower
   * window they are a fixed grid, every card showing its name. Default 993.
   */
  growFrom?: number;
  /**
   * Words for a small dark button beside the name on the grown card, e.g. "View Project". The whole
   * card is the link: the button only says so, and is not a second thing to reach.
   */
  action?: string;
  className?: string;
};

/** Width over height of a card at rest. */
const ASPECT = 0.72;
/** How wide the hovered card grows, in card widths, and the most another card gives up for it. */
const GROW = 2.2;
const GIVE = 0.4;
const EASE = 'cubic-bezier(0.5, 0, 0.15, 1)';

/**
 * Tall round cards in rows, each a link: seven cards sit as four and three, the short row centred
 * under the full one. The card under the
 * pointer (or reached with the keyboard) grows wide and shows more of its picture while the others
 * in its row narrow, so the row keeps its length; its name sits on a pill at the foot, with a small
 * button beside it when `action` is given ("View Project"). That is for
 * a window from `growFrom` wide (993px): in a narrower one the cards are a fixed grid, three across
 * or two, nothing grows, and every card shows its name.
 * The gaps between the cards belong to the nearest card: the pointer crossing one keeps that card
 * hovered and the cursor follower's arrow at one size, and a click there opens that card.
 * The same cards as the Showcase covers. Layout reference: a card row on klarna.com/us (Dec 3 2026).
 */
export function CoverRow({ label, items, perRow = 4, hiddenId, still = false, grownOnArrival, growFrom = 993, action, className }: CoverRowProps) {
  const ref = useRef<HTMLUListElement>(null);
  const [width, setWidth] = useState(0);
  const [reduced, setReduced] = useState(false);
  /** The window is wide enough for the cards to grow under the pointer. */
  const [roomy, setRoomy] = useState(true);
  const hover = useHoverIntent();
  const setHover = hover.set;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // The true width, a hair short: a rounded-up width would make a full row a fraction too long, and it would wrap.
    const fit = () => setWidth(Math.max(0, Math.floor(el.getBoundingClientRect().width * 10) / 10 - 0.2));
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

  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${growFrom}px)`);
    const read = () => setRoomy(query.matches);
    read();
    query.addEventListener('change', read);
    return () => query.removeEventListener('change', read);
  }, [growFrom]);

  // Other cards (a filter picked above the row): whichever card was grown is let go.
  const ids = items.map((item) => item.id).join(' ');
  const shownIds = useRef(ids);
  useEffect(() => {
    if (shownIds.current === ids) return;
    shownIds.current = ids;
    setHover(null);
  }, [ids, setHover]);

  // The first time the row is well in view, one card is shown grown (once, and not after a pointer has been on the row).
  const met = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || grownOnArrival == null || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        if (!met.current) setHover(grownOnArrival);
      },
      { threshold: 0.45 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [grownOnArrival, setHover]);

  const across = width >= 900 ? perRow : width >= 600 ? Math.min(perRow, 3) : 2;
  const gap = Math.round(Math.min(28, Math.max(10, width * 0.016)));
  const card = (width - gap * (across - 1)) / across;
  const grows = !reduced && roomy && width >= 600;
  const grown = grows && !still ? hover.hovered : null;
  // Held still, the row lets go of whichever card it had.
  useEffect(() => {
    if (still) setHover(null);
  }, [still, setHover]);

  /** The card nearest a point: the one under it or, from a gap, the one whose edge is closest. */
  const nearest = (x: number, y: number) => {
    let best: { card: HTMLAnchorElement; index: number } | null = null;
    let least = Infinity;
    ref.current?.querySelectorAll<HTMLAnchorElement>('a[data-cover-id]').forEach((el, index) => {
      const box = el.getBoundingClientRect();
      const away = Math.hypot(Math.max(box.left - x, 0, x - box.right), Math.max(box.top - y, 0, y - box.bottom));
      if (away < least) {
        least = away;
        best = { card: el, index };
      }
    });
    return best as { card: HTMLAnchorElement; index: number } | null;
  };

  return (
    // The list takes the pointer for its cards, so the gaps between them count as the nearest card.
    <ul
      ref={ref}
      aria-label={label}
      data-cursor={still ? undefined : 'arrow'}
      data-layout={roomy ? 'grow' : 'grid'}
      className={cn('m-0 flex list-none flex-wrap justify-center p-0', !still && 'cursor-pointer', className)}
      style={{ gap, visibility: width ? undefined : 'hidden' }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'touch') met.current = true;
        const at = still ? null : nearest(e.clientX, e.clientY);
        if (at) hover.over(at.index, e);
      }}
      onPointerLeave={(e) => !still && hover.out(e)}
      onClick={(e) => {
        // A click in a gap opens the nearest card. On a card, the link does its own work.
        if (still || (e.target as Element).closest('a')) return;
        nearest(e.clientX, e.clientY)?.card.click();
      }}
    >
      {items.map((item, i) => {
        // The cards that share this one's row, and what happens to its width when one of them grows.
        const first = Math.floor(i / across) * across;
        const n = Math.min(across, items.length - first);
        const rowGrows = grown != null && grown >= first && grown < first + n && n > 1;
        const wide = card * Math.min(GROW, 1 + (n - 1) * GIVE);
        const w = !rowGrows ? card : grown === i ? wide : (card * n - wide) / (n - 1);
        return (
          <li
            key={item.id}
            className="min-w-0 shrink-0"
            style={{ width: w, transition: reduced ? 'none' : `width 640ms ${EASE}` }}
          >
            <a
              href={item.href}
              data-cover-id={item.id}
              data-cursor="arrow"
              onFocus={(e) => {
                // Reached with the keyboard only: focus that comes from a click, or is handed back
                // from code, must not leave the card grown.
                if (e.currentTarget.matches(':focus-visible')) hover.set(i);
              }}
              onBlur={() => hover.release(i)}
              className="group relative block overflow-hidden bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ height: card / ASPECT, borderRadius: Math.min(56, card * 0.18), visibility: hiddenId === item.id ? 'hidden' : undefined }}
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
              {item.badge ? (
                // Always in view, so side projects aren't taken for client work (Justin, Dec 14 2026).
                <span data-cover-badge="" className="pointer-events-none absolute top-[6%] left-[6%] rounded-full bg-[rgb(96_96_96/0.55)] px-3 py-1 text-[11px] leading-4 font-semibold text-white backdrop-blur-md">
                  {item.badge}
                </span>
              ) : null}
              {/* The name, on a pill: on a settled hover and on focus, and always where there is no hover. */}
              <span
                className={cn(
                  'pointer-events-none absolute inset-x-0 bottom-[7%] flex translate-y-1.5 justify-center px-3 opacity-0 transition-[opacity,transform] duration-300 ease-out',
                  'group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100',
                  // In a narrow window the cards are a fixed grid and every name shows.
                  !roomy ? 'translate-y-0 opacity-100' : grows ? grown === i && 'translate-y-0 opacity-100' : 'group-hover:translate-y-0 group-hover:opacity-100',
                )}
              >
                <span
                  className={cn(
                    'max-w-full truncate rounded-full bg-[rgb(96_96_96/0.55)] leading-5 font-semibold text-white backdrop-blur-md',
                    width >= 600 ? 'text-[13px]' : 'text-[12px]',
                    // With the button, the pill is a row and the button sits close inside its right end.
                    action && grown === i ? 'inline-flex items-center py-1.5 pr-1.5 pl-5' : width >= 600 ? 'px-5 py-2' : 'px-3.5 py-2',
                  )}
                >
                  {item.name}
                  {grown === i && item.category ? <span className="ml-2.5 font-normal text-white/75">{item.category}</span> : null}
                  {grown === i && action ? (
                    <span data-cover-action="" aria-hidden="true" className="ml-3.5 shrink-0 rounded-full bg-black px-4 py-2 font-medium text-white">
                      {action}
                    </span>
                  ) : null}
                </span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

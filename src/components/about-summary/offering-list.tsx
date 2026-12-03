import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

export type OfferingItem = {
  title: string;
  text: string;
  /** Where to see this kind of work, e.g. a case study. */
  link?: { label: string; href: string };
};

export type OfferingListProps = {
  title: string;
  /** Id for the heading, so a section around this can point at it. */
  titleId?: string;
  items: OfferingItem[];
  className?: string;
};

/** How far from an item (px) the middle of the window can be before the item stops being picked out at all. */
const REACH = 170;
/** How much larger the heading at the middle is drawn. */
const GROW = 0.62;

/**
 * A centred list of headings in a heavy condensed face. The heading at the middle of the window is
 * picked out: it grows and turns dark, the ones beside it a little, the rest stay small and grey.
 * It is also the open one, with its sentence and a pill link under it. So scrolling the page walks
 * down the list, one item in focus at a time. A heading is a button too: clicking or tabbing to it
 * brings it to the middle. It behaves as an accordion: a closed item's text and link are out of
 * reach until it opens. With reduced motion nothing grows; the open item is simply dark.
 * Layout reference: "Explore our offering" on klarna.com/us (seen Dec 3 2026). Nothing of theirs is used.
 */
export function OfferingList({ title, titleId, items, className }: OfferingListProps) {
  const ref = useRef<HTMLOListElement>(null);
  const [open, setOpen] = useState(0);

  /** Reads where every item is against the middle of the window, and sets how far each is picked out. */
  const read = useRef(() => {});
  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    read.current = () => {
      frame = 0;
      const rows = [...list.children] as HTMLElement[];
      if (rows.length === 0) return;
      const boxes = rows.map((row) => row.getBoundingClientRect());
      // The line the items are judged against is the middle of the window, held inside the list:
      // before the list arrives the first item is picked out, after it leaves the last.
      const line = Math.min(boxes[boxes.length - 1].bottom, Math.max(boxes[0].top, window.innerHeight / 2));
      // An item is its heading and, when open, the sentence under it. While the line is anywhere in
      // that, the item is fully picked out; the next one grows as the line nears its edge.
      const gaps = boxes.map((box) => (line < box.top ? box.top - line : line > box.bottom ? line - box.bottom : 0));
      rows.forEach((row, i) => {
        const near = Math.max(0, 1 - gaps[i] / REACH);
        row.style.setProperty('--e', calm ? '0' : (near * near * (3 - 2 * near)).toFixed(3));
      });
      setOpen((now) => {
        let best = now;
        // A little stickiness, so the open item does not flicker between two neighbours.
        gaps.forEach((gap, i) => {
          if (gap + 24 < gaps[best]) best = i;
        });
        return best;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read.current);
    };
    read.current();
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
    };
  }, [items.length]);

  // An item opening or closing moves the others for half a second: keep reading while it does.
  useEffect(() => {
    let frame = 0;
    const until = performance.now() + 650;
    const tick = () => {
      read.current();
      frame = performance.now() < until ? requestAnimationFrame(tick) : 0;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [open]);

  /** Brings a heading to the middle of the window, which is what opens it. */
  const bring = (el: HTMLElement, index: number) => {
    setOpen(index);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <div className={cn('text-center', className)}>
      <h2 id={titleId} className="m-0 font-title text-[clamp(40px,6vw,92px)] leading-[0.95] font-extrabold tracking-[-0.02em] text-balance [font-stretch:75%]">
        {title}
      </h2>
      <ol ref={ref} className="m-0 mt-[clamp(40px,6vw,88px)] list-none p-0">
        {items.map((item, i) => {
          const on = i === open;
          return (
            <li key={item.title}>
              <h3 className="m-0">
                <button
                  type="button"
                  data-offering-heading=""
                  aria-expanded={on}
                  onClick={(e) => bring(e.currentTarget, i)}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(':focus-visible')) bring(e.currentTarget, i);
                  }}
                  className={cn(
                    'cursor-pointer rounded-sm px-3 py-[0.34em] font-title text-[clamp(30px,4vw,60px)] leading-[1.02] font-extrabold tracking-[-0.015em] outline-offset-4 [font-stretch:75%]',
                    // `--e` runs from 0 (far from the middle) to 1 (at it): size and ink follow it.
                    'origin-center scale-[calc(1+var(--e,0)*var(--grow))] text-foreground opacity-[calc(0.34+var(--e,0)*0.66)] transition-[scale,opacity] duration-150 ease-linear motion-reduce:transition-none',
                    on && 'motion-reduce:opacity-100',
                  )}
                  style={{ '--grow': GROW } as React.CSSProperties}
                >
                  {item.title}
                </button>
              </h3>
              <div
                className={cn(
                  'grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none',
                  on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                )}
              >
                {/* `inert` keeps a closed item's link out of the tab order. */}
                <div className="min-h-0 overflow-hidden" inert={!on}>
                  <p className="mx-auto mt-[clamp(10px,1.2vw,18px)] max-w-[52ch] text-[clamp(17px,1.5vw,22px)] leading-[1.3] text-muted-foreground">{item.text}</p>
                  {item.link ? (
                    <a
                      href={item.link.href}
                      className="mt-5 mb-[clamp(20px,2.5vw,36px)] inline-flex h-[clamp(44px,3.6vw,56px)] items-center rounded-full border border-foreground bg-foreground px-[clamp(20px,2vw,32px)] text-[clamp(15px,1.25vw,18px)] font-medium text-background outline-offset-4 transition-colors hover:bg-foreground/85"
                    >
                      {item.link.label}
                    </a>
                  ) : (
                    <span className="block h-[clamp(20px,2.5vw,36px)]" />
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

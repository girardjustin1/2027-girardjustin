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

/**
 * A centred list of large headings. One is open at a time: dark, with its sentence and a pill link
 * under it; the rest are grey. The open one follows the page as it scrolls (whichever heading is
 * nearest the middle of the window) and can also be chosen by clicking or tabbing to a heading.
 * It behaves as an accordion: each heading is a button that says whether its item is open, and a
 * closed item's text and link are out of reach until it opens.
 * Layout reference: a list section on klarna.com/us (seen Dec 3 2026). Nothing of theirs is used.
 */
export function OfferingList({ title, titleId, items, className }: OfferingListProps) {
  const ref = useRef<HTMLOListElement>(null);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const box = list.getBoundingClientRect();
      // Only while the list is on screen, so it rests on its first item until the visitor reaches it.
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const middle = window.innerHeight / 2;
      const headings = [...list.querySelectorAll<HTMLElement>('[data-offering-heading]')];
      const distance = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        return Math.abs((r.top + r.bottom) / 2 - middle);
      };
      setOpen((now) => {
        let best = now;
        headings.forEach((el, i) => {
          // A little stickiness, so the open item does not flicker between two neighbours.
          if (distance(el) + 28 < distance(headings[best])) best = i;
        });
        return best;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className={cn('text-center', className)}>
      <h2 id={titleId} className="font-heading text-[clamp(36px,5vw,72px)] leading-none font-medium tracking-[-0.02em] text-balance">
        {title}
      </h2>
      <ol ref={ref} className="m-0 mt-[clamp(40px,6vw,88px)] list-none p-0">
        {items.map((item, i) => {
          const on = i === open;
          const near = Math.abs(i - open) === 1;
          return (
            <li key={item.title}>
              <h3 className="m-0">
                <button
                  type="button"
                  data-offering-heading=""
                  aria-expanded={on}
                  onClick={() => setOpen(i)}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(':focus-visible')) setOpen(i);
                  }}
                  className={cn(
                    'cursor-pointer rounded-sm px-2 py-[0.18em] font-heading text-[clamp(34px,5.4vw,84px)] leading-[1.05] font-medium tracking-[-0.02em] outline-offset-4 transition-colors duration-500 motion-reduce:transition-none',
                    on ? 'text-foreground' : near ? 'text-foreground/55 hover:text-foreground/75' : 'text-foreground/30 hover:text-foreground/60',
                  )}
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
                  <p className="mx-auto mt-1 max-w-[52ch] text-[clamp(17px,1.6vw,23px)] leading-[1.3] text-muted-foreground">{item.text}</p>
                  {item.link && (
                    <a
                      href={item.link.href}
                      className="mt-5 mb-[clamp(20px,2.5vw,36px)] inline-flex h-[clamp(44px,3.6vw,56px)] items-center rounded-full border border-foreground bg-foreground px-[clamp(20px,2vw,32px)] text-[clamp(15px,1.25vw,18px)] font-medium text-background outline-offset-4 transition-colors hover:bg-foreground/85"
                    >
                      {item.link.label}
                    </a>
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

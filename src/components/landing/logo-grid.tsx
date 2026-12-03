import { useEffect, useRef, type CSSProperties } from 'react';

import { LogoMark } from '@/components/logos/logo-mark';
import type { LogoEntry } from '@/content/logos';
import { cn } from '@/lib/utils';

import { CONTAINER, H2, SECTION } from './tokens';

export type LogoGridProps = { title: string; titleId?: string; logos: LogoEntry[]; className?: string };

/** How small a card is when it comes in from below, and where on the way up the window it reaches full size. */
const SMALL = 0.5;
/** A card starts to grow when its top is this far down (in window heights), over this much travel. */
const START = 1.3;
const TRAVEL = 0.72;
/** Cards further right start later: by this many window heights across the full width. */
const LAG = 0.5;

/**
 * Column spans, out of twelve, for each logo on a wide screen: rows of two and three cards in turn,
 * the rows of two split unevenly one way then the other (5 + 7, then 7 + 5). A short last row is
 * shared out evenly.
 */
function spans(count: number): number[] {
  const out: number[] = [];
  for (let row = 0; out.length < count; row++) {
    const left = count - out.length;
    const want = row % 2 === 0 ? 2 : 3;
    if (left < want) out.push(...Array<number>(left).fill(12 / left));
    else if (want === 3) out.push(4, 4, 4);
    else out.push(...(row % 4 === 0 ? [5, 7] : [7, 5]));
  }
  return out;
}

/**
 * Logos in outlined round cards, laid as rows of two and three. The cards come up from below at
 * half size, standing apart, and grow as the page scrolls until they close into the grid; the ones
 * further right catch up a little later. The growth follows the scroll both ways. With reduced
 * motion the grid is simply there. Two across on a phone and on a middling screen.
 * Layout and motion reference: the client logos on outcrowd.io (seen Dec 3 2026). Their code is not used.
 */
export function LogoGrid({ title, titleId, logos, className }: LogoGridProps) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const view = window.innerHeight;
      const row = el.getBoundingClientRect();
      for (const item of el.children) {
        const card = item.firstElementChild as HTMLElement | null;
        if (!card) continue;
        // The list item keeps the card's place in the grid; only the card inside it changes size.
        const box = item.getBoundingClientRect();
        const across = row.width > 0 ? (box.left - row.left) / row.width : 0;
        const come = Math.min(1, Math.max(0, (view * (START - across * LAG) - box.top) / (view * TRAVEL)));
        const eased = 1 - (1 - come) ** 3;
        card.style.scale = (SMALL + (1 - SMALL) * eased).toFixed(4);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      for (const item of el.children) (item.firstElementChild as HTMLElement | null)?.style.removeProperty('scale');
    };
  }, [logos.length]);

  const wide = spans(logos.length);
  return (
    <section aria-labelledby={titleId} className={cn(CONTAINER, SECTION, className)}>
      {/* The same size as the page's other section titles (Selected work, Questions and Answers). */}
      <h2 id={titleId} className={cn(H2, 'm-0 text-center')}>
        {title}
      </h2>
      <ul ref={list} className="m-0 mt-[clamp(32px,5vw,72px)] grid list-none grid-cols-2 gap-[clamp(10px,1.3vw,18px)] p-0 lg:grid-cols-12">
        {logos.map((logo, i) => (
          <li key={logo.id} className="lg:[grid-column:span_var(--span)]" style={{ '--span': wide[i] } as CSSProperties}>
            <div
              className={cn(
                'flex h-[clamp(112px,15vw,232px)] items-center justify-center rounded-[clamp(16px,1.7vw,24px)] border border-foreground/15 px-[8%] text-foreground/80',
                // The size follows the scroll; a short ease takes the steps out of a mouse wheel.
                'transition-[scale,color,border-color] duration-200 ease-out hover:border-foreground/40 hover:text-foreground motion-reduce:transition-none',
              )}
            >
              <LogoMark id={logo.id} name={logo.name} className="h-[clamp(24px,2.8vw,44px)] w-full max-w-[200px]" style={logo.scale ? { transform: `scale(${logo.scale})` } : undefined} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { useEffect, useRef } from 'react';

import { LogoMark } from '@/components/logos/logo-mark';
import { cn } from '@/lib/utils';

import { BODY, CONTAINER, H2, LABEL, SECTION } from './tokens';

export type Quote = {
  quote: string;
  /** Who said it, and where they work. Shown only when given. */
  name?: string;
  role?: string;
  /** A logo from the site's registry, shown in place of the name. */
  logoId?: string;
};

export type QuotePileProps = {
  title: string;
  titleId?: string;
  quotes: Quote[];
  /** True while the cards hold stand-in text: the section says so, and the cards are marked. */
  placeholder?: boolean;
  className?: string;
};

/** How far each card is turned while in the pile, in degrees. Repeats for longer lists. */
const TILT = [-9, 6, 11, -13, 8, -5, 12];

/**
 * Client quotes on cards. The cards arrive as a loose, tilted pile and, as the page scrolls, slide
 * apart and straighten into rows of three (a short last row is centred). With reduced motion they
 * are simply in their rows.
 * Layout reference: "Trusted by our clients" on cuberto.com (seen Dec 3 2026). Nothing of theirs is used.
 */
export function QuotePile({ title, titleId, quotes, placeholder = false, className }: QuotePileProps) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const place = () => {
      frame = 0;
      const cards = [...el.children] as HTMLElement[];
      const box = el.getBoundingClientRect();
      const view = window.innerHeight;
      // 0 while the cards are entering at the foot of the window, 1 once their top is a third of the way down it.
      const travelled = (view * 0.95 - box.top) / (view * 0.6);
      const p = still ? 1 : Math.min(1, Math.max(0, travelled));
      const loose = 1 - p * p * (3 - 2 * p);
      const cx = box.width / 2;
      const cy = box.height / 2;
      cards.forEach((card, i) => {
        const dx = (cx - (card.offsetLeft + card.offsetWidth / 2)) * 0.78 * loose;
        const dy = (cy - (card.offsetTop + card.offsetHeight / 2)) * 0.6 * loose;
        card.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${(TILT[i % TILT.length] * loose).toFixed(2)}deg)`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };
    place();
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
    };
  }, [quotes.length]);

  return (
    <section aria-labelledby={titleId} className={cn(CONTAINER, SECTION, 'overflow-x-clip', className)}>
      <h2 id={titleId} className={cn(H2, 'text-center')}>
        {title}
      </h2>
      {placeholder && <p className={cn(LABEL, 'mt-5 text-center')}>Placeholders: real client quotes to come</p>}
      <ul ref={list} className="relative m-0 mt-[clamp(40px,6vw,96px)] flex list-none flex-wrap items-start justify-center gap-[clamp(10px,1.4vw,24px)] p-0">
        {quotes.map((item, i) => (
          <li
            key={i}
            className={cn(
              'w-full rounded-[4px] p-[clamp(24px,3.4vw,56px)] will-change-transform sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]',
              i % 2 === 1 ? 'bg-[color-mix(in_oklab,var(--color-brand)_13%,var(--background))]' : 'bg-muted',
            )}
          >
            <figure className="m-0">
              <span aria-hidden="true" className="block font-heading text-[clamp(48px,5vw,80px)] leading-[0.6] text-foreground/20">
                ”
              </span>
              <blockquote className={cn(BODY, 'm-0 mt-4', placeholder && 'text-muted-foreground')}>{item.quote}</blockquote>
              {(item.name || item.logoId) && (
                <figcaption className="mt-6 border-t border-foreground/15 pt-5">
                  {item.logoId ? (
                    <LogoMark id={item.logoId} name={item.name ?? item.logoId} className="h-7 w-28" />
                  ) : (
                    <>
                      <span className="block font-medium">{item.name}</span>
                      {item.role && <span className="block text-sm text-muted-foreground">{item.role}</span>}
                    </>
                  )}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

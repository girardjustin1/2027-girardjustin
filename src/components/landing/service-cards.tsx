import { useEffect, useRef, type ReactNode } from 'react';

import { cn } from '@/lib/utils';

import { PluckLine } from './pluck-line';
import { BODY_LARGE, CONTAINER } from './tokens';

export type ServiceCard = {
  title: string;
  text: string;
  /** A case study that shows it. */
  link?: { label: string; href: string };
};

export type ServiceCardsProps = {
  title: string;
  titleId?: string;
  /** A sentence or two under the title. */
  intro?: string;
  /** Two or three words on a pill under the intro. */
  label?: string;
  /** A sentence or two in large type under the line. */
  statement?: string;
  items: ServiceCard[];
  /** The picture for a card: an illustration that fills the lower part of it. Decorative. */
  renderArt?: (index: number) => ReactNode;
  /** Anything to close the sheet with, under the cards (the landing page puts the tools Justin uses here). */
  children?: ReactNode;
  className?: string;
};

/** The colour of a card, also given to line figures as the surface they sit on. */
const CARD = '#121214';

/**
 * Draws a card's picture in: every line of it is traced from one end to the other, one line after
 * the next. Works on any picture made of drawn lines (an SVG with strokes); other pictures simply
 * arrive with their card. When it is done the picture is as it was given.
 */
function drawIn(card: Element) {
  const art = card.querySelector('[data-art]');
  if (!art || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const shapes = art.querySelectorAll<SVGGeometryElement>(':is(path, line, polyline, polygon, circle, ellipse, rect)');
  shapes.forEach((shape, i) => {
    let length = 0;
    try {
      length = shape.getTotalLength();
    } catch {
      // Not drawn (hidden, or without a shape yet): leave it.
    }
    if (!length || typeof shape.animate !== 'function') return;
    const timing = { id: 'draw-in', duration: 1100, delay: 200 + Math.min(i * 22, 1100), easing: 'cubic-bezier(0.3, 0, 0.2, 1)', fill: 'backwards' } as const;
    // A line that is dashed by design cannot be traced without losing its dashes: it fades in at its turn instead.
    if (shape.hasAttribute('stroke-dasharray') || getComputedStyle(shape).stroke === 'none') {
      shape.animate([{ opacity: 0 }, { opacity: getComputedStyle(shape).opacity }], timing);
      return;
    }
    shape.animate(
      [
        { strokeDasharray: `${length} ${length}`, strokeDashoffset: length },
        { strokeDasharray: `${length} ${length}`, strokeDashoffset: 0 },
      ],
      timing,
    );
  });
}

/**
 * "What I do" as a dark sheet on the page: a very large centred title, a sentence under it, a pill,
 * a vertical line that rings like a guitar string when the pointer plucks it, and a statement in
 * large type; then cards two across, each with a centred heading, a sentence or two and a picture
 * in its lower part. The right-hand cards hang a little lower than the left-hand ones. Each card
 * fades up once as it comes into view and its picture draws itself in, line by line, that one time
 * only (a pointer on the card does not draw it again). A picture may go on moving afterwards; it is
 * paused while the sheet is off screen (`data-art-paused` on the section). Nothing changes
 * size or place as the page scrolls, so the page moves exactly with the scroll.
 * One across where there is no room for two (it follows its own width, not the window's). Layout reference: the Services section of outcrowd.io (seen Dec 3 2026).
 * Their code, text and pictures are not used.
 */
export function ServiceCards({ title, titleId, intro, label, statement, items, renderArt, children, className }: ServiceCardsProps) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const cards = [...el.children] as HTMLElement[];
    if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cards.forEach((card) => (card.dataset.in = ''));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.in = '';
          drawIn(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [items.length]);

  // Pictures that keep moving (a float, say) rest while the sheet is out of sight: they pause on
  // `data-art-paused`, set here on the section whenever none of it is on screen.
  const sheet = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = sheet.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) el.toggleAttribute('data-art-paused', !entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sheet}
      aria-labelledby={titleId}
      className={cn('dark mx-[clamp(6px,0.8vw,14px)] rounded-[clamp(32px,5vw,72px)] bg-background py-[clamp(72px,10vw,176px)] text-foreground', className)}
    >
      <div className={cn(CONTAINER, '@container')}>
        <h2 id={titleId} className="m-0 text-center font-heading text-[clamp(56px,11vw,184px)] leading-[0.95] font-medium tracking-[-0.04em]">
          {title}
        </h2>
        {intro && <p className={cn(BODY_LARGE, 'mx-auto mt-[clamp(20px,2.6vw,40px)] max-w-[40ch] text-center text-balance text-foreground/60')}>{intro}</p>}
        {label && (
          <p className="m-0 mt-[clamp(20px,2.4vw,36px)] text-center">
            <span className="inline-flex h-[clamp(40px,3.4vw,52px)] items-center rounded-full bg-white/[0.08] px-[clamp(18px,1.8vw,28px)] text-[clamp(14px,1.2vw,18px)] font-medium ring-1 ring-white/[0.08] ring-inset">{label}</span>
          </p>
        )}
        <PluckLine className="mt-[clamp(28px,4vw,64px)] h-[clamp(200px,26vw,420px)]" />
        {statement && (
          <p className="mx-auto mt-[clamp(28px,4vw,64px)] mb-0 max-w-[26ch] text-center font-heading text-[clamp(24px,3.1vw,48px)] leading-[1.22] tracking-[-0.02em] text-balance text-foreground/75">{statement}</p>
        )}

        <ul ref={list} className="m-0 mt-[clamp(48px,7vw,120px)] grid list-none gap-[clamp(14px,1.8vw,28px)] p-0 @3xl:grid-cols-2 @3xl:pb-[clamp(40px,5vw,88px)]">
          {items.map((item, i) => (
            <li
              key={item.title}
              className={cn(
                'flex flex-col overflow-hidden rounded-[clamp(24px,3vw,44px)] text-center ring-1 ring-white/[0.06] ring-inset',
                // Fades up once, when it comes into view. Only opacity and place: nothing reflows.
                'translate-y-8 opacity-0 transition-[opacity,translate] duration-700 ease-out data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none',
                // The right-hand column hangs lower.
                i % 2 === 1 && '@3xl:relative @3xl:top-[clamp(40px,5vw,88px)]',
              )}
              style={{ backgroundColor: CARD, ['--hairline-surface' as string]: CARD }}
            >
              <div className="px-[clamp(24px,4vw,72px)] pt-[clamp(40px,5.5vw,96px)]">
                <h3 className="m-0 font-heading text-[clamp(30px,3.8vw,60px)] leading-[1.02] font-medium tracking-[-0.03em]">{item.title}</h3>
                <p className="mx-auto mt-[clamp(14px,1.6vw,24px)] mb-0 max-w-[36ch] text-[clamp(16px,1.45vw,21px)] leading-[1.5] text-foreground/60">{item.text}</p>
                {item.link && (
                  <a
                    href={item.link.href}
                    className="mt-[clamp(16px,1.8vw,28px)] inline-flex rounded-sm text-[clamp(14px,1.1vw,16px)] font-medium text-foreground/85 underline decoration-foreground/30 underline-offset-[6px] outline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
                  >
                    {item.link.label}
                  </a>
                )}
              </div>
              {/* The picture. Its room is kept whether or not there is one, so the cards line up. */}
              <div aria-hidden="true" data-art="" className="mt-auto flex h-[clamp(220px,25vw,400px)] items-center justify-center px-[8%] pt-[clamp(20px,2.5vw,40px)] pb-[clamp(24px,3vw,48px)]">
                {renderArt?.(i)}
              </div>
            </li>
          ))}
        </ul>
        {children}
      </div>
    </section>
  );
}

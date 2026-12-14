import { useEffect, useRef, useState, type ReactNode } from 'react';

import { cn } from '@/lib/utils';

import { onScrollFrames } from '@/lib/scroll-frames';

import { CascadeText } from './cascade-text';
import { PluckLine } from './pluck-line';
import { BODY_LARGE, CONTAINER } from './tokens';

export type ServiceCard = {
  title: string;
  /** The title as set lines (they read together as `title`): broken in the phone carousel, or everywhere with `titleBreak: 'always'`. */
  titleLines?: string[];
  titleBreak?: 'phone' | 'always';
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
  /**
   * The picture for a card: an illustration that fills the lower part of it. Decorative. `where` says
   * whether it goes in the card or in the phone carousel's larger picture above the row.
   */
  renderArt?: (index: number, where: 'card' | 'carousel') => ReactNode;
  /**
   * Where the picture sits: under the text (the default), or above the heading, larger, so it leads
   * the card (Justin, Dec 13 2026, after the card carousel on hashouttech.com; layout only, none of their art).
   */
  artAt?: 'bottom' | 'top';
  /**
   * Where there is room for one card only (phones): the cards become a row to swipe through, with
   * one large picture above it that changes to the card in the middle (Justin, Dec 13 2026, after
   * the "How we build" carousel on hashouttech.com; layout and behaviour only, none of their art).
   * Two across, nothing changes.
   */
  carouselOnPhone?: boolean;
  /** Anything to close the sheet with, under the cards (the landing page puts the tools Justin uses here). */
  children?: ReactNode;
  className?: string;
};

/** The colour of a card, also given to line figures as the surface they sit on. */
const CARD = '#121214';

/** Where, up the window, a picture starts to be drawn (its top at this share of the window's height), and over how much travel. */
const DRAW_FROM = 0.95;
const DRAW_OVER = 0.5;

/**
 * Draws a card's picture as far as `done` (0: nothing of it, 1: all of it). Every line is traced
 * from one end to the other, one line after the next, so going back from 1 to 0 takes the drawing
 * apart again in reverse. Works on any picture made of drawn lines (an SVG with strokes). A line
 * that is dashed by design, or a shape with no outline, cannot be traced: it fades instead. At 1
 * the picture is left exactly as it was given.
 */
function drawTo(art: Element, done: number) {
  const shapes = art.querySelectorAll<SVGGeometryElement>(':is(path, line, polyline, polygon, circle, ellipse, rect)');
  const count = shapes.length;
  shapes.forEach((shape, i) => {
    // Each line has its own stretch of the way: they start one after another and overlap.
    const part = Math.min(1, Math.max(0, (done - (i / count) * 0.6) / 0.4));
    if (shape.dataset.draw == null) shape.dataset.draw = shape.hasAttribute('stroke-dasharray') || getComputedStyle(shape).stroke === 'none' ? 'fade' : 'trace';
    if (shape.dataset.draw === 'fade') {
      shape.style.opacity = part >= 1 ? '' : String(part * (Number(shape.getAttribute('opacity')) || 1));
      return;
    }
    if (part >= 1) {
      shape.removeAttribute('pathLength');
      shape.style.strokeDasharray = shape.style.strokeDashoffset = shape.style.visibility = '';
      return;
    }
    // Counted as one unit long, so one rule traces every line whatever its size.
    shape.setAttribute('pathLength', '1');
    shape.style.strokeDasharray = '1';
    shape.style.strokeDashoffset = String(1 - part);
    // Not begun: hidden outright, so a round line end does not show as a dot.
    shape.style.visibility = part <= 0 ? 'hidden' : '';
  });
}

/**
 * "What I do" as a dark sheet on the page: a very large centred title, a sentence under it, a pill,
 * a vertical line that rings like a guitar string when the pointer plucks it, and a statement in
 * large type; then cards two across, each with a centred heading, a sentence or two and a picture
 * in its lower part. The right-hand cards hang a little lower than the left-hand ones. Each card
 * fades up once as it comes into view. Its picture is drawn by the scroll, line by line, as the card
 * comes up the window, and taken apart again in reverse when the page scrolls back (a pointer on the
 * card draws nothing). A picture may also keep moving by itself; it is paused while the sheet is off
 * screen (`data-art-paused` on the section). Nothing changes
 * size or place as the page scrolls, so the page moves exactly with the scroll.
 * One across where there is no room for two (it follows its own width, not the window's). Layout reference: the Services section of outcrowd.io (seen Dec 3 2026).
 * Their code, text and pictures are not used.
 */
export function ServiceCards({ title, titleId, intro, label, statement, items, renderArt, artAt = 'bottom', carouselOnPhone = false, children, className }: ServiceCardsProps) {
  const top = artAt === 'top';
  const carousel = carouselOnPhone;
  // In the phone carousel: the card in the middle of the row, whose picture shows above it.
  const [active, setActive] = useState(0);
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
          // Counted by height, not area: on a phone the next card peeks in from the side, only a
          // sliver of its width in view but all of its height, and it has to be shown, not blank.
          if (!entry.isIntersecting || entry.intersectionRect.height < entry.boundingClientRect.height * 0.12) continue;
          (entry.target as HTMLElement).dataset.in = '';
          observer.unobserve(entry.target);
        }
      },
      { threshold: [0, 0.05, 0.12] },
    );
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [items.length]);

  // The pictures are drawn by the scroll: each as far as its card has come up the window, so
  // scrolling down draws them and scrolling back up takes them apart again.
  useEffect(() => {
    const el = list.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const last = new WeakMap<Element, number>();
    return onScrollFrames(() => {
      const view = window.innerHeight;
      for (const art of el.querySelectorAll('[data-art]')) {
        const done = Math.min(1, Math.max(0, (view * DRAW_FROM - art.getBoundingClientRect().top) / (view * DRAW_OVER)));
        // The picture itself can arrive later than its card: draw whenever it or the place changes.
        const key = done + art.childElementCount / 1000;
        if (last.get(art) === key) continue;
        last.set(art, key);
        drawTo(art, done);
      }
    });
  }, [items.length]);

  // The phone carousel: whichever card is nearest the middle of the row is the one shown above it.
  useEffect(() => {
    const el = list.current;
    if (!carousel || !el) return;
    let frame = 0;
    const pick = () => {
      frame = 0;
      if (el.scrollWidth <= el.clientWidth + 1) return;
      const middle = el.getBoundingClientRect().left + el.clientWidth / 2;
      let best = 0;
      let gap = Infinity;
      [...el.children].forEach((card, i) => {
        const box = card.getBoundingClientRect();
        const d = Math.abs(box.left + box.width / 2 - middle);
        if (d < gap) [gap, best] = [d, i];
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(pick);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [carousel, items.length]);

  /** Brings a card to the middle of the phone carousel. */
  const goTo = (i: number) => {
    const el = list.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Measured against the row itself, wherever the row sits on the page.
    const left = el.scrollLeft + card.getBoundingClientRect().left - el.getBoundingClientRect().left - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left, behavior: smooth ? 'smooth' : 'auto' });
  };

  // With a mouse or trackpad click the row can be dragged like a finger swipe (touch already swipes natively):
  // the row follows the pointer, then a flick of more than a few pixels moves one card that way, and a small
  // drag settles back. A drag doesn't count as a click, so it never also jumps to the card under the pointer.
  const activeNow = useRef(0);
  useEffect(() => {
    activeNow.current = active;
  }, [active]);
  const dragged = useRef(false);
  useEffect(() => {
    const el = list.current;
    if (!el || !carousel) return;
    let start: { x: number; left: number; id: number } | null = null;
    const down = (e: PointerEvent) => {
      // Mouse only, and only while it's a row (two across, nothing moves).
      if (e.pointerType !== 'mouse' || e.button !== 0 || el.scrollWidth <= el.clientWidth + 1) return;
      start = { x: e.clientX, left: el.scrollLeft, id: e.pointerId };
      dragged.current = false;
    };
    const move = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return;
      const dx = e.clientX - start.x;
      if (!dragged.current && Math.abs(dx) < 4) return;
      if (!dragged.current) {
        dragged.current = true;
        // Keeps the drag going when the pointer leaves the row (not every pointer can be captured).
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          /* nothing to capture */
        }
        el.style.scrollSnapType = 'none';
        el.style.cursor = 'grabbing';
      }
      el.scrollLeft = start.left - dx;
    };
    const up = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return;
      const dx = e.clientX - start.x;
      start = null;
      if (!dragged.current) return;
      el.style.scrollSnapType = '';
      el.style.cursor = '';
      const step = Math.abs(dx) > 40 ? (dx < 0 ? 1 : -1) : 0;
      goTo(Math.min(items.length - 1, Math.max(0, activeNow.current + step)));
    };
    // A drag ends without the click that would follow it.
    const click = (e: MouseEvent) => {
      if (dragged.current) {
        e.stopPropagation();
        e.preventDefault();
        dragged.current = false;
      }
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('click', click, true);
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('click', click, true);
    };
    // goTo reads the row afresh each time; it doesn't need to be a dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carousel, items.length]);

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
          <p className="mx-auto mt-[clamp(28px,4vw,64px)] mb-0 max-w-[26ch] text-center font-heading text-[clamp(24px,3.1vw,48px)] leading-[1.22] tracking-[-0.02em] text-balance text-foreground/75">
            {/* Fades in word by word as it comes into view. */}
            <CascadeText text={statement} />
          </p>
        )}

        {carousel && renderArt && (
          // The phone carousel's picture: every card's, stacked, the middle card's showing. Each layer is
          // drawn by the scroll like any card picture. Hidden where the cards sit two across.
          <div aria-hidden="true" className="relative mt-[clamp(40px,7vw,120px)] h-[clamp(240px,64vw,380px)] @3xl:hidden">
            {items.map((item, i) => (
              <div
                key={item.title}
                data-art=""
                data-active={i === active ? '' : undefined}
                className="absolute inset-0 flex scale-95 items-center justify-center opacity-0 transition-[opacity,scale] duration-500 ease-out data-[active]:scale-100 data-[active]:opacity-100 motion-reduce:transition-none"
              >
                {renderArt(i, 'carousel')}
              </div>
            ))}
          </div>
        )}
        <ul
          ref={list}
          className={cn(
            'm-0 list-none gap-[clamp(14px,1.8vw,28px)] p-0 @3xl:grid @3xl:grid-cols-2 @3xl:pb-[clamp(40px,5vw,88px)]',
            carousel
              ? // A row to swipe, edge to edge, each card stopping in the middle with the next ones peeking in.
                '-mx-[clamp(20px,5vw,80px)] mt-[clamp(16px,3vw,32px)] flex cursor-grab snap-x snap-mandatory overflow-x-auto px-[15%] select-none [scrollbar-width:none] @3xl:cursor-auto @3xl:select-auto @3xl:mx-0 @3xl:mt-[clamp(48px,7vw,120px)] @3xl:overflow-visible @3xl:px-0 [&::-webkit-scrollbar]:hidden'
              : 'mt-[clamp(48px,7vw,120px)] grid',
          )}
        >
          {items.map((item, i) => (
            <li
              key={item.title}
              // In the phone carousel, a tap on a card peeking in at the side brings it to the middle.
              onClick={carousel && i !== active ? (e) => !(e.target as Element).closest('a') && goTo(i) : undefined}
              className={cn(
                // In the phone carousel the content sits in the middle of the card, however tall the row makes it.
                // Every card is a stop a swipe can't fly past, however fast the flick: one swipe, one card (Justin, Dec 14 2026).
                carousel && 'w-full shrink-0 snap-center snap-always justify-center @3xl:w-auto @3xl:justify-start',
                'flex flex-col overflow-hidden rounded-[clamp(24px,3vw,44px)] text-center ring-1 ring-white/[0.06] ring-inset',
                // Fades up once, when it comes into view. Only opacity and place: nothing reflows.
                'translate-y-8 opacity-0 transition-[opacity,translate] duration-700 ease-out data-[in]:translate-y-0 data-[in]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none',
                // The right-hand column hangs lower.
                i % 2 === 1 && '@3xl:relative @3xl:top-[clamp(40px,5vw,88px)]',
              )}
              style={{ backgroundColor: CARD, ['--hairline-surface' as string]: CARD }}
            >
              {top && (
                // The picture first, larger: it leads the card.
                <div aria-hidden="true" data-art="" className={cn('flex h-[clamp(240px,30vw,440px)] items-center justify-center px-[5%] pt-[clamp(28px,3.5vw,56px)]', carousel && 'hidden @3xl:flex')}>
                  {renderArt?.(i, 'card')}
                </div>
              )}
              <div className={cn('px-[clamp(24px,4vw,72px)]', top ? cn('pb-[clamp(40px,5.5vw,96px)]', carousel ? 'pt-[clamp(36px,8vw,48px)] @3xl:pt-[clamp(8px,1vw,16px)]' : 'pt-[clamp(8px,1vw,16px)]') : cn('pt-[clamp(40px,5.5vw,96px)]', carousel && 'py-8 @3xl:pt-[clamp(40px,5.5vw,96px)] @3xl:pb-0'))}>
                {/* Heavier than the body so the two read apart (Justin, Dec 13 2026); a little smaller in the phone carousel's narrower cards.
                    Tight leading last, after the sizes, or the class merge drops it (Justin, Dec 14 2026: "make the leading tighter"). */}
                <h3 className={cn('m-0 font-heading font-semibold tracking-[-0.03em]', carousel ? 'text-[26px] @3xl:text-[clamp(30px,3.8vw,60px)]' : 'text-[clamp(30px,3.8vw,60px)]', 'leading-[1.05]')}
                  // Read as one title, however it's broken.
                  aria-label={item.titleLines ? item.title : undefined}
                >
                  {item.titleLines
                    ? // Its own breaks; the space keeps the words apart for a screen reader or a copy.
                      item.titleLines.map((line, n) => (
                        <span key={line}>
                          {n > 0 && (
                            <>
                              {' '}
                              {/* In the phone carousel every headline sits on two lines (Justin, Dec 14 2026); two across, only where asked. */}
                              <br className={item.titleBreak === 'always' ? undefined : carousel ? '@3xl:hidden' : 'hidden'} />
                            </>
                          )}
                          {line}
                        </span>
                      ))
                    : item.title}
                </h3>
                <p className="mx-auto mt-[clamp(12px,1.6vw,24px)] mb-0 max-w-[36ch] text-[clamp(15px,1.45vw,21px)] leading-[1.55] font-light text-foreground/60">{item.text}</p>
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
              {!top && (
                <div
                  aria-hidden="true"
                  data-art=""
                  className={cn('mt-auto flex h-[clamp(220px,25vw,400px)] items-center justify-center px-[8%] pt-[clamp(20px,2.5vw,40px)] pb-[clamp(24px,3vw,48px)]', carousel && 'hidden @3xl:flex')}
                >
                  {renderArt?.(i, 'card')}
                </div>
              )}
            </li>
          ))}
        </ul>
        {carousel && (
          // Where the row is, and a way to any card in it.
          <div className="mt-[clamp(18px,4vw,28px)] flex justify-center gap-2 @3xl:hidden">
            {items.map((item, i) => (
              <button
                key={item.title}
                type="button"
                aria-label={`Show "${item.title}"`}
                aria-current={i === active ? 'true' : undefined}
                onClick={() => goTo(i)}
                // Small to look at, but with a finger-sized area to tap.
                className={cn('relative h-2 cursor-pointer rounded-full transition-[width,background-color] duration-300 after:absolute after:-inset-x-1 after:-inset-y-4 motion-reduce:transition-none', i === active ? 'w-6 bg-foreground' : 'w-2 bg-foreground/25')}
              />
            ))}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type SVGProps } from 'react';

import { cn } from '@/lib/utils';

import { CONTAINER, LABEL, ROUND, SECTION } from './tokens';
import { useScrollGrow } from './use-scroll-grow';

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/**
 * A card's `icon` is any small drawing that takes a class. With `drawn`, it is one that draws itself
 * in when the section arrives (see `DrawnIcon`): it is shown larger and left to do that, instead of
 * being popped in.
 */
export type WhyCard = (
  | { kind: 'figure'; figure: string; label: string; icon?: Icon; drawn?: boolean }
  | { kind: 'statement'; text: string; icon?: Icon; drawn?: boolean }
) & {
  /** Where the card leads. With it the whole card is a link. */
  href?: string;
};

export type WhyGridProps = { label: string; labelId?: string; text: string; cards: WhyCard[]; className?: string };

const EASE = 'ease-[cubic-bezier(0.16,1,0.3,1)]';
/** Rises into place when its section arrives. `--d` is its turn, in ms. `from` and `time` are how far and how long. */
const rise = (from = 'translate-y-8', time = 'duration-[900ms]') =>
  cn(
    from,
    time,
    'opacity-0 transition-[translate,opacity,scale] [transition-delay:var(--d,0ms)] group-data-[in]:translate-y-0 group-data-[in]:opacity-100',
    EASE,
    'motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none',
  );
const turn = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/** True from the first time the element is on screen. At once where that cannot be watched, or with reduced motion. */
function useArrived<T extends Element>() {
  const ref = useRef<T>(null);
  const [arrived, setArrived] = useState(
    () => typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const el = ref.current;
    if (!el || arrived) return;
    const observer = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && setArrived(true), {
      threshold: 0.12,
      rootMargin: '0px 0px -8% 0px',
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [arrived]);
  return [ref, arrived] as const;
}

/** A whole number that counts up from nothing once `go` is true. Anything that is not a whole number is shown as it is. */
function CountUp({ value, go, delay = 0 }: { value: string; go: boolean; delay?: number }) {
  const target = /^\d+$/.test(value) ? Number(value) : null;
  // Already there when nothing animates (no observer, or reduced motion: `go` is true from the start).
  const [shown, setShown] = useState(() => (target == null || go ? value : '0'));
  useEffect(() => {
    if (target == null || !go || shown === value) return;
    let frame = 0;
    const start = performance.now() + delay;
    const run = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1200));
      setShown(String(Math.round(target * (1 - Math.pow(1 - t, 3)))));
      if (t < 1) frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
    // Runs once, when the section arrives.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [go]);
  return (
    <>
      <span aria-hidden="true" className="tabular-nums">
        {shown}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}

/**
 * A label and a paragraph, then a grid of cards: one large figure with its label, and short
 * statements. Three cards across in the first row; whatever remains shares the second.
 * The cards are outlined, with no ground of their own: under the pointer a dark ground rises to
 * fill one and its words and icon turn light, as on the page's buttons. A card with `href` is a link. They come up from below at half size and grow with the scroll
 * until they close into the grid, both ways, as the client logos do.
 * When the section scrolls into view it arrives in turn: the rule draws across, the paragraph rises
 * in word by word, the cards' icons draw themselves in and the figure counts up. With reduced motion
 * everything is simply there.
 * Layout reference: the "Why Cuberto" section on cuberto.com (seen Dec 3 2026).
 */
export function WhyGrid({ label, labelId, text, cards, className }: WhyGridProps) {
  const [ref, arrived] = useArrived<HTMLElement>();
  const grid = useRef<HTMLDivElement>(null);
  useScrollGrow(grid, cards.length);
  const first = cards.slice(0, 3);
  const rest = cards.slice(3);
  const words = text.split(/\s+/);
  /** The cards start after the paragraph is under way. */
  const cardsAt = 350;

  const card = (item: WhyCard, i: number) => {
    // A card that leads somewhere is a link; otherwise it is a plain block.
    const Card = item.href ? 'a' : 'div';
    return (
    // The list item keeps the card's place; the card inside it grows with the scroll, as the client logos do.
    <li key={i} data-grow-cell="" className="flex">
      <Card
        href={item.href}
        className={cn(
          ROUND,
          'group/why relative isolate flex min-h-[clamp(200px,22vw,340px)] w-full flex-col justify-between overflow-hidden border border-foreground/15 p-[clamp(24px,3vw,48px)] text-foreground no-underline outline-offset-4',
          // The size follows the scroll; a short ease takes the steps out of a mouse wheel. Under the
          // pointer (or the keyboard) the card turns over: its words and icon go light on the dark ground.
          'transition-[scale,border-color,color] duration-200 ease-out hover:border-foreground hover:text-background hover:duration-500 focus-visible:border-foreground focus-visible:text-background motion-reduce:transition-none',
        )}
        style={turn(cardsAt + i * 90)}
      >
        {/* The ground: dark, round-topped, waiting under the card's foot; under the pointer it rises and its top flattens out, as on the buttons. */}
        <span
          aria-hidden="true"
          data-why-fill=""
          className="pointer-events-none absolute inset-0 -z-10 translate-y-[102%] rounded-t-[50%] bg-foreground transition-[translate,border-radius] duration-500 ease-[cubic-bezier(0.4,0,0,1)] group-hover/why:translate-y-0 group-hover/why:rounded-none group-focus-visible/why:translate-y-0 group-focus-visible/why:rounded-none motion-reduce:transition-none"
        />
        {item.icon ? (
          <item.icon
            aria-hidden="true"
            className={
              item.drawn
                ? 'size-[clamp(40px,3.6vw,58px)]'
                : cn(
                    'size-[clamp(24px,2.2vw,34px)] scale-50 opacity-0 transition-[scale,opacity] duration-700 [transition-delay:var(--d,0ms)] group-data-[in]:scale-100 group-data-[in]:opacity-100 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none',
                    EASE,
                  )
            }
            style={turn(cardsAt + i * 90 + 260)}
            strokeWidth={1.5}
          />
        ) : (
          <span />
        )}
        {item.kind === 'figure' ? (
          <p className="m-0">
            <span className="block font-heading text-[clamp(64px,8vw,128px)] leading-[0.9] font-medium tracking-[-0.03em]">
              <CountUp value={item.figure} go={arrived} delay={cardsAt + i * 90 + 150} />
            </span>
            <span className={cn(LABEL, 'mt-3 block text-current')}>{item.label}</span>
          </p>
        ) : (
          // A long line is given more room, so it takes three lines on a wide card, not four.
          <p className={cn('m-0 font-heading text-[clamp(22px,2.4vw,36px)] leading-[1.12] font-medium tracking-[-0.02em]', item.text.length > 60 ? 'max-w-[25ch]' : 'max-w-[18ch]')}>{item.text}</p>
        )}
      </Card>
    </li>
    );
  };

  return (
    <section ref={ref} aria-labelledby={labelId} data-in={arrived ? '' : undefined} className={cn('group', CONTAINER, SECTION, className)}>
      {/* The rule draws itself from the left. */}
      <div
        aria-hidden="true"
        className={cn(
          'h-px origin-left scale-x-0 bg-foreground transition-[scale] duration-[1100ms] group-data-[in]:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none',
          EASE,
        )}
      />
      <div className="grid gap-x-[clamp(24px,4vw,64px)] gap-y-6 pt-[clamp(24px,3vw,48px)] md:grid-cols-12">
        <h2 id={labelId} className={cn(LABEL, rise(), 'text-foreground md:col-span-3 md:pt-2')} style={turn(120)}>
          {label}
        </h2>
        <p className="m-0 max-w-[36ch] font-heading text-[clamp(22px,2.4vw,36px)] leading-[1.25] tracking-[-0.01em] md:col-span-8">
          {words.map((word, i) => (
            // Each word rises in its turn; the spaces between them stay in the text.
            <span key={i}>
              <span className={cn(rise('translate-y-[0.5em]', 'duration-700'), 'inline-block')} style={turn(160 + i * 14)}>
                {word}
              </span>
              {i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
      {/* Both rows of cards: they grow with the scroll together. */}
      <div ref={grid} className="mt-[clamp(32px,5vw,72px)]">
        <ul className="m-0 grid list-none gap-[clamp(8px,1vw,16px)] p-0 md:grid-cols-3">{first.map((item, i) => card(item, i))}</ul>
        {rest.length > 0 && (
          <ul
            className="m-0 mt-[clamp(8px,1vw,16px)] grid list-none gap-[clamp(8px,1vw,16px)] p-0 md:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]"
            style={{ '--n': rest.length } as CSSProperties}
          >
            {rest.map((item, i) => card(item, i + 3))}
          </ul>
        )}
      </div>
    </section>
  );
}

import { useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type PointerEvent } from 'react';

import { cn } from '@/lib/utils';

type Common = {
  /** The words on the button. */
  children: string;
  /** `outline`: clear with a ring, filling on hover. `fill`: solid, emptying on hover. */
  variant?: 'outline' | 'fill';
  className?: string;
};

export type PillButtonProps =
  | (Common & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Common | 'href'>)
  | (Common & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Common>);

/** How far the button leans toward the pointer, as a share of the pointer's distance from its middle. */
const LEAN = { x: 0.22, y: 0.34 };

/**
 * The site's button: a pill with a ring. Under the pointer (or keyboard focus) a round-topped fill
 * rises from its foot until it covers the pill, the words slide up and are replaced by the same
 * words in the opposite colour, and the whole button leans a little toward the pointer; all of it
 * runs back when the pointer leaves. A link when given `href`, otherwise a button. It takes its
 * colours from the text and background colours around it, so it works on light and dark ground.
 * The cursor follower stays a dot over it. With reduced motion the colours simply swap.
 * Interaction reference: the buttons on cuberto.com (seen Dec 3 2026). Their code is not used.
 */
export function PillButton({ children, variant = 'outline', className, ...rest }: PillButtonProps) {
  const el = useRef<HTMLElement | null>(null);
  const lean = (e: PointerEvent<HTMLElement>) => {
    const node = el.current;
    if (!node || e.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = node.getBoundingClientRect();
    node.style.translate = `${((e.clientX - (box.left + box.width / 2)) * LEAN.x).toFixed(1)}px ${((e.clientY - (box.top + box.height / 2)) * LEAN.y).toFixed(1)}px`;
  };
  const straighten = () => {
    if (el.current) el.current.style.translate = '';
  };
  const fill = variant === 'fill';
  const classes = cn(
    'group/pill relative isolate inline-flex h-[clamp(46px,3.8vw,60px)] cursor-pointer items-center overflow-hidden rounded-full px-[clamp(22px,2.2vw,36px)] text-[clamp(15px,1.25vw,18px)] font-semibold outline-offset-4 transition-[translate] duration-300 ease-out',
    fill ? 'bg-foreground text-background' : 'text-foreground',
    className,
  );
  const inside = (
    <>
      {/* The ring. */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full border border-foreground" />
      {/* The fill: round-topped, waiting under the pill's foot; it rises and its top flattens out. */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 translate-y-[102%] rounded-t-[50%] transition-[translate,border-radius] duration-500 ease-[cubic-bezier(0.4,0,0,1)]',
          'group-hover/pill:translate-y-0 group-hover/pill:rounded-none group-focus-visible/pill:translate-y-0 group-focus-visible/pill:rounded-none',
          'motion-reduce:transition-none',
          fill ? 'bg-background' : 'bg-foreground',
        )}
      />
      {/* The words slide up and out; the same words, in the other colour, come up from below. */}
      <span className="relative block overflow-hidden py-[0.2em]">
        <span className="block transition-[translate] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/pill:-translate-y-[130%] group-focus-visible/pill:-translate-y-[130%] motion-reduce:transition-none">
          {children}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-x-0 top-[0.2em] block translate-y-[130%] transition-[translate] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/pill:translate-y-0 group-focus-visible/pill:translate-y-0 motion-reduce:transition-none',
            fill ? 'text-foreground' : 'text-background',
          )}
        >
          {children}
        </span>
      </span>
    </>
  );
  if (rest.href !== undefined) {
    const props = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a data-cursor="dot" {...props} ref={(node) => void (el.current = node)} onPointerMove={lean} onPointerLeave={straighten} className={classes}>
        {inside}
      </a>
    );
  }
  const props = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" data-cursor="dot" {...props} ref={(node) => void (el.current = node)} onPointerMove={lean} onPointerLeave={straighten} className={classes}>
      {inside}
    </button>
  );
}

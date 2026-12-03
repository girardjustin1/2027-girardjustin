import { useEffect, useRef, useState, useSyncExternalStore, type MouseEventHandler, type ReactNode } from 'react';
import { SunMoon } from 'lucide-react';

import { cn } from '@/lib/utils';

export type NavLink = { label: string; href: string; active?: boolean };
export type FooterLink = { label: string; href: string; icon?: ReactNode };

/** Shared page width for nav, content and footer. */
export const pageContainer = 'mx-auto w-full max-w-5xl px-6 sm:px-10';

const navText = 'font-mono text-[11px] uppercase tracking-[0.08em] sm:text-xs sm:tracking-[0.12em]';

/* ------------------------------------------------------------------ */
/* Brand: initials that decode into the full name                      */
/* ------------------------------------------------------------------ */

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeReduced = (notify: () => void) => {
  const media = window.matchMedia(REDUCED_QUERY);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const noise = (target: string, from: number, to: number) => {
  let out = '';
  for (let i = from; i < to; i++) out += target[i] === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  return out;
};

/** Where each letter of `short` stands in `via`, as the first letter of one of its parts; null if they do not line up. */
function initialsIn(short: string, via: string) {
  const low = via.toLowerCase();
  const at: number[] = [];
  let from = 0;
  for (const letter of short.toLowerCase()) {
    const i = low.indexOf(letter, from);
    if (i < 0) return null;
    at.push(i);
    from = i + 1;
  }
  return at[0] === 0 ? at : null;
}

/** `via` opening out of its initials: each initial with `share` (0 to 1) of the letters that follow it. */
function unfolded(short: string, via: string, at: number[] | null, share: number) {
  if (!at) return via.slice(0, Math.round(short.length + (via.length - short.length) * share));
  if (share <= 0) return short;
  let out = '';
  at.forEach((start, i) => {
    const rest = via.slice(start + 1, at[i + 1] ?? via.length);
    out += via[start] + rest.slice(0, Math.round(rest.length * share));
  });
  return out;
}

/** With `via`: ms to open out of the initials, to stay on that word, and to decipher it into the name. */
const UNFOLD = 260;
const HOLD = 420;
const CIPHER = 720;

/**
 * Shows `short` ("JG"); on hover or keyboard focus it decodes into `full` ("Justin Girard"), the
 * same scramble-then-resolve motion as the home headline, and folds back on leave. Give `via` and
 * it goes there first: the initials open out into that word ("GJ" into "Girardjustin"), it stays
 * long enough to be read, then it is deciphered left to right into `full`. The link's accessible
 * name is always the full name. With reduced motion the text swaps without scrambling.
 */
export function BrandReveal({
  short,
  via,
  full,
  href = '/',
  target,
  onClick,
  className,
  noiseClassName = 'text-muted-foreground/70',
}: {
  short: string;
  /** A word shown on the way from `short` to `full`. */
  via?: string;
  full: string;
  href?: string;
  target?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  className?: string;
  /** How the letters still being deciphered are drawn. */
  noiseClassName?: string;
}) {
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
  const [open, setOpen] = useState(false);
  /** Left to right: letters settled, letters being deciphered, letters of the word before not yet reached. */
  const [view, setView] = useState({ solved: short, scrambled: '', rest: '' });
  const shown = useRef(short.length);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const goal = open ? full : short;
    const fromLen = shown.current;
    const through = open && via && !reduced ? via : null;
    const at = through ? initialsIn(short, through) : null;
    const duration = reduced ? 0 : through ? UNFOLD + HOLD + CIPHER : open ? 620 : 360;
    const start = performance.now();
    let raf = 0;
    let lastDraw = 0;
    const tick = (now: number) => {
      const passed = now - start;
      if (passed >= duration) {
        shown.current = goal.length;
        setView({ solved: goal, scrambled: '', rest: '' });
        return;
      }
      if (through && passed < UNFOLD + HOLD) {
        // Out of the initials, then still.
        const share = Math.min(1, passed / UNFOLD);
        const text = unfolded(short, through, at, 1 - (1 - share) * (1 - share));
        shown.current = text.length;
        setView((was) => (was.solved === text && !was.scrambled && !was.rest ? was : { solved: text, scrambled: '', rest: '' }));
      } else if (now - lastDraw > 40) {
        // Redraw the scramble about 25 times a second, like the headline.
        lastDraw = now;
        if (through) {
          // A band of other letters crosses the word; the name is left behind it.
          const t = (passed - UNFOLD - HOLD) / CIPHER;
          const len = Math.round(through.length + (goal.length - through.length) * t);
          const solvedCount = Math.min(len, Math.floor(goal.length * t));
          const front = Math.min(len, Math.max(solvedCount, Math.ceil(goal.length * Math.min(1, t * 1.7 + 0.14))));
          shown.current = len;
          setView({ solved: goal.slice(0, solvedCount), scrambled: noise(goal, solvedCount, front), rest: through.slice(front, len) });
        } else {
          const t = passed / duration;
          const eased = 1 - (1 - t) * (1 - t);
          const len = Math.round(fromLen + (goal.length - fromLen) * eased);
          const solvedCount = Math.min(len, Math.floor(goal.length * t));
          shown.current = len;
          setView({ solved: goal.slice(0, solvedCount), scrambled: noise(goal, solvedCount, len), rest: '' });
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open, full, short, via, reduced]);

  return (
    <a
      href={href}
      target={target}
      aria-label={full}
      onClick={onClick}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      className={cn('font-mono text-sm tracking-wide whitespace-pre text-foreground', className)}
    >
      <span aria-hidden>
        {view.solved}
        <span className={noiseClassName}>{view.scrambled}</span>
        {view.rest}
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Global nav                                                          */
/* ------------------------------------------------------------------ */

const subscribeScroll = (notify: () => void) => {
  window.addEventListener('scroll', notify, { passive: true });
  return () => window.removeEventListener('scroll', notify);
};
/** True once the page has scrolled a few pixels. */
function useScrolled() {
  return useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 8,
    () => false,
  );
}

/**
 * The global top bar: brand on the left, page links and the theme switch on the right.
 * It stays at the top; once the page scrolls it turns to frosted glass so content shows through.
 */
export function SiteNav({
  brand,
  brandName,
  homeHref = '/',
  links,
  linkTarget,
  onToggleTheme,
  sticky = true,
  className,
}: {
  brand: ReactNode;
  /** Full name the brand decodes into on hover or focus (needs a text `brand`, e.g. "JG"). */
  brandName?: string;
  homeHref?: string;
  links: NavLink[];
  /** Link target for brand and links, e.g. "_top" when the nav sits inside a Storybook iframe. */
  linkTarget?: string;
  onToggleTheme?: () => void;
  /** Stay at the top of the page and frost over on scroll. */
  sticky?: boolean;
  /** Overrides the container width and padding so the bar lines up with the page below it. */
  className?: string;
}) {
  const scrolled = useScrolled();
  return (
    <header
      className={cn(
        'relative z-40 transition-[background-color,backdrop-filter,box-shadow] duration-300 print:hidden',
        sticky && 'sticky top-0',
        sticky && scrolled && 'glass-bar',
      )}
    >
    <nav aria-label="Primary" className={cn(pageContainer, 'relative flex h-16 items-center justify-between gap-4', className)}>
      {brandName && typeof brand === 'string' ? (
        <BrandReveal short={brand} full={brandName} href={homeHref} target={linkTarget} />
      ) : (
        <a href={homeHref} target={linkTarget} className="font-mono text-sm tracking-wide text-foreground">
          {brand}
        </a>
      )}
      <div className="flex min-w-0 items-center gap-4 sm:gap-8">
        <ul className="flex items-center gap-4 sm:gap-7">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target={linkTarget}
                aria-current={link.active ? 'page' : undefined}
                className={cn(
                  navText,
                  'border-b border-transparent pb-1 text-muted-foreground transition-colors hover:text-foreground',
                  link.active && 'border-foreground text-foreground',
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        {onToggleTheme && (
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <SunMoon className="size-4" />
          </button>
        )}
      </div>
    </nav>
    </header>
  );
}

export function SiteFooter({ note, links = [] }: { note: ReactNode; links?: FooterLink[] }) {
  return (
    <footer className="border-t border-border">
      <div className={cn(pageContainer, 'flex h-20 items-center justify-between gap-4')}>
        <p className="font-mono text-xs tracking-wide text-muted-foreground">{note}</p>
        <ul className="flex items-center gap-4">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-label={link.icon ? link.label : undefined}
                className="font-mono text-xs tracking-wide text-muted-foreground transition-colors hover:text-foreground [&_svg]:size-4"
              >
                {link.icon ?? link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

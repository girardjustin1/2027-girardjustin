import { useEffect, useRef, useState, type MouseEventHandler } from 'react';

import { BrandReveal } from '@/components/site/site-shell';
import { onScrollFrames } from '@/lib/scroll-frames';
import { cn } from '@/lib/utils';

import { CONTAINER } from './tokens';

export type LandingNavProps = {
  /**
   * The initials shown at rest, and the name they become under the pointer or keyboard focus. With
   * `via` they open into that word first, which is then deciphered into the name.
   */
  brand: { short: string; via?: string; full: string };
  /** Where the brand leads. Default: the top of the page (`#/`). */
  href?: string;
  links?: { label: string; href: string }[];
  /** Fixed to the top of the window (default), or in the flow where it is put. */
  fixed?: boolean;
  /** Out of sight and out of reach, for as long as something lies over the page. */
  hidden?: boolean;
  /** Called for a click on the brand or a link, before the address changes. */
  onLink?: MouseEventHandler<HTMLAnchorElement>;
  className?: string;
};

/**
 * The landing page's top bar: initials on the left that open into the name, the page's links on
 * the right. It stays at the top of the window while the page scrolls under it. At the top of the
 * page it has no background; once the page has moved it is frosted glass with a hairline under it,
 * and it takes the palette of what is under it: light over the light sections, dark over the dark
 * ones (anything inside an element with the class `dark`). Being fixed, it must stand outside
 * anything that moves the page with a transform (the app's smooth scrolling).
 * Reference for a bar that stays, with initials that open on hover: carlthomasiv.com (seen Dec 3
 * 2026). Nothing of theirs is used.
 */
export function LandingNav({ brand, href = '#/', links = [], fixed = true, hidden = false, onLink, className }: LandingNavProps) {
  const bar = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    // Hidden, something else lies under the bar's place: keep what was read from the page.
    if (!fixed || hidden) return;
    let last = -Infinity;
    return onScrollFrames(() => {
      const now = performance.now();
      const el = bar.current;
      // A few times a second is enough; the frames go on after the page has settled, so the last word is right.
      if (!el || now - last < 90) return;
      last = now;
      const box = el.getBoundingClientRect();
      setScrolled(window.scrollY > 8);
      // What lies under the middle of the bar, the bar itself aside.
      const under = document.elementsFromPoint(box.left + box.width / 2, box.top + box.height / 2).find((hit) => !el.contains(hit));
      setDark(Boolean(under?.closest('.dark')));
    });
  }, [fixed, hidden]);

  return (
    <header
      ref={bar}
      data-landing-nav=""
      // The cursor's dot stays small here: its sign for a link would cover letters this size.
      data-cursor="dot"
      data-tone={dark ? 'dark' : 'light'}
      data-scrolled={scrolled ? '' : undefined}
      inert={hidden}
      className={cn(
        fixed ? 'fixed inset-x-0 top-0 z-40' : 'relative',
        'font-sans text-foreground transition-[background-color,box-shadow,color,opacity] duration-300 motion-reduce:transition-none print:hidden',
        dark && 'dark',
        fixed && scrolled && 'glass-bar',
        hidden && 'opacity-0',
        className,
      )}
    >
      <div className={cn(CONTAINER, 'flex items-center justify-between gap-6 py-6 text-[clamp(12px,1vw,14.4px)] leading-[1.5] font-medium tracking-[0.08em] uppercase')}>
        <BrandReveal
          short={brand.short}
          via={brand.via}
          full={brand.full}
          href={href}
          onClick={onLink}
          // A little room around the letters, so the pointer does not fall off them as they change.
          // In the bar's own typeface (DM Sans), as the links are; in its own case, so the handle reads as one.
          className="-m-2 rounded-sm p-2 font-sans text-[clamp(14px,1.15vw,16.5px)] leading-[inherit] font-medium tracking-[0.01em] normal-case outline-offset-0"
        />
        {links.length > 0 && (
          <nav aria-label="Site">
            <ul className="m-0 flex list-none items-center gap-[clamp(16px,2.4vw,40px)] p-0">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={onLink} className="rounded-sm underline-offset-4 outline-offset-4 hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}

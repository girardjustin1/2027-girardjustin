import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

import { cn } from '@/lib/utils';

import { BODY_LARGE, CONTAINER, LABEL, LEAD, pill } from './tokens';

export type LandingHeaderProps = {
  name: string;
  links?: { label: string; href: string }[];
  /** Short facts in a row above the headline, shown in capitals. */
  meta?: string[];
  /** Two or three words, set as large as the page is wide, one word per line. */
  headline: string;
  /**
   * What stands as the headline's full stop. Default: a round black dot. Give something of your own
   * (an animated avatar, say) and it is drawn in a square box `stopSize` wide; make it fill that box.
   */
  stop?: ReactNode;
  /** Width of the full stop, in ems of the headline. Default 0.19 for the dot. */
  stopSize?: number;
  /**
   * How far below the baseline the full stop's box hangs, as a share of its size. The box stands on
   * the baseline; a drawing that leaves room under its figure (an avatar with space to land in)
   * needs a little drop for the figure itself to stand on the line. Default 0.
   */
  stopDrop?: number;
  photo?: { src: string; alt: string; position?: string };
  caption?: string;
  /** Beside the photo: a short line and a sentence or two. */
  statement?: { title?: string; text: string };
  actions?: { label: string; href: string }[];
  className?: string;
};

/**
 * The landing page's header: a name and nav, a ruled row of short facts, a headline in a heavy
 * condensed face filling the width (one word per line, a black full stop at the end), then a small
 * photo with a caption and a statement beside it. The headline rises into place on load.
 * Layout reference: a designer's portfolio Justin picked (uplifted-mars-897484.framer.app, seen
 * Dec 3 2026). Nothing of theirs is used.
 */
export function LandingHeader({ name, links = [], meta = [], headline, stop, stopSize = stop ? 0.3 : 0.19, stopDrop = 0, photo, caption, statement, actions = [], className }: LandingHeaderProps) {
  const words = headline.trim().split(/\s+/);
  const box = useRef<HTMLHeadingElement>(null);
  const [size, setSize] = useState(0);
  const [risen, setRisen] = useState(false);
  /** The words rise out of a mask; once they are up the mask comes off, so a full stop that moves is not cut by it. */
  const [settled, setSettled] = useState(false);

  // Fit the widest word to the width: measured at 100px, then scaled.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => {
      const probes = [...el.querySelectorAll<HTMLElement>('[data-probe]')];
      const widest = Math.max(1, ...probes.map((probe) => probe.getBoundingClientRect().width));
      // A hair under the full width, so rounding never pushes the widest word past the edge.
      setSize(((el.clientWidth - 2) / widest) * 100);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    // The measuring copy changes width when the headline's font arrives: fit again then.
    const probe = el.querySelector('[data-probes]');
    if (probe) observer.observe(probe);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => observer.disconnect();
  }, [headline]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setRisen(true));
    const done = window.setTimeout(() => setSettled(true), 1100 + words.length * 110 + 100);
    return () => {
      cancelAnimationFrame(id);
      window.clearTimeout(done);
    };
  }, [words.length]);

  return (
    <div className={className}>
      <header className={cn(CONTAINER, 'flex items-center justify-between gap-6 py-6 text-[clamp(12px,1vw,14.4px)] font-medium tracking-[0.08em] uppercase')}>
        <p className="m-0 text-[var(--color-brand)]">{name}</p>
        {links.length > 0 && (
          <nav aria-label="Site">
            <ul className="m-0 flex list-none items-center gap-[clamp(16px,2.4vw,40px)] p-0">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="rounded-sm underline-offset-4 outline-offset-4 hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <section aria-labelledby="landing-title" className={cn(CONTAINER, 'pt-[clamp(32px,6vw,96px)] pb-[clamp(48px,6vw,96px)]')}>
        {meta.length > 0 && (
          <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-2 border-t border-foreground p-0 pt-4 text-[clamp(11px,1vw,14.4px)] tracking-[0.08em] uppercase md:grid-cols-4">
            {meta.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        <h1
          ref={box}
          id="landing-title"
          aria-label={headline}
          className="relative m-0 mt-[clamp(20px,3vw,48px)] font-display leading-[0.86] font-normal tracking-[-0.005em] uppercase"
          style={{ fontSize: size || undefined, visibility: size ? undefined : 'hidden' }}
        >
          {words.map((word, i) => (
            // Each word sits in a mask and rises out of it, one after the other.
            <span key={word + i} aria-hidden="true" className={cn('block pt-[0.06em]', !settled && 'overflow-hidden')}>
              <span
                className="block w-fit whitespace-nowrap transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                style={{ transform: risen ? 'none' : 'translate3d(0, 105%, 0)', transitionDelay: `${i * 110}ms` }}
              >
                {word}
                {/* The full stop. It is the cursor dot's home: where a pointer is in use the cursor follower
                    draws it (the dot, or the avatar it was given) and takes it along when the page scrolls
                    on, so this one steps aside. Without a follower this is what shows. */}
                {i === words.length - 1 ? (
                  // An inline block with nothing in the flow stands with its bottom edge on the baseline.
                  <span
                    data-cursor-home={stop ? 'avatar' : ''}
                    className={cn('relative ml-[0.03em] inline-block align-baseline data-[cursor-taken]:invisible', !stop && 'rounded-full bg-foreground')}
                    style={{ width: `${stopSize}em`, height: `${stopSize}em`, top: stopDrop ? `${stopSize * stopDrop}em` : undefined }}
                  >
                    {stop ? <span className="absolute inset-0 flex items-center justify-center">{stop}</span> : null}
                  </span>
                ) : null}
              </span>
            </span>
          ))}
          {/* The same words at a fixed size, out of sight, to measure against. */}
          <span aria-hidden="true" data-probes="" className="pointer-events-none invisible absolute top-0 left-0 block w-fit text-[100px] tracking-[-0.005em] whitespace-nowrap">
            {words.map((word, i) => (
              <span key={word + i} data-probe="" className="block w-fit whitespace-nowrap">
                {word}
                {i === words.length - 1 ? <span className="ml-[0.03em] inline-block" style={{ width: `${stopSize}em`, height: `${stopSize}em` }} /> : null}
              </span>
            ))}
          </span>
        </h1>

        {(photo || statement) && (
          <div className="mt-[clamp(32px,5vw,80px)] grid items-end gap-x-[clamp(24px,4vw,64px)] gap-y-10 md:grid-cols-12">
            {photo && (
              <figure className="m-0 md:col-span-4 lg:col-span-3">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  decoding="async"
                  className="block aspect-[4/5] w-full max-w-[320px] rounded-[clamp(16px,2vw,28px)] bg-muted object-cover"
                  style={{ objectPosition: photo.position ?? '50% 50%' }}
                />
                {caption && <figcaption className={cn(LABEL, 'mt-4 tracking-[0.08em]')}>{caption}</figcaption>}
              </figure>
            )}
            {statement && (
              <div className="md:col-span-7 md:col-start-6 lg:col-span-5 lg:col-start-8">
                {statement.title && <p className={cn(LEAD, 'm-0 font-medium')}>{statement.title}</p>}
                <p className={cn(BODY_LARGE, 'm-0 text-muted-foreground', statement.title && 'mt-4')}>{statement.text}</p>
                {actions.length > 0 && (
                  <ul className="m-0 mt-[clamp(24px,3vw,40px)] flex list-none flex-wrap gap-3 p-0">
                    {actions.map((action, i) => (
                      <li key={action.href}>
                        <a href={action.href} className={pill(i === 0)}>
                          {action.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

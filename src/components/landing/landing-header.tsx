import { ArrowRight } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

import CipherReveal from '@/components/react-bits/cipher-reveal';
import { whenUncovered } from '@/components/site/page-wipe';
import { cn } from '@/lib/utils';

import { PhotoFan, type FanPhoto } from './photo-fan';
import { PillButton } from './pill-button';
import { BODY_LARGE, CONTAINER, LABEL } from './tokens';
import { WavingHand } from './waving-hand';

export type LandingHeaderProps = {
  name: string;
  links?: { label: string; href: string }[];
  /**
   * The row with the name and the links. Turn it off where a bar of its own stands over the page
   * (`LandingNav`): the row's room is kept, empty, so nothing below moves. Default true.
   */
  bar?: boolean;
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
  /**
   * How the headline arrives on load. `rise`: each word rises out of a mask. `cipher`: the letters
   * come in left to right as a flicker of other letters that settles into the word, one word after
   * the other. Either way the full stop comes last. Default `rise`.
   */
  reveal?: 'rise' | 'cipher';
  /** Change it to play the headline's entrance again (the home page does each time it is arrived at). */
  replay?: number;
  photo?: { src: string; alt: string; position?: string };
  /** More than one photo: they are laid out as a fan of prints (`PhotoFan`) in place of the single `photo`. */
  photos?: FanPhoto[];
  caption?: string;
  /** One short line under the headline, what he does in a phrase ("Design systems, built as working code."). */
  line?: string;
  /** A link at the end of the statement's text (to the About page, say). */
  more?: { label: string; href: string };
  /** Beside the photo: a short line and a sentence or two. */
  statement?: {
    /** A short line above the text: a greeting, say. */
    title?: string;
    /** A waving hand after the title. */
    wave?: boolean;
    text: string;
  };
  actions?: { label: string; href: string }[];
  className?: string;
};

/**
 * Deciphering: seconds one word takes, and the gap between one word beginning and the next (ms). Quicker since
 * Dec 14 2026 (Justin: "make sure that product designer, the animation, goes a lot faster"); it was 1.15 s and 420 ms.
 */
const CIPHER_TIME = 0.62;
const CIPHER_GAP = 210;
/** How far through the last word's deciphering the full stop comes out of the R (Justin: "towards the tail end"). */
const STOP_AT = 0.85;

/**
 * The landing page's header: a name and nav, a ruled row of short facts, a headline in a heavy
 * condensed face filling the width (one word per line, a black full stop at the end), then a small
 * photo with a caption (or several photos as a fan of prints) and a statement beside it, with a link at its end. The headline rises into place on load, or
 * deciphers itself (`reveal`); the full stop waits for it (the cursor follower holds an avatar back
 * while the stop is marked `data-cursor-wait`). Rising, it waits until the words are up; deciphering,
 * only until the last word has begun, so it comes out beside that word while its letters settle.
 * Layout reference: a designer's portfolio Justin picked (uplifted-mars-897484.framer.app, seen
 * Dec 3 2026). Nothing of theirs is used.
 */
export function LandingHeader({ name, links = [], bar = true, meta = [], headline, stop, stopSize = stop ? 0.3 : 0.19, stopDrop = 0, reveal = 'rise', replay = 0, photo, photos, caption, line, statement, more, actions = [], className }: LandingHeaderProps) {
  const words = headline.trim().split(/\s+/);
  /** Several photos are laid out as a fan; one is shown on its own. */
  const fan = photos && photos.length > 1 ? photos : null;
  const box = useRef<HTMLHeadingElement>(null);
  const [size, setSize] = useState(0);
  const cipher = reveal === 'cipher';
  const [risen, setRisen] = useState(false);
  /** The words rise out of a mask; once they are up the mask comes off, so a full stop that moves is not cut by it. */
  const [settled, setSettled] = useState(false);
  /** Deciphering: how many words have begun. They wait for the headline's font, then go one after the other. */
  const [begun, setBegun] = useState(0);
  /** The full stop may come: the headline is in, or (deciphering) its last word is under way, so the stop is not long in coming. */
  // Deciphering, the full stop waits until the last word is nearly in (it was let out as soon as that word began,
  // and rushed out before "Designer" had loaded: Justin, Dec 14 2026).
  const [tail, setTail] = useState(false);
  const stopReady = settled || (cipher && tail);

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
    if (cipher) return;
    const id = requestAnimationFrame(() => setRisen(true));
    const done = window.setTimeout(() => setSettled(true), 1100 + words.length * 110 + 100);
    return () => {
      cancelAnimationFrame(id);
      window.clearTimeout(done);
    };
  }, [cipher, words.length]);

  useEffect(() => {
    if (!cipher) return;
    // With reduced motion the words are simply there.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setBegun(words.length);
      setSettled(true);
      return;
    }
    const timers: number[] = [];
    let live = true;
    // Played again: back to the scrambled start before the first word begins.
    if (replay > 0) {
      setBegun(0);
      setSettled(false);
      setTail(false);
    }
    const start = () => {
      if (!live || timers.length) return;
      words.forEach((_, i) => timers.push(window.setTimeout(() => setBegun(i + 1), i * CIPHER_GAP)));
      timers.push(window.setTimeout(() => setTail(true), (words.length - 1) * CIPHER_GAP + CIPHER_TIME * 1000 * STOP_AT));
      // The last word reports when it is done; this is only in case it cannot.
      timers.push(window.setTimeout(() => setSettled(true), (words.length - 1) * CIPHER_GAP + CIPHER_TIME * 1000 + 600));
    };
    // Wait for the headline's own font, but not for long; and, after a wipe between pages, for the panel to leave,
    // so the entrance is seen (Justin, Dec 14 2026: "everytime we go into #/ ... make sure the product designer
    // text into transition happens with the avatar").
    let late = 0;
    const cancel = whenUncovered(() => {
      late = window.setTimeout(start, 900);
      document.fonts?.ready.then(() => requestAnimationFrame(start)).catch(() => {});
    });
    return () => {
      live = false;
      cancel();
      window.clearTimeout(late);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [cipher, words.length, replay]);

  return (
    <div className={className}>
      {bar ? (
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
      ) : (
        // Room for the bar that stands over the page.
        <div aria-hidden="true" className={cn(CONTAINER, 'py-6 text-[clamp(12px,1vw,14.4px)] leading-[1.5]')}>
          &nbsp;
        </div>
      )}

      <section aria-labelledby="landing-title" className={cn(CONTAINER, 'pt-[clamp(32px,6vw,96px)] pb-[clamp(48px,6vw,96px)]')}>
        {/* The facts: two columns on a phone; from tablets up, one row spread margin to margin, however many. */}
        {meta.length > 0 && (
          <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-2 border-t border-foreground p-0 pt-4 text-[clamp(11px,1vw,14.4px)] tracking-[0.08em] uppercase md:flex md:flex-wrap md:justify-between">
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
            // Each word sits in a mask and rises out of it, one after the other. Deciphering, it stays put.
            <span key={word + i} aria-hidden="true" className={cn('block pt-[0.06em]', !settled && !cipher && 'overflow-hidden')}>
              <span
                className={cn('block w-fit whitespace-nowrap', !cipher && 'transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none')}
                style={cipher ? undefined : { transform: risen ? 'none' : 'translate3d(0, 105%, 0)', transitionDelay: `${i * 110}ms` }}
              >
                {!cipher ? (
                  word
                ) : begun > i ? (
                  // Given in capitals, as it is drawn, so the letters that stand in are capitals of the same width.
                  <CipherReveal
                    text={word.toUpperCase()}
                    fontSize="inherit"
                    fontWeight={400}
                    letterSpacing="inherit"
                    lineHeight={0.86}
                    align="left"
                    trigger="mount"
                    from="blank"
                    order="left"
                    duration={CIPHER_TIME}
                    scramble={0.5}
                    rate={18}
                    scrambleOpacity={0.5}
                    hover="none"
                    onComplete={i === words.length - 1 ? () => setSettled(true) : undefined}
                  />
                ) : (
                  // Not begun yet: the word holds its place, unseen.
                  <span className="invisible">{word}</span>
                )}
                {/* The full stop. It is the cursor dot's home: where a pointer is in use the cursor follower
                    draws it (the dot, or the avatar it was given) and takes it along when the page scrolls
                    on, so this one steps aside. Without a follower this is what shows. */}
                {i === words.length - 1 ? (
                  // An inline block with nothing in the flow stands with its bottom edge on the baseline.
                  <span
                    data-cursor-home={stop ? 'avatar' : ''}
                    // Until then the full stop holds back (an avatar waits for this to go).
                    data-cursor-wait={stopReady ? undefined : ''}
                    className={cn(
                      'relative ml-[0.03em] inline-block align-baseline data-[cursor-taken]:invisible',
                      !stop && 'rounded-full bg-foreground',
                      cipher && 'transition-opacity duration-500 motion-reduce:transition-none',
                      cipher && !stopReady && 'opacity-0',
                    )}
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
        {/* Right under the headline, so it shares the first screen with it. */}
        {line && (
          <p data-header-line="" className="m-0 mt-[clamp(12px,1.6vw,24px)] font-heading text-[clamp(24px,2.8vw,44px)] leading-[1.1] font-medium tracking-[-0.02em]">
            {line}
          </p>
        )}

        {(photo || fan || statement) && (
          <div className={cn('mt-[clamp(32px,5vw,80px)] grid gap-x-[clamp(24px,4vw,64px)] gap-y-10', fan ? 'items-center lg:grid-cols-12' : 'items-end md:grid-cols-12')}>
            {fan ? (
              <figure className="m-0 min-w-0 lg:col-span-7">
                <PhotoFan photos={fan} />
                {caption && <figcaption className={cn(LABEL, 'mt-[clamp(16px,2vw,28px)] tracking-[0.08em]')}>{caption}</figcaption>}
              </figure>
            ) : photo ? (
              <figure className="m-0 md:col-span-5 lg:col-span-4">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  decoding="async"
                  className="block aspect-[4/5] w-full max-w-[380px] rounded-[clamp(16px,2vw,28px)] bg-muted object-cover"
                  style={{ objectPosition: photo.position ?? '50% 50%' }}
                />
                {caption && <figcaption className={cn(LABEL, 'mt-4 leading-[1.3] tracking-[0.08em]')}>{caption}</figcaption>}
              </figure>
            ) : null}
            {statement && (
              <div className={fan ? 'lg:col-span-5' : 'md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8'}>
                {statement.title && (
                  <p className="m-0 font-heading text-[clamp(26px,2.6vw,40px)] leading-[1.1] font-medium tracking-[-0.02em]">
                    {statement.title}
                    {statement.wave ? <WavingHand className="ml-[0.3em]" /> : null}
                  </p>
                )}
                <p className={cn(BODY_LARGE, 'm-0 text-muted-foreground', statement.title && 'mt-4')}>
                  {statement.text}
                  {more && (
                    <>
                      {' '}
                      <a href={more.href} className="group/more inline-flex items-baseline gap-[0.3em] rounded-sm font-medium whitespace-nowrap text-foreground underline decoration-foreground/30 underline-offset-[0.3em] outline-offset-4 transition-colors hover:decoration-foreground">
                        {more.label}
                        <ArrowRight aria-hidden="true" className="size-[0.9em] self-center transition-transform duration-300 group-hover/more:translate-x-1 motion-reduce:transition-none" />
                      </a>
                    </>
                  )}
                </p>
                {actions.length > 0 && (
                  <ul className="m-0 mt-[clamp(24px,3vw,40px)] flex list-none flex-wrap gap-3 p-0">
                    {actions.map((action, i) => (
                      <li key={action.href}>
                        <PillButton href={action.href} variant={i === 0 ? 'fill' : 'outline'}>
                          {action.label}
                        </PillButton>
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

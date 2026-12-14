import { forwardRef, type ReactNode } from 'react';

import { cn } from '@/lib/utils';

/** How long each half of the wipe takes, and how long the panel holds while the page underneath settles. */
export const WIPE_IN_MS = 520;
export const WIPE_HOLD_MS = 560;
export const WIPE_OUT_MS = 560;
const EASE = 'cubic-bezier(0.76, 0, 0.24, 1)';
const ROUND = 'clamp(32px, 5vw, 72px)';

/**
 * A full-window panel in the site's dark, for moving between pages (Justin, Dec 14 2026: going from About to Work
 * "gets stuck and then tries to go back to the top and then scroll down ... can we do a wipe transition from
 * bottom up"). It rises from the bottom with rounded top corners until it covers the window; the page is swapped
 * and put in place under it; then it carries on up and off the top. Hidden between wipes; decorative.
 */
export const PageWipe = forwardRef<HTMLDivElement, { guide?: ReactNode; guideLight?: ReactNode; className?: string }>(function PageWipe({ guide, guideLight, className }, ref) {
  return (
    <div ref={ref} aria-hidden="true" data-page-wipe="" className={cn('pointer-events-none fixed inset-0 z-[200] hidden', className)}>
      <div data-wipe-panel="" className="dark absolute inset-0 bg-background will-change-transform" />
      {/* The guide: his avatar in white, which leads the way (Justin, Dec 14 2026: "make it seem like were following
          the avatar or the avatar is taking you to these pages"). It rides up in the panel to the middle, waits there
          while the page changes, then flies off the top ahead of the panel. */}
      {guide ? (
        <div data-wipe-guide="dark" className="absolute top-0 left-0 size-[clamp(72px,9vw,120px)] origin-center will-change-[transform,filter,opacity]">
          {guide}
        </div>
      ) : null}
      {/* On a light panel, the page's own black avatar, so its eyes stay white (an inverted white one had cream eyes). */}
      {guideLight ? (
        <div data-wipe-guide="light" className="absolute top-0 left-0 hidden size-[clamp(72px,9vw,120px)] origin-center will-change-[transform,opacity]">
          {guideLight}
        </div>
      ) : null}
    </div>
  );
});

const wait = (ms: number) => new Promise<void>((done) => window.setTimeout(done, ms));

/** Where the pointer last was, so the guide can start where the visitor clicked. */
const pointer = { x: 0, y: 0, known: false };
if (typeof window !== 'undefined') {
  const note = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.known = true;
  };
  window.addEventListener('pointermove', note, { passive: true });
  window.addEventListener('pointerdown', note, { passive: true });
}

/** Whether a wipe is covering the window right now; `pagewipe:leaving` is sent on window when it starts to go. */
export const wipeNow = { covering: false, active: false, arrived: false };
/** The last spot a guide handed over to, and when: a page can tell its avatar has only just arrived. */
export const lastLanding: { spot: HTMLElement | null; at: number } = { spot: null, at: 0 };
const LEAVING = 'pagewipe:leaving';
const DONE = 'pagewipe:done';

/**
 * Runs `start` now (with `false`), or, while a wipe is anywhere in its run, once it has completely finished and the
 * guide has handed over (with `true`), so an entrance that moves the page's own avatar (the About cheer) does not
 * start under the guide (hiring-auditor, Dec 14 2026: the real one was revealed already in the air).
 */
export function whenWipeDone(start: (waited: boolean) => void): () => void {
  if (!wipeNow.active) {
    start(false);
    return () => {};
  }
  const go = () => start(true);
  window.addEventListener(DONE, go, { once: true });
  return () => window.removeEventListener(DONE, go);
}

/**
 * Runs `start` now, or, while a wipe covers the window, the moment the panel starts to leave, so an entrance
 * (the home headline deciphering, say) plays where it can be seen. Returns a way to call it off.
 */
export function whenUncovered(start: () => void): () => void {
  if (!wipeNow.covering) {
    start();
    return () => {};
  }
  const go = () => start();
  window.addEventListener(LEAVING, go, { once: true });
  return () => window.removeEventListener(LEAVING, go);
}

/**
 * Runs one wipe on the panel: up to cover the window, then `swap` (the page changes under it), a hold while the new
 * page settles, then up and away. With reduced motion there is no panel: `swap` runs and that is all.
 */
export type WipeOptions = {
  /** How long the panel holds over the window while the new page settles (ms). */
  hold?: number;
  /**
   * Where the guide lands instead of leaving off the top: the home headline's full stop, say (Justin, Dec 14 2026:
   * "the avatar is based on the cursor or the hero on the homepage"). Asked once the page has changed. On the dark
   * tone the guide turns from white to the page's black as it lands, and waits there until `landed` says the real
   * one is showing.
   */
  landOn?: () => HTMLElement | null;
  landed?: (spot: HTMLElement) => boolean;
  /** Spin a full turn on the way down to the spot (Justin, Dec 14 2026, for About: "i want to make it spin to it"). */
  spin?: boolean;
  /**
   * `light`: the panel takes the page's own light ground and the guide is the page's black avatar, the same one that
   * sits on the spot, which is hidden while the guide flies and shown the moment it lands, after a hop (Justin,
   * Dec 14 2026, for About: "change the color and use that same avatar ... same x and y coordinates").
   */
  tone?: 'dark' | 'light';
  /** Bounce in the middle while the panel holds (Justin, Dec 14 2026, for home: "make the avatar bounce in the middle"). */
  bounce?: boolean;
  /**
   * The avatar on the page being left, asked before anything moves. When it is in view the guide starts exactly on
   * it, at its size and in its colour, and that avatar steps aside, so it is the page's own one that goes to the
   * middle (Justin, Dec 14 2026: "goes from the position of where the black circle is ... to the vertical center").
   * Without one in view, the guide grows out of the cursor.
   */
  takeOff?: () => HTMLElement | null;
  /** Where the guide leaves when it has no spot to land on: off the top (the default) or off the left. */
  exit?: 'top' | 'left';
};

export async function runWipe(wipe: HTMLElement | null, swap: () => void, { hold = WIPE_HOLD_MS, landOn, landed, spin = false, tone = 'dark', bounce = false, exit = 'top', takeOff }: WipeOptions = {}) {
  if (!wipe || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    swap();
    return;
  }
  const light = tone === 'light';
  const panel = wipe.querySelector<HTMLElement>('[data-wipe-panel]')!;
  const dark = wipe.querySelector<HTMLElement>('[data-wipe-guide="dark"]');
  const lightGuide = wipe.querySelector<HTMLElement>('[data-wipe-guide="light"]');
  const guide = light ? (lightGuide ?? dark) : dark;
  const other = guide === dark ? lightGuide : dark;
  if (other) other.style.display = 'none';
  if (guide) guide.style.display = 'block';
  // An inverted white guide only when there is no black one to use.
  const invertOnLight = light && guide === dark;
  const timing = (duration: number, delay = 0) => ({ duration, delay, easing: EASE, fill: 'forwards' as const });
  // Light: the page's own ground (as it is now, under the panel).
  panel.classList.toggle('dark', !light);
  panel.style.backgroundColor = light ? getComputedStyle(document.body).backgroundColor || '#fff' : '';
  if (guide) guide.style.filter = invertOnLight ? 'invert(1)' : '';
  wipeNow.active = true;
  wipe.style.display = 'block';
  wipe.dataset.pageWipe = 'in';
  wipeNow.covering = true;
  // The guide, placed by its top left corner: it grows out of the cursor where the visitor clicked (or rises from
  // below the window without one) and settles in the middle.
  const size = guide?.offsetWidth ?? 0;
  const at = (x: number, y: number, scale = 1) => `translate(${x - size / 2}px, ${y - size / 2}px) scale(${scale})`;
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const middle = at(cx, cy);
  // Taking off from the page's own avatar (a black one, on a light page), if it is in view.
  const origin = takeOff?.() ?? null;
  const from = origin?.getBoundingClientRect();
  const fromSpot = guide && origin && from && from.width > 0 && from.bottom > 0 && from.top < window.innerHeight;
  const start = fromSpot
    ? at(from.left + from.width / 2, from.top + from.height / 2, from.width / size)
    : pointer.known
      ? at(pointer.x, pointer.y, 0.18)
      : at(cx, window.innerHeight + size);
  // That avatar steps aside: the spot itself, and the cursor follower's avatar where it stands on the spot.
  const hidden: HTMLElement[] = [];
  if (fromSpot) {
    hidden.push(origin);
    const face = origin.hasAttribute('data-cursor-landed') ? document.querySelector<HTMLElement>('[data-cursor-avatar]') : null;
    if (face) hidden.push(face);
    hidden.forEach((el) => (el.style.visibility = 'hidden'));
  }
  // A white guide taking off from a black avatar starts black and turns white as the dark panel reaches it.
  const turnsWhite = fromSpot && !light;
  const startFrames: Keyframe[] = turnsWhite
    ? [
        { transform: start, filter: 'invert(1)', offset: 0 },
        { filter: 'invert(1)', offset: 0.35 },
        { filter: 'invert(0)', offset: 0.7 },
        { transform: middle, filter: 'invert(0)', offset: 1 },
      ]
    : [{ transform: start }, { transform: middle }];
  await Promise.all([
    panel.animate(
      [
        { transform: 'translateY(100%)', borderRadius: `${ROUND} ${ROUND} 0 0` },
        { transform: 'translateY(0)', borderRadius: '0' },
      ],
      timing(WIPE_IN_MS),
    ).finished,
    guide?.animate(startFrames, timing(WIPE_IN_MS + 120)).finished,
  ]);
  wipe.dataset.pageWipe = 'covered';
  swap();
  if (bounce && guide) {
    // Two hops in the middle while the page settles underneath, the second landing just as the panel goes.
    const up = at(cx, cy - size * 0.55);
    await guide.animate(
      [
        { transform: middle, offset: 0, easing: 'cubic-bezier(0.33, 1, 0.68, 1)' },
        { transform: up, offset: 0.3, easing: 'cubic-bezier(0.32, 0, 0.67, 0)' },
        { transform: middle, offset: 0.6, easing: 'cubic-bezier(0.33, 1, 0.68, 1)' },
        { transform: at(cx, cy - size * 0.28), offset: 0.8, easing: 'cubic-bezier(0.32, 0, 0.67, 0)' },
        { transform: middle, offset: 1 },
      ],
      { duration: Math.max(hold, 640), fill: 'forwards' },
    ).finished;
  } else {
    await wait(hold);
  }
  wipe.dataset.pageWipe = 'out';
  wipeNow.covering = false;
  window.dispatchEvent(new Event(LEAVING));
  const spot = landOn?.() ?? null;
  const box = spot?.getBoundingClientRect();
  const lands = guide && spot && box && box.width > 0 && box.bottom > 0 && box.top < window.innerHeight;
  const turn = spin ? 360 : 0;
  const onSpot = lands ? at(box.left + box.width / 2, box.top + box.height / 2, box.width / size) : '';
  // The page's own avatar steps aside while a black guide is on its way, so there is only ever one.
  const handsOver = lands && light;
  if (handsOver) spot.style.visibility = 'hidden';
  // On the dark tone the white guide turns black as it reaches the light page; a black guide stays as it is.
  const shade = (end: boolean) => (light ? (invertOnLight ? 'invert(1)' : 'none') : end ? 'invert(1)' : 'invert(0)');
  let flight: Promise<unknown> | undefined;
  if (lands) {
    flight = guide.animate(
      [
        { transform: `${middle} rotate(0deg)`, filter: shade(false) },
        { transform: `${onSpot} rotate(${turn}deg)`, filter: shade(true) },
      ],
      timing(WIPE_OUT_MS + (spin ? 320 : 140)),
    ).finished;
  } else if (exit === 'left') {
    // Off the left, quickly and gathering speed, gone before the panel's edge reaches the middle, so it only ever
    // crosses the dark panel and never the page (Justin, Dec 14 2026: "transition faster from the center to the left").
    flight = guide?.animate([{ transform: middle }, { transform: at(-size, cy) }], {
      duration: 300,
      easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)',
      fill: 'forwards',
    }).finished;
  } else {
    flight = guide?.animate([{ transform: middle }, { transform: at(cx, -size * 1.5) }], timing(WIPE_OUT_MS - 120)).finished;
  }
  await Promise.all([
    flight,
    panel.animate(
      [
        { transform: 'translateY(0)', borderRadius: '0' },
        { transform: 'translateY(-100%)', borderRadius: `0 0 ${ROUND} ${ROUND}` },
      ],
      timing(WIPE_OUT_MS, 90),
    ).finished,
  ]);
  // The guide stands on the spot: the page's own avatar may take over from here (the cursor follower waits for this).
  if (lands) wipeNow.arrived = true;
  if (handsOver) {
    // The page's own avatar is back in the same frame the guide lands, exactly where it stands, and the guide is gone:
    // no hop of its own, so there is one movement, not two (Justin, Dec 14 2026: "it's still hiccups").
    spot.style.visibility = '';
    guide.style.opacity = '0';
    lastLanding.spot = spot;
    lastLanding.at = performance.now();
  } else if (lands) {
    // Parked on the spot until the page's own one stands there (or a few seconds pass). Then it is simply gone:
    // the two are the same avatar in the same place, so a fade would only show them both.
    const until = performance.now() + 4000;
    while (!(landed?.(spot) ?? true) && performance.now() < until) await wait(40);
    guide.style.opacity = '0';
  }
  wipe.style.display = '';
  wipe.dataset.pageWipe = '';
  [panel, dark, lightGuide].forEach((el) => el?.getAnimations().forEach((animation) => animation.cancel()));
  panel.classList.add('dark');
  panel.style.backgroundColor = '';
  [dark, lightGuide].forEach((el) => {
    if (!el) return;
    el.style.filter = '';
    el.style.opacity = '';
    el.style.display = '';
  });
  hidden.forEach((el) => (el.style.visibility = ''));
  wipeNow.active = false;
  wipeNow.arrived = false;
  window.dispatchEvent(new Event(DONE));
}

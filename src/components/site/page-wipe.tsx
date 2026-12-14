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
export const PageWipe = forwardRef<HTMLDivElement, { guide?: ReactNode; className?: string }>(function PageWipe({ guide, className }, ref) {
  return (
    <div ref={ref} aria-hidden="true" data-page-wipe="" className={cn('pointer-events-none fixed inset-0 z-[200] hidden', className)}>
      <div data-wipe-panel="" className="dark absolute inset-0 bg-background will-change-transform" />
      {/* The guide: his avatar in white, which leads the way (Justin, Dec 14 2026: "make it seem like were following
          the avatar or the avatar is taking you to these pages"). It rides up in the panel to the middle, waits there
          while the page changes, then flies off the top ahead of the panel. */}
      {guide ? (
        <div data-wipe-guide="" className="absolute top-0 left-0 size-[clamp(72px,9vw,120px)] origin-center will-change-[transform,filter,opacity]">
          {guide}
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
const wipeNow = { covering: false };
const LEAVING = 'pagewipe:leaving';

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
   * "the avatar is based on the cursor or the hero on the homepage"). Asked once the page has changed. The guide
   * turns from white to the page's black as it lands, and waits there until `landed` says the real one is showing.
   */
  landOn?: () => HTMLElement | null;
  landed?: (spot: HTMLElement) => boolean;
  /** Spin a full turn on the way down to the spot (Justin, Dec 14 2026, for About: "i want to make it spin to it"). */
  spin?: boolean;
  /**
   * `light`: the panel takes the page's own light ground and the guide is the black avatar from the start, the same
   * one that sits on the spot, which is hidden while the guide flies and shown the moment it lands, after a hop
   * (Justin, Dec 14 2026, for About: "change the color and use that same avatar ... same x and y coordinates").
   */
  tone?: 'dark' | 'light';
};

export async function runWipe(wipe: HTMLElement | null, swap: () => void, { hold = WIPE_HOLD_MS, landOn, landed, spin = false, tone = 'dark' }: WipeOptions = {}) {
  if (!wipe || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    swap();
    return;
  }
  const panel = wipe.querySelector<HTMLElement>('[data-wipe-panel]')!;
  const guide = wipe.querySelector<HTMLElement>('[data-wipe-guide]');
  const timing = (duration: number, delay = 0) => ({ duration, delay, easing: EASE, fill: 'forwards' as const });
  const light = tone === 'light';
  // Light: the page's own ground (as it is now, under the panel), and the guide black all the way.
  panel.classList.toggle('dark', !light);
  panel.style.backgroundColor = light ? getComputedStyle(document.body).backgroundColor || '#fff' : '';
  if (guide) guide.style.filter = light ? 'invert(1)' : '';
  wipe.style.display = 'block';
  wipe.dataset.pageWipe = 'in';
  wipeNow.covering = true;
  // The guide, placed by its top left corner: it grows out of the cursor where the visitor clicked (or rises from
  // below the window without one) and settles in the middle.
  const size = guide?.offsetWidth ?? 0;
  const at = (x: number, y: number, scale = 1) => `translate(${x - size / 2}px, ${y - size / 2}px) scale(${scale})`;
  const middle = at(window.innerWidth / 2, window.innerHeight / 2);
  const start = pointer.known ? at(pointer.x, pointer.y, 0.18) : at(window.innerWidth / 2, window.innerHeight + size);
  await Promise.all([
    panel.animate(
      [
        { transform: 'translateY(100%)', borderRadius: `${ROUND} ${ROUND} 0 0` },
        { transform: 'translateY(0)', borderRadius: '0' },
      ],
      timing(WIPE_IN_MS),
    ).finished,
    guide?.animate([{ transform: start }, { transform: middle }], timing(WIPE_IN_MS + 120)).finished,
  ]);
  wipe.dataset.pageWipe = 'covered';
  swap();
  await wait(hold);
  wipe.dataset.pageWipe = 'out';
  wipeNow.covering = false;
  window.dispatchEvent(new Event(LEAVING));
  const spot = landOn?.() ?? null;
  const box = spot?.getBoundingClientRect();
  const lands = guide && spot && box && box.width > 0 && box.bottom > 0 && box.top < window.innerHeight;
  // The guide goes first: off the top, or down onto its spot, turning black as it reaches the light page.
  const onSpot = lands ? at(box.left + box.width / 2, box.top + box.height / 2, box.width / size) : '';
  // Light: the real one steps aside while the guide is on its way, so there is only ever one.
  if (lands && light) spot.style.visibility = 'hidden';
  const flight = lands
    ? guide.animate(
        [
          { transform: `${middle} rotate(0deg)`, filter: light ? 'invert(1)' : 'invert(0)' },
          { transform: `${onSpot} rotate(${spin ? 360 : 0}deg)`, filter: 'invert(1)' },
        ],
        timing(WIPE_OUT_MS + (spin ? 320 : 140)),
      ).finished
    : guide?.animate([{ transform: middle }, { transform: at(window.innerWidth / 2, -size * 1.5) }], timing(WIPE_OUT_MS - 120)).finished;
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
  if (lands && light) {
    // A hop on the spot, then the real one is back exactly where the guide stands, and the guide is gone.
    const lift = `translateY(${-box.height * 0.45}px)`;
    await guide.animate(
      [
        { transform: `${onSpot} rotate(${spin ? 360 : 0}deg)` },
        { transform: `${lift} ${onSpot} rotate(${spin ? 360 : 0}deg)`, offset: 0.45 },
        { transform: `${onSpot} rotate(${spin ? 360 : 0}deg)` },
      ],
      { duration: 380, easing: 'cubic-bezier(0.33, 1, 0.68, 1)', fill: 'forwards' },
    ).finished;
    spot.style.visibility = '';
    guide.style.opacity = '0';
  } else if (lands) {
    // Parked on the spot until the page's own one shows (or a few seconds pass), then it fades into it.
    const until = performance.now() + 4000;
    while (!(landed?.(spot) ?? true) && performance.now() < until) await wait(80);
    await guide.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).finished;
  }
  wipe.style.display = '';
  wipe.dataset.pageWipe = '';
  [panel, guide].forEach((el) => el?.getAnimations().forEach((animation) => animation.cancel()));
  panel.classList.add('dark');
  panel.style.backgroundColor = '';
  if (guide) {
    guide.style.filter = '';
    guide.style.opacity = '';
  }
}

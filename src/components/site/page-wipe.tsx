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
        <div data-wipe-guide="" className="absolute top-0 left-1/2 size-[clamp(72px,9vw,120px)] will-change-transform">
          {guide}
        </div>
      ) : null}
    </div>
  );
});

const wait = (ms: number) => new Promise<void>((done) => window.setTimeout(done, ms));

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
export async function runWipe(wipe: HTMLElement | null, swap: () => void, hold = WIPE_HOLD_MS) {
  if (!wipe || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    swap();
    return;
  }
  const panel = wipe.querySelector<HTMLElement>('[data-wipe-panel]')!;
  const guide = wipe.querySelector<HTMLElement>('[data-wipe-guide]');
  // The guide's resting place: the middle of the window. It starts below the window and ends above it.
  const size = guide?.offsetHeight ?? 0;
  const below = `calc(100vh + ${size}px)`;
  const middle = `calc(50vh - ${size / 2}px)`;
  const above = `${-size * 1.5}px`;
  const timing = (duration: number, delay = 0) => ({ duration, delay, easing: EASE, fill: 'forwards' as const });
  wipe.style.display = 'block';
  wipe.dataset.pageWipe = 'in';
  wipeNow.covering = true;
  await Promise.all([
    panel.animate(
      [
        { transform: 'translateY(100%)', borderRadius: `${ROUND} ${ROUND} 0 0` },
        { transform: 'translateY(0)', borderRadius: '0' },
      ],
      timing(WIPE_IN_MS),
    ).finished,
    guide?.animate([{ transform: `translate(-50%, ${below})` }, { transform: `translate(-50%, ${middle})` }], timing(WIPE_IN_MS + 120)).finished,
  ]);
  wipe.dataset.pageWipe = 'covered';
  swap();
  await wait(hold);
  wipe.dataset.pageWipe = 'out';
  wipeNow.covering = false;
  window.dispatchEvent(new Event(LEAVING));
  // The guide goes first; the panel follows it off the top.
  await Promise.all([
    guide?.animate([{ transform: `translate(-50%, ${middle})` }, { transform: `translate(-50%, ${above})` }], timing(WIPE_OUT_MS - 120)).finished,
    panel.animate(
      [
        { transform: 'translateY(0)', borderRadius: '0' },
        { transform: 'translateY(-100%)', borderRadius: `0 0 ${ROUND} ${ROUND}` },
      ],
      timing(WIPE_OUT_MS, 90),
    ).finished,
  ]);
  wipe.style.display = '';
  wipe.dataset.pageWipe = '';
  [panel, guide].forEach((el) => el?.getAnimations().forEach((animation) => animation.cancel()));
}

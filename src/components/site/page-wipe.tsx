import { forwardRef } from 'react';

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
export const PageWipe = forwardRef<HTMLDivElement, { className?: string }>(function PageWipe({ className }, ref) {
  return <div ref={ref} aria-hidden="true" data-page-wipe="" className={cn('dark pointer-events-none fixed inset-0 z-[200] hidden bg-background will-change-transform', className)} />;
});

const wait = (ms: number) => new Promise<void>((done) => window.setTimeout(done, ms));

/**
 * Runs one wipe on the panel: up to cover the window, then `swap` (the page changes under it), a hold while the new
 * page settles, then up and away. With reduced motion there is no panel: `swap` runs and that is all.
 */
export async function runWipe(panel: HTMLElement | null, swap: () => void, hold = WIPE_HOLD_MS) {
  if (!panel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    swap();
    return;
  }
  panel.style.display = 'block';
  panel.dataset.pageWipe = 'in';
  await panel.animate(
    [
      { transform: 'translateY(100%)', borderRadius: `${ROUND} ${ROUND} 0 0` },
      { transform: 'translateY(0)', borderRadius: '0' },
    ],
    { duration: WIPE_IN_MS, easing: EASE, fill: 'forwards' },
  ).finished;
  panel.dataset.pageWipe = 'covered';
  swap();
  await wait(hold);
  panel.dataset.pageWipe = 'out';
  await panel.animate(
    [
      { transform: 'translateY(0)', borderRadius: '0' },
      { transform: 'translateY(-100%)', borderRadius: `0 0 ${ROUND} ${ROUND}` },
    ],
    { duration: WIPE_OUT_MS, easing: EASE, fill: 'forwards' },
  ).finished;
  panel.style.display = '';
  panel.dataset.pageWipe = '';
  panel.getAnimations().forEach((animation) => animation.cancel());
}

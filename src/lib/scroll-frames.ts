/**
 * Runs `step` on animation frames while the page is scrolling: from each scroll (or resize) until a
 * little after the last one. For anything that follows the scroll by reading where things are on
 * screen. The extra time matters when the page's scroll is smoothed: the content goes on gliding for
 * a moment after the last scroll event, and what follows it must keep up until it has settled.
 * Calls `step` once at the start. Returns a function that stops it.
 */
export function onScrollFrames(step: () => void, linger = 1400): () => void {
  let frame = 0;
  let until = 0;
  const run = () => {
    step();
    frame = performance.now() < until ? requestAnimationFrame(run) : 0;
  };
  const wake = () => {
    until = performance.now() + linger;
    if (!frame) frame = requestAnimationFrame(run);
  };
  step();
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', wake);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', wake);
    window.removeEventListener('resize', wake);
  };
}

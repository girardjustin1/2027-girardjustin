import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

import { cn } from '@/lib/utils';

/**
 * What the follower does over an element. Set with `data-cursor` on the element (or an ancestor):
 * - `dot`: the small dot, as over plain page.
 * - `link`: grows and inverts what is under it. The default over links and buttons.
 * - `arrow`: a large solid circle with an arrow, for things that open, such as project cards.
 * - `none`: hidden. The default over frames, which swallow pointer events.
 */
export type CursorMode = 'dot' | 'link' | 'arrow' | 'none';

export type CursorFollowerProps = {
  /** How quickly the dot catches up with the pointer. Higher is tighter. */
  speed?: number;
  /** How much it stretches along its path at speed, 0 to 1. */
  stretch?: number;
  className?: string;
};

const MODES: CursorMode[] = ['dot', 'link', 'arrow', 'none'];

/** The mode for whatever is under the pointer. */
function modeFor(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return 'dot';
  const marked = target.closest('[data-cursor]');
  if (marked) {
    const mode = marked.getAttribute('data-cursor') as CursorMode;
    return MODES.includes(mode) ? mode : 'dot';
  }
  if (target.closest('iframe')) return 'none';
  if (target.closest('a, button, [role="button"], summary, label, input, select, textarea')) return 'link';
  return 'dot';
}

/**
 * A dot that follows the pointer. It trails a little behind and stretches along its path the faster
 * it goes; over links and buttons it grows and inverts what is under it; over project cards it
 * becomes a large circle with an arrow. The real cursor stays, so nothing depends on this.
 * Only for a mouse or trackpad, and not with reduced motion. Mount it once, at the top of the app.
 * Interaction reference: the cursor on cuberto.com (seen Dec 3 2026). Their code is not used.
 */
export function CursorFollower({ speed = 13, stretch = 0.5, className }: CursorFollowerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || calm.matches) return;

    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let angle = 0;
    let squash = 0;
    let frame = 0;
    let last = 0;
    let seen = false;

    const draw = (now: number) => {
      const dt = Math.min(64, now - last || 16);
      last = now;
      // Close a share of the gap each frame, the same share whatever the frame rate.
      const k = 1 - Math.exp((-dt / 1000) * speed);
      const nx = x + (tx - x) * k;
      const ny = y + (ty - y) * k;
      const v = Math.hypot(nx - x, ny - y) / dt; // px per ms
      if (v > 0.02) angle = Math.atan2(ny - y, nx - x);
      x = nx;
      y = ny;
      // Stretch along the path with speed; a large circle with an icon stays round.
      const want = el.dataset.mode === 'arrow' ? 0 : Math.min(0.55, v * 0.22) * stretch * 2;
      squash += (want - squash) * Math.min(1, dt / 90);
      // The turn only matters while it is stretched; the arrow circle is never turned, so its icon stays upright.
      const turn = el.dataset.mode === 'arrow' || squash < 0.004 ? 0 : angle;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${turn.toFixed(3)}rad) scale(${(1 + squash).toFixed(3)}, ${(1 - squash * 0.45).toFixed(3)})`;
      const resting = Math.abs(tx - x) < 0.1 && Math.abs(ty - y) < 0.1 && squash < 0.004;
      frame = resting ? 0 : requestAnimationFrame(draw);
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) {
        // First sight of the pointer: start on it, not at the corner.
        seen = true;
        x = tx;
        y = ty;
      }
      el.dataset.on = '';
      el.dataset.mode = modeFor(e.target);
      wake();
    };
    const onDown = () => (el.dataset.down = '');
    const onUp = () => delete el.dataset.down;
    const onLeave = () => delete el.dataset.on;

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
    };
  }, [speed, stretch]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-cursor-follower=""
      data-mode="dot"
      className={cn(
        // White with a difference blend reads as black on the light page and white on dark sections.
        'group pointer-events-none fixed top-0 left-0 z-[100] opacity-0 mix-blend-difference transition-opacity duration-300 will-change-transform',
        'data-[on]:opacity-100 data-[mode=arrow]:mix-blend-normal',
        className,
      )}
    >
      <div
        className={cn(
          'absolute flex size-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white',
          'transition-[width,height,background-color,scale] duration-300 ease-[cubic-bezier(0.3,0.9,0.3,1)]',
          'group-data-[mode=link]:size-16',
          'group-data-[mode=arrow]:size-28 group-data-[mode=arrow]:bg-[#17140f]',
          'group-data-[mode=none]:size-0',
          // A press squeezes it a little.
          'group-data-[down]:scale-90',
        )}
      >
        <ArrowUpRight
          className="size-8 scale-50 text-white opacity-0 transition-[opacity,scale] duration-300 group-data-[mode=arrow]:scale-100 group-data-[mode=arrow]:opacity-100"
          strokeWidth={1.75}
        />
      </div>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

import { cn } from '@/lib/utils';

/**
 * What the follower does over an element. Set with `data-cursor` on the element (or an ancestor):
 * - `dot`: the small dot, as over plain page. The default, buttons included.
 * - `arrow`: a circle with an arrow pointing up and to the right, for a link that takes you
 *   somewhere. The default over links; large over a picture or a card, smaller over a text link.
 * - `none`: hidden. The default over frames, which swallow pointer events.
 */
export type CursorMode = 'dot' | 'arrow' | 'none';

export type CursorFollowerProps = {
  /** How quickly the dot catches up with where it is going. Higher is tighter. */
  speed?: number;
  /** How much it stretches along its path at speed, 0 to 1. */
  stretch?: number;
  /**
   * An element the dot belongs to when that element is on screen: it sits exactly on it, at its
   * size, and leaves for the pointer when the element scrolls away. On the landing page this is the
   * full stop of the headline. A home marked `data-cursor-home="keep"` draws itself: the dot is unseen
   * while on it, and comes out of it and goes back into it.
   */
  homeSelector?: string;
  className?: string;
};

const DOT = 12;
const ARROW = 112;
const ARROW_SMALL = 64;

/** The mode and size for whatever is under the pointer. */
function read(target: EventTarget | null): { mode: CursorMode; size: number; solid: boolean } {
  const dot = { mode: 'dot' as const, size: DOT, solid: false };
  if (!(target instanceof Element)) return dot;
  const marked = target.closest('[data-cursor]');
  const link = target.closest('a[href]');
  const mode = marked ? (marked.getAttribute('data-cursor') as CursorMode) : target.closest('iframe') ? 'none' : link ? 'arrow' : 'dot';
  if (mode === 'none') return { mode, size: 0, solid: false };
  if (mode !== 'arrow') return dot;
  // A card or a picture gets the large solid circle; a line of text a smaller one that inverts what is under it.
  const box = (marked ?? link ?? target).getBoundingClientRect();
  const big = box.height > 120;
  return { mode, size: big ? ARROW : ARROW_SMALL, solid: big };
}

/**
 * A dot that follows the pointer. It trails a little behind and stretches along its path the faster
 * it goes, and over a link it becomes a circle with an arrow. With a home (see `homeSelector`) it
 * starts life as part of the page: while its home is on screen it sits there, and when the page
 * scrolls past, it flies to the pointer and follows it, returning when the home comes back.
 * The real cursor stays, so nothing depends on this. Only for a mouse or trackpad, and not with
 * reduced motion; then the home keeps its own dot. Mount it once, at the top of the app.
 * Interaction reference: the cursor on cuberto.com (seen Dec 3 2026). Their code is not used.
 */
export function CursorFollower({ speed = 13, stretch = 0.5, homeSelector = '[data-cursor-home]', className }: CursorFollowerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const body = bodyRef.current;
    if (!el || !body) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || calm.matches) return;

    let x = 0;
    let y = 0;
    let px = 0;
    let py = 0;
    let seen = false; // the pointer has been somewhere
    let inside = true; // the pointer is over the window
    let over = { mode: 'dot' as CursorMode, size: DOT, solid: false };
    let home: HTMLElement | null = null;
    let keeps = false; // the home draws itself; the dot is unseen while on it
    let locked = false; // sitting on its home
    let placed = false; // has a position yet
    let angle = 0;
    let squash = 0;
    let frame = 0;
    let last = 0;
    let awakeUntil = performance.now() + 2000;

    /** The home, if it is on screen and nothing lies over it. Takes over its dot while this lives. */
    const homeBox = () => {
      if (!home || !home.isConnected) {
        home = document.querySelector<HTMLElement>(homeSelector);
        // A home marked "keep" draws itself (an avatar, say): the dot only comes and goes from it.
        keeps = home?.getAttribute('data-cursor-home') === 'keep';
        if (home && !keeps) home.dataset.cursorTaken = '';
      }
      if (!home) return null;
      const box = home.getBoundingClientRect();
      if (box.width === 0 || box.bottom <= 0 || box.top >= window.innerHeight) return null;
      const cx = box.left + box.width / 2;
      const cy = Math.min(window.innerHeight - 1, Math.max(0, box.top + box.height / 2));
      const top = document.elementFromPoint(Math.min(window.innerWidth - 1, Math.max(0, cx)), cy);
      // Something else is on top of that part of the page (an overlay): the dot is not at home.
      if (top && !home.closest('section, header, main, body')?.contains(top)) return null;
      return box;
    };

    const draw = (now: number) => {
      const dt = Math.min(64, now - last || 16);
      last = now;
      const box = homeBox();
      let tx = px;
      let ty = py;
      let size = over.size;
      let mode: 'home' | CursorMode = over.mode;
      if (box) {
        tx = box.left + box.width / 2;
        ty = box.top + box.height / 2;
        size = box.width;
        mode = 'home';
      } else locked = false;
      const shown = box != null || (seen && inside);
      if (!placed && shown) {
        // First position: start where it belongs, not at the corner.
        placed = true;
        x = tx;
        y = ty;
        locked = box != null;
      }
      const before = { x, y };
      if (locked) {
        // At home it is part of the page: it moves with it exactly.
        x = tx;
        y = ty;
      } else {
        // Close a share of the gap each frame, the same share whatever the frame rate.
        const k = 1 - Math.exp((-dt / 1000) * speed);
        x += (tx - x) * k;
        y += (ty - y) * k;
        if (box && Math.hypot(tx - x, ty - y) < 1.5) locked = true;
      }
      const v = locked ? 0 : Math.hypot(x - before.x, y - before.y) / dt; // px per ms
      if (v > 0.02) angle = Math.atan2(y - before.y, x - before.x);
      // Stretch along the path with speed; the arrow circle stays round so its icon stays upright.
      const want = mode === 'arrow' ? 0 : Math.min(0.55, v * 0.22) * stretch * 2;
      squash += (want - squash) * Math.min(1, dt / 90);
      const turn = mode === 'arrow' || squash < 0.004 ? 0 : angle;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${turn.toFixed(3)}rad) scale(${(1 + squash).toFixed(3)}, ${(1 - squash * 0.45).toFixed(3)})`;
      el.dataset.mode = mode;
      el.toggleAttribute('data-on', shown && !(keeps && locked));
      el.toggleAttribute('data-solid', mode === 'arrow' && over.solid);
      body.style.width = body.style.height = `${size.toFixed(1)}px`;
      const resting = now > awakeUntil && squash < 0.004 && (locked || Math.abs(tx - x) + Math.abs(ty - y) < 0.2);
      frame = resting ? 0 : requestAnimationFrame(draw);
    };
    const wake = (ms = 0) => {
      awakeUntil = Math.max(awakeUntil, performance.now() + ms);
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      px = e.clientX;
      py = e.clientY;
      seen = true;
      inside = true;
      over = read(e.target);
      wake();
    };
    const onDown = () => (el.dataset.down = '');
    const onUp = () => delete el.dataset.down;
    const onLeave = () => {
      inside = false;
      wake();
    };
    // The page moving under a still pointer changes where home is; a new page may bring a new home.
    const onScroll = () => wake(120);
    const onPage = () => wake(2000);

    wake();
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('hashchange', onPage);
    return () => {
      cancelAnimationFrame(frame);
      if (home) delete home.dataset.cursorTaken;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('hashchange', onPage);
    };
  }, [speed, stretch, homeSelector]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-cursor-follower=""
      data-mode="dot"
      className={cn(
        // White with a difference blend reads as black on the light page and white on dark sections.
        'group pointer-events-none fixed top-0 left-0 z-[100] opacity-0 mix-blend-difference transition-opacity duration-300 will-change-transform',
        'data-[on]:opacity-100 data-[solid]:mix-blend-normal',
        className,
      )}
    >
      <div
        ref={bodyRef}
        className={cn(
          'absolute flex size-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white',
          'transition-[width,height,background-color,scale] duration-[420ms] ease-[cubic-bezier(0.3,0.9,0.3,1)]',
          'group-data-[solid]:bg-[#17140f]',
          // A press squeezes it a little.
          'group-data-[down]:scale-90',
        )}
      >
        {/* Black on the inverting circle (it shows as the page behind), white on the solid one. */}
        <ArrowUpRight
          className="size-[44%] scale-50 text-black opacity-0 transition-[opacity,scale] duration-300 group-data-[mode=arrow]:scale-100 group-data-[mode=arrow]:opacity-100 group-data-[solid]:text-white"
          strokeWidth={1.75}
        />
      </div>
    </div>
  );
}

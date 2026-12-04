import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';

import { cn } from '@/lib/utils';

export type PluckLineProps = {
  /** How far the line can be pulled to either side before it slips free, in px. */
  reach?: number;
  /** Draw itself in from the top the first time it comes into view. Default true. */
  drawIn?: boolean;
  className?: string;
};

/** Points the line is drawn through. */
const POINTS = 56;
/** Overtones that make up the vibration, and the pitch of the lowest (cycles a second: slow enough to see). */
const MODES = 8;
const PITCH = 5.2;
/** How long it rings before it is taken as still (ms). */
const RING = 2600;

/**
 * A vertical line that behaves like a guitar string. A pointer passing over it catches it and pulls
 * it sideways; when the pointer has pulled it past its reach, or leaves, the line slips free and
 * rings: it swings back and forth, the swing dying away, the sharp bend where it was held smoothing
 * into a bow. It fades out towards both ends. Set its height on it (`h-…`); it takes the width it
 * needs to be caught. The first time it comes into view it draws itself in from the top (`drawIn`).
 * Decorative. Still with reduced motion.
 * The idea of a line in this place: the Services section of outcrowd.io (seen Dec 3 2026). The
 * string behaviour is this site's own.
 */
export function PluckLine({ reach = 26, drawIn = true, className }: PluckLineProps) {
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const state = useRef({ height: 0, held: null as null | { at: number; pull: number }, lastX: null as number | null, modes: [] as number[], since: 0, frame: 0, still: false });

  /** Draws the line through `shift(y)`: how far it stands off the middle at each height, 0 to 1. */
  const draw = (shift: (y: number) => number) => {
    const s = state.current;
    const el = path.current;
    if (!el || !s.height) return;
    let d = '';
    for (let i = 0; i <= POINTS; i++) {
      const y = i / POINTS;
      d += `${i ? 'L' : 'M'}${shift(y).toFixed(2)} ${(y * s.height).toFixed(1)}`;
    }
    el.setAttribute('d', d);
  };
  const rest = () => draw(() => 0);

  /** Held at a point: straight from each end to where it is held. */
  const hold = (at: number, pull: number) => draw((y) => (y < at ? (pull * y) / at : (pull * (1 - y)) / (1 - at)));

  /** Lets go: the held shape, taken apart into the overtones of a string, each swinging at its own pitch and dying away. */
  const release = (at: number, pull: number) => {
    const s = state.current;
    s.held = null;
    if (s.still || Math.abs(pull) < 0.5) return rest();
    s.modes = Array.from({ length: MODES }, (_, k) => {
      const n = k + 1;
      return ((2 * pull) / (n * n * Math.PI * Math.PI * at * (1 - at))) * Math.sin(n * Math.PI * at);
    });
    s.since = performance.now();
    const tick = (now: number) => {
      const t = (now - s.since) / 1000;
      if (t * 1000 > RING) {
        s.frame = 0;
        return rest();
      }
      draw((y) => s.modes.reduce((sum, size, k) => sum + size * Math.sin((k + 1) * Math.PI * y) * Math.cos(2 * Math.PI * (k + 1) * PITCH * t) * Math.exp(-t * (1.5 + 0.8 * (k + 1))), 0));
      s.frame = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(s.frame);
    s.frame = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const el = box.current;
    const s = state.current;
    if (!el) return;
    s.still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fit = () => {
      s.height = el.clientHeight;
      if (!s.held && !s.frame) rest();
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(s.frame);
    };
    // `rest` only reads refs.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = state.current;
    const el = box.current;
    if (!el || s.still) return;
    const area = el.getBoundingClientRect();
    const x = e.clientX - (area.left + area.width / 2);
    // Never held right at an end: a string is fixed there.
    const at = Math.min(0.94, Math.max(0.06, (e.clientY - area.top) / area.height));
    const crossed = s.lastX != null && Math.sign(s.lastX) !== Math.sign(x) && s.lastX !== 0;
    s.lastX = x;
    if (Math.abs(x) <= reach) {
      // Caught: it follows the pointer.
      cancelAnimationFrame(s.frame);
      s.frame = 0;
      s.held = { at, pull: x };
      hold(at, x);
    } else if (s.held) {
      // Pulled past its reach: it slips free from as far as it would go.
      release(s.held.at, Math.sign(x) * reach);
    } else if (crossed) {
      // A pointer too quick to be seen on the line still plucks it on the way across.
      release(at, Math.sign(x) * reach * 0.8);
    }
  };
  const onLeave = () => {
    const s = state.current;
    s.lastX = null;
    if (s.held) release(s.held.at, s.held.pull);
  };

  // Drawn in from the top, once, when a good part of it is on screen.
  const [arrived, setArrived] = useState(!drawIn);
  useEffect(() => {
    const el = box.current;
    if (!drawIn || !el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setArrived(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setArrived(true);
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [drawIn]);

  return (
    <div
      ref={box}
      aria-hidden="true"
      data-pluck-line=""
      data-in={arrived ? '' : undefined}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      // Wide enough to catch a pointer coming from either side.
      className={cn('group/line relative mx-auto w-[min(180px,60%)] touch-pan-y', className)}
    >
      {/* Uncovered from the top down as it is drawn in; wide of the line on both sides, so a plucked line is never cut. */}
      <svg
        className="pointer-events-none absolute top-0 left-1/2 h-full w-px overflow-visible transition-[clip-path] duration-[1400ms] ease-[cubic-bezier(0.3,0,0.2,1)] [clip-path:inset(0_-200px_100%_-200px)] group-data-[in]/line:[clip-path:inset(0_-200px_0_-200px)] motion-reduce:transition-none motion-reduce:[clip-path:none]"
        focusable="false"
      >
        <path ref={path} fill="none" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {/* Fades the line out towards both ends, whatever shape it is in. */}
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,var(--background)_0%,transparent_32%,transparent_68%,var(--background)_100%)]" />
    </div>
  );
}

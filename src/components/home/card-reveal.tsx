import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from 'react';

import CipherReveal from '@/components/react-bits/cipher-reveal';
import GlyphLottery from '@/components/react-bits/glyph-lottery';
import SignalType from '@/components/react-bits/signal-type';
import StaggeredText from '@/components/react-bits/staggered-text';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/** How a project thumbnail enters when its card scrolls into view. */
export type CardReveal = 'none' | 'fade-up' | 'clip' | 'blur-scale' | 'pixelate';
export const CARD_REVEALS = ['none', 'fade-up', 'clip', 'blur-scale', 'pixelate'] as const satisfies readonly CardReveal[];

/** How short text (project captions, list titles) enters with its card. */
export type TextReveal = 'none' | 'cipher' | 'stagger' | 'lottery' | 'signal';
export const TEXT_REVEALS = ['none', 'cipher', 'stagger', 'lottery', 'signal'] as const satisfies readonly TextReveal[];

const EASE_OUT = 'cubic-bezier(.2,.7,.2,1)';
const EASE_IN_OUT = 'cubic-bezier(.7,0,.2,1)';

/* ------------------------------------------------------------------ */
/* Reduced motion                                                      */
/* ------------------------------------------------------------------ */

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

const subscribeReduced = (notify: () => void) => {
  const media = window.matchMedia(REDUCED_QUERY);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

/* ------------------------------------------------------------------ */
/* Reveal group: one IntersectionObserver, staggered by card index     */
/* ------------------------------------------------------------------ */

type Group = { observe: (el: Element, index: number, show: () => void) => () => void; dispose: () => void };

function createGroup(stagger: number, initialDelay: number, rootMargin: string): Group {
  const items = new Map<Element, { index: number; show: () => void }>();
  const timers = new Set<number>();
  let observer: IntersectionObserver | null = null;
  /** Earliest time the next card may start, so cards entering together go one after another. */
  let nextAt = performance.now() + initialDelay;

  const onEntries: IntersectionObserverCallback = (entries) => {
    const now = performance.now();
    entries
      .filter((e) => e.isIntersecting && items.has(e.target))
      .map((e) => ({ el: e.target, item: items.get(e.target)! }))
      .sort((a, b) => a.item.index - b.item.index)
      .forEach(({ el, item }) => {
        items.delete(el);
        observer?.unobserve(el);
        const at = Math.max(now, nextAt);
        nextAt = at + stagger;
        const id = window.setTimeout(() => {
          timers.delete(id);
          item.show();
        }, at - now);
        timers.add(id);
      });
  };

  return {
    observe(el, index, show) {
      observer ??= new IntersectionObserver(onEntries, { threshold: 0.15, rootMargin });
      items.set(el, { index, show });
      observer.observe(el);
      return () => {
        items.delete(el);
        observer?.unobserve(el);
      };
    },
    dispose() {
      observer?.disconnect();
      observer = null;
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    },
  };
}

const RevealGroupContext = createContext<Group | null>(null);

/**
 * Wrap a set of cards. Cards that scroll into view together are revealed in index order,
 * `stagger` ms apart; a card that arrives alone starts straight away. Each card is revealed once.
 */
export function RevealGroup({
  children,
  stagger = 120,
  initialDelay = 0,
  rootMargin = '0px 0px -6% 0px',
}: {
  children: ReactNode;
  /** Milliseconds between cards that enter together. */
  stagger?: number;
  /** Milliseconds to wait after mount before the first card (lets a headline intro lead). */
  initialDelay?: number;
  rootMargin?: string;
}) {
  const [group] = useState(() => createGroup(stagger, initialDelay, rootMargin));
  useEffect(() => () => group.dispose(), [group]);
  return <RevealGroupContext.Provider value={group}>{children}</RevealGroupContext.Provider>;
}

/**
 * `[ref, shown]`: attach `ref` to the card; `shown` flips to true once, when it scrolls into view.
 * With `enabled` false or reduced motion it is true from the first render (nothing is hidden).
 */
export function useReveal<T extends Element>(index: number, enabled = true) {
  const group = useContext(RevealGroupContext);
  const reduced = usePrefersReducedMotion();
  const ref = useRef<T>(null);
  // No IntersectionObserver (very old browsers): show everything from the start.
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === 'undefined');
  const active = enabled && !reduced && !seen;

  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    const show = () => setSeen(true);
    if (group) return group.observe(el, index, show);
    const solo = createGroup(0, 0, '0px 0px -6% 0px');
    solo.observe(el, index, show);
    return () => solo.dispose();
  }, [active, group, index]);

  return [ref, seen || !enabled || reduced] as const;
}

/* ------------------------------------------------------------------ */
/* Pixelate: the image resolves from big blocks to full detail         */
/* ------------------------------------------------------------------ */

/** Block size in px and how long each stage holds: coarse stages linger, fine ones pass quickly. */
const PIXEL_STEPS = [
  [56, 150],
  [40, 140],
  [28, 130],
  [18, 110],
  [11, 100],
  [6, 90],
  [3, 80],
] as const;

/** 2D canvas over an image that redraws it in shrinking blocks, then fades away. One-shot, no WebGL. */
function PixelResolve({ src, play, onDone }: { src: string; play: boolean; onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      doneRef.current();
      return;
    }
    let cancelled = false;
    let timer = 0;
    const image = new Image();
    const scratch = document.createElement('canvas');
    const scratchCtx = scratch.getContext('2d');

    const draw = (block: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      if (!scratchCtx || !image.naturalWidth) return;
      // object-fit: cover
      const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
      const sw = w / scale;
      const sh = h / scale;
      const sx = (image.naturalWidth - sw) / 2;
      const sy = (image.naturalHeight - sh) / 2;
      const cols = Math.max(1, Math.ceil(w / block));
      const rows = Math.max(1, Math.ceil(h / block));
      scratch.width = cols;
      scratch.height = rows;
      scratchCtx.imageSmoothingEnabled = true;
      scratchCtx.drawImage(image, sx, sy, sw, sh, 0, 0, cols, rows);
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(scratch, 0, 0, cols, rows, 0, 0, cols * block, rows * block);
    };

    let step = 0;
    const run = () => {
      if (cancelled) return;
      if (step >= PIXEL_STEPS.length) {
        canvas.style.opacity = '0';
        timer = window.setTimeout(() => !cancelled && doneRef.current(), 220);
        return;
      }
      const [block, hold] = PIXEL_STEPS[step];
      draw(block);
      step += 1;
      timer = window.setTimeout(run, hold);
    };
    const start = () => {
      if (cancelled) return;
      draw(PIXEL_STEPS[0][0]); // coarse first frame, so the sharp image never shows early
      if (play) run();
    };
    image.onload = start;
    image.onerror = () => !cancelled && doneRef.current();
    image.src = src;
    if (image.complete && image.naturalWidth) start();

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      image.onload = null;
      image.onerror = null;
    };
  }, [src, play]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 size-full"
      style={{ transition: 'opacity 200ms linear' }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Thumbnail frame                                                     */
/* ------------------------------------------------------------------ */

function frameStyle(reveal: CardReveal, shown: boolean): CSSProperties | undefined {
  switch (reveal) {
    case 'fade-up':
      return {
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translate3d(0, 28px, 0)',
        transition: `opacity 700ms ${EASE_OUT}, transform 900ms ${EASE_OUT}`,
      };
    case 'clip':
      return {
        clipPath: shown ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
        transition: `clip-path 950ms ${EASE_IN_OUT}`,
      };
    case 'blur-scale':
      return {
        opacity: shown ? 1 : 0,
        filter: shown ? 'blur(0px)' : 'blur(18px)',
        transform: shown ? 'none' : 'scale(1.045)',
        transition: `opacity 600ms ${EASE_OUT}, filter 900ms ${EASE_OUT}, transform 1100ms ${EASE_OUT}`,
      };
    case 'pixelate':
      return { opacity: shown ? 1 : 0, transition: 'opacity 260ms linear' };
    default:
      return undefined;
  }
}

/**
 * Thumbnail wrapper that plays one of the reveal styles when `shown` turns true.
 * `image` is only needed for 'pixelate' (covers without an image fall back to a fade).
 */
export function RevealFrame({
  reveal,
  shown,
  image,
  className,
  style,
  children,
}: {
  reveal: CardReveal;
  shown: boolean;
  image?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const reduced = usePrefersReducedMotion();
  const effective: CardReveal = reduced ? 'none' : reveal === 'pixelate' && !image ? 'fade-up' : reveal;
  const [pixelDone, setPixelDone] = useState(false);

  return (
    <div className={className} style={{ ...style, ...frameStyle(effective, shown) }}>
      {effective === 'clip' ? (
        // The image settles from a slight zoom while the wipe opens.
        <div
          className="absolute inset-0"
          style={{
            transform: shown ? 'none' : 'scale(1.12)',
            transition: `transform 1300ms ${EASE_OUT}`,
          }}
        >
          {children}
        </div>
      ) : (
        children
      )}
      {effective === 'pixelate' && image && !pixelDone && (
        <PixelResolve src={image} play={shown} onDone={() => setPixelDone(true)} />
      )}
    </div>
  );
}

/** Fade + small rise for the text beside or below a thumbnail. */
export function revealTextStyle(shown: boolean, animate: boolean, delayMs = 0): CSSProperties | undefined {
  if (!animate) return undefined;
  return {
    opacity: shown ? 1 : 0,
    transform: shown ? 'none' : 'translate3d(0, 8px, 0)',
    transition: `opacity 500ms ${EASE_OUT} ${delayMs}ms, transform 600ms ${EASE_OUT} ${delayMs}ms`,
  };
}

/* ------------------------------------------------------------------ */
/* Short text reveal (captions, list titles)                           */
/* ------------------------------------------------------------------ */

const INHERIT_TYPE: CSSProperties = {
  fontSize: 'inherit',
  fontWeight: 'inherit',
  letterSpacing: 'inherit',
  lineHeight: 'inherit',
};

/**
 * One short line that plays a headline-style intro once `shown` is true.
 * Until then the real text is in the DOM but transparent, so screen readers always get it
 * and the layout does not move when the effect mounts.
 */
export function RevealText({
  text,
  effect,
  shown,
  duration = 0.9,
  lineHeight = 1.43,
  className,
}: {
  text: string;
  effect: TextReveal;
  shown: boolean;
  /** Seconds for the whole line. */
  duration?: number;
  /** Unitless line height of the surrounding text (text-sm = 1.43); the reel effect needs the number. */
  lineHeight?: number;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  if (reduced || effect === 'none') return <span className={className}>{text}</span>;
  if (!shown) return <span className={cn('opacity-0', className)}>{text}</span>;

  switch (effect) {
    case 'cipher':
      return (
        <CipherReveal
          text={text}
          align="left"
          trigger="mount"
          hover="none"
          duration={duration}
          scramble={Math.min(0.35, duration * 0.45)}
          className={className}
          style={INHERIT_TYPE}
        />
      );
    case 'lottery':
      return (
        <GlyphLottery
          text={text}
          align="left"
          trigger="mount"
          duration={duration * 0.35}
          stagger={(duration * 0.65) / Math.max(text.length, 1)}
          bounce={0.2}
          blur={0.4}
          flash={0}
          flickable={false}
          clickToSpin={false}
          lineHeight={lineHeight}
          className={className}
          style={{ ...INHERIT_TYPE, lineHeight, userSelect: 'auto', WebkitUserSelect: 'auto' }}
        />
      );
    case 'signal':
      return (
        <SignalType
          text={text}
          trigger="mount"
          order="start"
          unlit="none"
          glow={0}
          flash={0.4}
          flickers={1}
          speed={1.4}
          delay={0}
          stagger={(duration * 0.6) / Math.max(text.length, 1)}
          interference={0}
          instability={0}
          clickCycle={false}
          className={className}
        />
      );
    case 'stagger':
      return (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden className={className}>
            <StaggeredText
              as="span"
              text={text}
              segmentBy="chars"
              className="inline-flex!"
              delay={(duration * 550) / Math.max(text.length, 1)}
              duration={0.45}
              easing={[0.2, 0.7, 0.2, 1]}
              from={{ opacity: 0, y: 6, filter: 'blur(4px)' }}
              to={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            />
          </span>
        </>
      );
  }
}

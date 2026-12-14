import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Undo2, X } from 'lucide-react';

import { cn } from '@/lib/utils';
import { wipeNow } from '@/components/site/page-wipe';

/**
 * What the follower does over an element. Set with `data-cursor` on the element (or an ancestor):
 * - `dot`: the small dot, as over plain page. The default, buttons included.
 * - `arrow`: a circle with an arrow pointing up and to the right, for a link that takes you
 *   somewhere. The default over links; large over a picture or a card, smaller over a text link.
 * - `close`: a circle with a cross, where a click closes (the ground round an open project or its
 *   details).
 * - `left`, `right`: a circle with an arrow pointing that way, where a click steps to the previous or
 *   the next of a set (the halves of a row of pictures). Over a picture, or on an element that also
 *   has `data-cursor-solid`, a sign is a solid circle.
 * - `back`: a circle with a returning arrow, where a click steps back out to where you came from.
 * - `none`: hidden. The default over frames, which swallow pointer events.
 */
export type CursorMode = 'dot' | 'arrow' | 'close' | 'left' | 'right' | 'back' | 'none';

/** The modes that are a small circle with a sign in it. They stay round and upright. */
const SIGNS: CursorMode[] = ['close', 'left', 'right', 'back'];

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
  /**
   * A character for the dot to be while it is at a home marked `data-cursor-home="avatar"` (the
   * landing page's headline has Justin's bot avatar there). The follower then draws it: at home it
   * is the avatar; leaving, the avatar shrinks into the dot as it flies to the pointer; when its
   * home comes back into view the dot goes out where it is and the avatar slides out at its place,
   * from behind whatever stands to its left (the last letter of the headline). Give the same
   * element the home shows, filling its box.
   */
  avatar?: ReactNode;
  className?: string;
};

const DOT = 12;
/** An avatar's body against the box it is drawn in: how wide it is, and how far above the middle it rides. */
const AVATAR_BODY = 0.8;
const AVATAR_LIFT = 0.17;
/** How long the dot takes to go out where it is when its avatar comes back at home (ms). */
const FADE = 300;
/** How long the avatar takes to slide out into its home (ms). */
const SLIDE = 650;
/** How long an avatar's home must have stood still before the avatar comes out at it (ms). */
const SETTLE = 140;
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
  // A sign inverts what is under it, which reads well on plain ground; over a picture (or where the
  // element asks, with `data-cursor-solid`) it is a solid circle instead.
  if (SIGNS.includes(mode)) return { mode, size: ARROW_SMALL, solid: marked != null && (marked.hasAttribute('data-cursor-solid') || marked.querySelector('img, video') != null) };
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
 * scrolls past, it flies to the pointer and follows it, returning when the home comes back (with an
 * avatar, the dot goes out and the avatar slides out at its home instead).
 * The real cursor stays, so nothing depends on this. Only for a mouse or trackpad, and not with
 * reduced motion; then the home keeps its own dot. Mount it once, at the top of the app.
 * Interaction reference: the cursor on cuberto.com (seen Dec 3 2026). Their code is not used.
 */
export function CursorFollower({ speed = 13, stretch = 0.5, homeSelector = '[data-cursor-home]', avatar, className }: CursorFollowerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);
  const avatarBoxRef = useRef<HTMLDivElement>(null);
  const avatarSlideRef = useRef<HTMLDivElement>(null);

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
    let acts = false; // the home is the avatar's: this draws the avatar there
    let homeSize = 0;
    let locked = false; // sitting on its home
    let lockedAt = 0;
    let slideAt = -1e9; // when the avatar last began to slide out at its home
    let slideEdge = 0; // how far left of the home's middle the edge it comes out from is
    let stoodKey = ''; // where an avatar's home last was on the page
    let stoodAt = 0; // since when it has been there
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
        const kind = home?.getAttribute('data-cursor-home');
        // An avatar's home, with an avatar to draw: this takes the part. Without one, or marked "keep",
        // the home draws itself and the dot only comes and goes from it.
        acts = kind === 'avatar' && avatarRef.current != null;
        keeps = kind === 'keep' || (kind === 'avatar' && !acts);
        if (home && !keeps) home.dataset.cursorTaken = '';
      }
      if (!home) return null;
      const box = home.getBoundingClientRect();
      if (box.width === 0 || box.bottom <= 0 || box.top >= window.innerHeight) return null;
      const cx = box.left + box.width / 2;
      const cy = Math.min(window.innerHeight - 1, Math.max(0, box.top + box.height / 2));
      // What is on top there, leaving out this follower's own layers (the avatar takes clicks while at home).
      const top = document
        .elementsFromPoint(Math.min(window.innerWidth - 1, Math.max(0, cx)), cy)
        .find((node) => !el.contains(node) && !avatarRef.current?.contains(node));
      // Something else is on top of that part of the page (an overlay): the dot is not at home.
      if (top && !home.closest('section, header, main, body')?.contains(top)) return null;
      return box;
    };

    const draw = (now: number) => {
      const dt = Math.min(64, now - last || 16);
      last = now;
      let box = homeBox();
      if (box && acts && !locked) {
        // An avatar does not fly home. Once its place is in view and has stopped moving (the headline
        // rises on load), the dot goes out where it is and the avatar slides out at its place.
        const key = `${Math.round(box.left + window.scrollX)},${Math.round(box.top + window.scrollY)},${Math.round(box.width)}`;
        // A home marked `data-cursor-wait` is not ready for its avatar yet (its headline is still arriving).
        // Nor while a page wipe's guide is still on its way there: it hands the place over once it stands on it.
        if (key !== stoodKey || home?.hasAttribute('data-cursor-wait') || (wipeNow.active && !wipeNow.arrived)) {
          stoodKey = key;
          stoodAt = now;
        }
        const middle = box.top + box.height / 2;
        const inView = middle > 0 && middle < window.innerHeight;
        if (inView && now - stoodAt >= SETTLE) {
          locked = true;
          lockedAt = now;
          placed = true;
          x = box.left + box.width / 2;
          y = middle;
          const gap = home ? parseFloat(getComputedStyle(home).marginLeft) || 0 : 0;
          slideAt = now;
          slideEdge = box.width / 2 + gap;
          // A page wipe's guide is already standing on the spot: it simply hands over, with no slide out of the R.
          if (!wipeNow.active) {
            avatarSlideRef.current?.animate([{ transform: `translate3d(${(-box.width - gap).toFixed(1)}px, 0, 0)` }, { transform: 'none' }], {
              duration: SLIDE,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            });
          }
          if (home) home.dataset.cursorLanded = '';
          awakeUntil = Math.max(awakeUntil, now + SLIDE + 80);
        } else {
          if (inView) awakeUntil = Math.max(awakeUntil, now + SETTLE + 60);
          box = null;
        }
      }
      // What is under the pointer can change without it moving (the page scrolls, a sheet closes).
      if (seen && inside) {
        const under = document.elementsFromPoint(px, py).find((node) => !el.contains(node) && !avatarRef.current?.contains(node));
        if (under) over = read(under);
      }
      let tx = px;
      let ty = py;
      let size = over.size;
      let mode: 'home' | CursorMode = over.mode;
      if (box) {
        tx = box.left + box.width / 2;
        ty = box.top + box.height / 2;
        homeSize = box.width;
        // As the avatar, the dot under it is the size of the avatar's body, not of its box.
        size = acts ? box.width * AVATAR_BODY : box.width;
        mode = 'home';
      } else {
        locked = false;
        if (home) delete home.dataset.cursorLanded;
      }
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
        if (box && Math.hypot(tx - x, ty - y) < 1.5) {
          locked = true;
          lockedAt = now;
        }
      }
      const v = locked ? 0 : Math.hypot(x - before.x, y - before.y) / dt; // px per ms
      if (v > 0.02) angle = Math.atan2(y - before.y, x - before.x);
      // Stretch along the path with speed; the arrow circle stays round so its icon stays upright.
      const sign = mode === 'arrow' || SIGNS.includes(mode as CursorMode);
      const want = sign ? 0 : Math.min(0.55, v * 0.22) * stretch * 2;
      squash += (want - squash) * Math.min(1, dt / 90);
      const turn = sign || squash < 0.004 ? 0 : angle;
      const here = acts && mode === 'home';
      // The avatar has just come back at its home: the dot is going out where it was, and stays
      // there, as it was, until it is out.
      const going = here && now - lockedAt < FADE;
      if (!going) {
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${turn.toFixed(3)}rad) scale(${(1 + squash).toFixed(3)}, ${(1 - squash * 0.45).toFixed(3)})`;
        el.dataset.mode = mode;
        body.style.width = body.style.height = `${size.toFixed(1)}px`;
      }
      el.toggleAttribute('data-on', shown && !going && !(keeps && locked));
      el.toggleAttribute('data-solid', mode !== 'home' && over.solid);
      const face = avatarRef.current;
      const faceBox = avatarBoxRef.current;
      if (face && faceBox) {
        const sliding = here && now - slideAt < SLIDE;
        // Away from home the avatar is the dot's face: it leaves with the dot, shrinking until its
        // body is the dot, and is gone. At home it stands on the page, and comes out from behind
        // what is to its left: cut off at that edge while it slides.
        face.style.transform = here ? `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)` : el.style.transform;
        face.style.clipPath = sliding ? `inset(-4000px -4000px -4000px ${(-slideEdge).toFixed(1)}px)` : '';
        face.toggleAttribute('data-slide', sliding);
        face.toggleAttribute('data-on', here && shown);
        face.toggleAttribute('data-home', here && locked);
        if (!here) avatarSlideRef.current?.getAnimations().forEach((animation) => animation.cancel());
        if (homeSize) {
          faceBox.style.width = faceBox.style.height = `${homeSize.toFixed(1)}px`;
          faceBox.style.scale = here ? '1' : (Math.max(size, DOT) / (homeSize * AVATAR_BODY)).toFixed(3);
        }
        // Under the avatar the dot waits, unseen, where the avatar's body is: when the avatar leaves
        // it shrinks into that dot.
        if (!going) body.style.marginTop = here ? `${(-homeSize * AVATAR_LIFT).toFixed(1)}px` : '0px';
        body.toggleAttribute('data-away', here && !going);
      }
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
      if (home) {
        delete home.dataset.cursorTaken;
        delete home.dataset.cursorLanded;
      }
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
    <>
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
            'transition-[width,height,background-color,scale,margin-top] duration-[420ms] ease-[cubic-bezier(0.3,0.9,0.3,1)]',
            // Solid, it wears a faint light ring, so it still shows on a dark picture.
            'group-data-[solid]:bg-[#17140f] group-data-[solid]:shadow-[0_0_0_1.5px_rgb(255_255_255/0.5)] data-[away]:invisible',
            // A press squeezes it a little.
            'group-data-[down]:scale-90',
          )}
        >
          {/* Black on the inverting circle (it shows as the page behind), white on the solid one. */}
          <ArrowUpRight
            className="absolute size-[44%] scale-50 text-black opacity-0 transition-[opacity,scale] duration-300 group-data-[mode=arrow]:scale-100 group-data-[mode=arrow]:opacity-100 group-data-[solid]:text-white"
            strokeWidth={1.75}
          />
          <X
            className="absolute size-[40%] scale-50 text-black opacity-0 transition-[opacity,scale] duration-300 group-data-[mode=close]:scale-100 group-data-[mode=close]:opacity-100 group-data-[solid]:text-white"
            strokeWidth={1.75}
          />
          <ArrowLeft
            className="absolute size-[42%] scale-50 text-black opacity-0 transition-[opacity,scale] duration-300 group-data-[mode=left]:scale-100 group-data-[mode=left]:opacity-100 group-data-[solid]:text-white"
            strokeWidth={1.75}
          />
          <ArrowRight
            className="absolute size-[42%] scale-50 text-black opacity-0 transition-[opacity,scale] duration-300 group-data-[mode=right]:scale-100 group-data-[mode=right]:opacity-100 group-data-[solid]:text-white"
            strokeWidth={1.75}
          />
          <Undo2
            className="absolute size-[40%] scale-50 text-black opacity-0 transition-[opacity,scale] duration-300 group-data-[mode=back]:scale-100 group-data-[mode=back]:opacity-100 group-data-[solid]:text-white"
            strokeWidth={1.75}
          />
        </div>
      </div>
      {/* The avatar, on its own layer over the dot: drawn as it is, not through the dot's inverting blend. */}
      {avatar ? (
        <div
          ref={avatarRef}
          aria-hidden="true"
          data-cursor-avatar=""
          className="group/face pointer-events-none fixed top-0 left-0 z-[101] opacity-0 transition-opacity duration-300 will-change-transform data-[home]:pointer-events-auto data-[on]:opacity-100 data-[slide]:transition-none"
        >
          {/* Slides the avatar out into its home; the layer above cuts it off at the edge it comes from. */}
          <div ref={avatarSlideRef} className="absolute top-0 left-0">
            <div
              ref={avatarBoxRef}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-[scale] duration-[420ms] ease-[cubic-bezier(0.3,0.9,0.3,1)] group-data-[slide]/face:transition-none"
            >
              {avatar}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

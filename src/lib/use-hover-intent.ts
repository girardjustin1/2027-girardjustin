import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';

export type HoverIntentOptions = {
  /** How long the pointer has to stay on an item before it counts as hovered (ms). */
  wait?: number;
  /** How long after the pointer leaves before nothing is hovered (ms). */
  leave?: number;
  /** A pointer moving faster than this (px per ms) is passing through, not arriving. */
  rush?: number;
};

/**
 * Hover with intent, for a row of items that move when one is hovered. An item becomes the hovered
 * one only after the pointer has stayed on it for a moment and slowed down, and the row lets go a
 * moment after the pointer leaves. So a pointer rushing across the row, or crossing the gap between
 * two items, changes nothing. Touch is ignored: there is no hover on a touch screen.
 */
export function useHoverIntent({ wait = 110, leave = 180, rush = 0.45 }: HoverIntentOptions = {}) {
  const [hovered, setHovered] = useState<number | null>(null);
  const intent = useRef({ timer: 0 as ReturnType<typeof setTimeout> | 0, target: null as number | null, x: 0, y: 0, at: 0, speed: 0 });

  const drop = useCallback(() => {
    clearTimeout(intent.current.timer);
    intent.current.timer = 0;
  }, []);
  useEffect(() => drop, [drop]);

  const aim = useCallback(
    (index: number | null, after: number) => {
      const it = intent.current;
      if (it.timer && it.target === index) return;
      clearTimeout(it.timer);
      it.target = index;
      const fire = () => {
        // Still moving fast over an item: look again shortly.
        if (index != null && performance.now() - it.at < 60 && it.speed > rush) {
          it.timer = setTimeout(fire, 70);
          return;
        }
        it.timer = 0;
        setHovered(index);
      };
      it.timer = setTimeout(fire, after);
    },
    [rush],
  );

  /** For `onPointerEnter` and `onPointerMove` of item `index`: notes the pointer's speed and asks for the item. */
  const over = (index: number, e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const it = intent.current;
    const now = performance.now();
    const dt = now - it.at;
    it.speed = dt > 0 && dt < 120 ? Math.hypot(e.clientX - it.x, e.clientY - it.y) / dt : 0;
    it.x = e.clientX;
    it.y = e.clientY;
    it.at = now;
    if (hovered === index) drop();
    else aim(index, wait);
  };

  /** For `onPointerLeave`. */
  const out = (e: PointerEvent) => {
    if (e.pointerType !== 'touch') aim(null, leave);
  };

  /** Sets the hovered item at once (keyboard focus, or `null` to clear). */
  const set = useCallback(
    (index: number | null) => {
      drop();
      setHovered(index);
    },
    [drop],
  );

  /** Lets go of an item if it is the hovered one (blur). */
  const release = useCallback((index: number) => setHovered((now) => (now === index ? null : now)), []);

  return { hovered, over, out, set, release };
}

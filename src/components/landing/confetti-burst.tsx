import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

import CelebrationCursor, { type CelebrationCursorHandle } from '@/components/react-bits/celebration-cursor';

/** Where one burst starts, in pixels from the window's top left, and where it is aimed (degrees; -90 is straight up). */
export type ConfettiShot = { x: number; y: number; angle?: number };

export type ConfettiBurstProps = {
  /** The bursts, fired a beat apart in this order. Read once, when the confetti appears. */
  shots: ConfettiShot[];
  /** Paper colours. */
  colors?: string[];
  /** Pieces in each burst. Default 70. */
  count?: number;
  /** Seconds a piece lasts. Default 5. */
  life?: number;
  /** Called when every piece has gone: the moment to take this off the page. */
  onDone?: () => void;
};

/**
 * Paper confetti over the whole window, fired once from the given points; it flutters down and is
 * gone. It lies over the page without taking the pointer, and is hidden from screen readers. Put it
 * on the page when there is something to celebrate and take it off at `onDone`, so nothing is drawn
 * the rest of the time. With reduced motion nothing is fired.
 * The paper is React Bits Pro's Celebration Cursor, with its trail and its clicks turned off.
 */
export function ConfettiBurst({ shots, colors, count = 70, life = 5, onDone }: ConfettiBurstProps) {
  const paper = useRef<CelebrationCursorHandle>(null);
  const first = useRef(shots);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    // The paper's canvas is set up in its own effect, which has run by now (a child's run first).
    const timers = first.current.map((shot, i) => window.setTimeout(() => paper.current?.burst(shot.x, shot.y, shot.angle ?? -90), i * 110));
    timers.push(window.setTimeout(() => done.current?.(), (life + 0.6) * 1000));
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [life]);

  return createPortal(
    <div aria-hidden="true" data-confetti-burst="" className="pointer-events-none fixed inset-0 z-[80]">
      <CelebrationCursor ref={paper} colors={colors} shapes={['rect', 'square', 'circle']} size={13} intro={false} density={0} interactive={false} burstCount={count} burstPower={0.85} burstSpread={80} life={life} className="min-h-0" />
    </div>,
    document.body,
  );
}

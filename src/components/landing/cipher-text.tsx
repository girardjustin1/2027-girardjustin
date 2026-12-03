import { useEffect, useState } from 'react';

import CipherReveal from '@/components/react-bits/cipher-reveal';
import { cn } from '@/lib/utils';

export type CipherTextProps = {
  text: string;
  /**
   * When to decipher. Left out: by itself, the first time the text is well in view. Given: it waits,
   * unseen but holding its place, while this is false, and begins when it turns true (after `delay`).
   */
  start?: boolean;
  /** With `start`: how long after it turns true to begin, in ms. */
  delay?: number;
  /** Seconds the whole text takes. By default it follows the length of the text. */
  duration?: number;
  className?: string;
};

/**
 * Text that arrives the way the landing page's headline does: its letters come in from left to
 * right as a flicker of other letters that settles into the words. It takes the typeface, size,
 * weight, line height and alignment of where it is put. Screen readers get the plain text, once;
 * the flickering copy is hidden from them. With reduced motion the text is simply there.
 * Built on the React Bits `CipherReveal`.
 * Not on the landing page since Dec 3 2026: with many of these on a page the scrolling slowed, so
 * only the header's headline deciphers (Justin). Kept for a single line somewhere, never for a section.
 */
export function CipherText({ text, start, delay = 0, duration, className }: CipherTextProps) {
  const [begun, setBegun] = useState(start === undefined);
  useEffect(() => {
    if (!start) return;
    const id = window.setTimeout(() => setBegun(true), delay);
    return () => window.clearTimeout(id);
  }, [start, delay]);
  const time = duration ?? Math.min(2.2, Math.max(0.8, 0.7 + text.length * 0.011));
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" data-cipher-text="">
        {begun ? (
          <CipherReveal
            text={text}
            as="span"
            fontSize="inherit"
            letterSpacing="inherit"
            trigger={start === undefined ? 'view' : 'mount'}
            from="blank"
            order="left"
            duration={time}
            scramble={0.4}
            rate={18}
            scrambleOpacity={0.5}
            hover="none"
            className={className}
            // The effect sets its own weight, line height and alignment; here they follow the place it is in.
            style={{ fontWeight: 'inherit', lineHeight: 'inherit', textAlign: 'inherit' }}
          />
        ) : (
          // Not begun: the words hold their place, unseen.
          <span className={cn('invisible inline-block max-w-full', className)}>{text}</span>
        )}
      </span>
    </>
  );
}

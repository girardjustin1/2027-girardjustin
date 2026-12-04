import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';

import { cn } from '@/lib/utils';

export type CascadeTextProps = {
  text: string;
  /** Ms between one word beginning to appear and the next. Default 45. */
  step?: number;
  /** Ms before the first word begins, once the text is in view. Default 0. */
  delay?: number;
  className?: string;
};

/**
 * Text that fades in word by word, left to right and line by line, the first time it is well in
 * view: each word comes up a little as it appears. Only opacity and place change, so nothing is
 * laid out again and it costs next to nothing (unlike deciphering letters). The words stay real
 * text, in order, for screen readers and for selecting. With reduced motion it is simply there.
 * Takes the typeface, size and alignment of where it is put.
 */
export function CascadeText({ text, step = 45, delay = 0, className }: CascadeTextProps) {
  const box = useRef<HTMLSpanElement>(null);
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setArrived(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setArrived(true);
      },
      // Once a good part of it is on screen, and clear of the bottom edge.
      { threshold: 0.35, rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const words = text.trim().split(/\s+/);
  return (
    <span ref={box} data-cascade="" data-in={arrived ? '' : undefined} className={cn('group/cascade block', className)}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span
            className="inline-block translate-y-[0.3em] opacity-0 transition-[opacity,translate] duration-700 ease-out [transition-delay:var(--d)] group-data-[in]/cascade:translate-y-0 group-data-[in]/cascade:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none"
            style={{ '--d': `${delay + i * step}ms` } as CSSProperties}
          >
            {word}
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </span>
  );
}

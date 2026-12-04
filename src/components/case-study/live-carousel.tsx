import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Lock, Maximize2, X } from 'lucide-react';

import { cn } from '@/lib/utils';

import { LiveFrame, type LiveTab } from './live-frame';

/** Plain DOM browser chrome: three dots and an address pill. No tabs. */
export function BrowserFrame({
  url,
  aspect = 1.6,
  children,
  className,
}: {
  url: string;
  aspect?: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-line-strong/70 bg-muted p-1.5 shadow-[0_2px_6px_rgba(12,10,8,0.05),0_24px_60px_rgba(12,10,8,0.11)]',
        className,
      )}
    >
      <div className="flex h-9 items-center gap-3 px-2.5">
        <span className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-line-strong" />
          <i className="size-2.5 rounded-full bg-line-strong" />
          <i className="size-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="flex h-6 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-md bg-surface-strong px-3 text-xs text-muted-foreground">
          <Lock aria-hidden className="size-3 shrink-0 opacity-60" />
          <span className="truncate">{url}</span>
        </span>
        <span className="w-10" />
      </div>
      <div className="relative overflow-hidden rounded-xl bg-white" style={{ aspectRatio: `${aspect}` }}>
        {children}
      </div>
    </div>
  );
}

const roundBtn =
  'flex size-9 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted disabled:opacity-35';

/**
 * Carousel of live screens (prototype routes or Storybook stories), one large slide at a time.
 * Bleeds off the right edge on wide screens so the next slide peeks in. Only the current slide and
 * its neighbours load. "Expand" opens the current slide near full screen.
 */
export function LiveCarousel({
  slides,
  aspect = 1.6,
  designWidth = 1280,
  caption,
}: {
  slides: LiveTab[];
  aspect?: number;
  designWidth?: number;
  caption?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [wrapW, setWrapW] = useState(0);
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  // Frames load only once the carousel is near the viewport, so a page with several carousels
  // does not start a dozen iframes at once.
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWrapW(e.contentRect.width));
    ro.observe(el);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const go = useCallback(
    (next: number) => setIndex(Math.max(0, Math.min(slides.length - 1, next))),
    [slides.length],
  );

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
      if (e.key === 'ArrowRight') go(index + 1);
      if (e.key === 'ArrowLeft') go(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded, index, go]);

  const gap = 24;
  const peek = wrapW > 900 ? 96 : 28;
  const slideW = Math.max(240, Math.min(1240, wrapW - peek));
  const current = slides[index];

  return (
    <figure className="flex flex-col gap-4">
      {/* Bleeds to the right viewport edge at >=1100px (page container is 1100px wide). */}
      <div
        ref={wrapRef}
        // clip, not hidden: a hidden box can still be scrolled sideways when a page inside a
        // neighbouring slide takes focus, which pushed the active slide out of view.
        className="overflow-clip py-6 min-[1100px]:w-[calc(100%+(100vw-1100px)/2+88px)]"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(index + 1);
          if (e.key === 'ArrowLeft') go(index - 1);
        }}
      >
        <div
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ gap, transform: `translateX(${-index * (slideW + gap)}px)` }}
        >
          {slides.map((s, i) => {
            const near = Math.abs(i - index) <= 1;
            const active = i === index;
            return (
              <div
                key={s.src}
                className={cn('relative shrink-0 transition-opacity duration-500', !active && 'opacity-45')}
                style={{ width: slideW }}
                aria-hidden={!active}
              >
                <BrowserFrame url={s.url} aspect={aspect}>
                  {near && seen && wrapW > 0 ? (
                    <LiveFrame src={s.src} title={s.title} designWidth={s.designWidth ?? designWidth} />
                  ) : null}
                </BrowserFrame>
                {!active && (
                  <button
                    type="button"
                    aria-label={`Show ${s.title}`}
                    tabIndex={-1}
                    onClick={() => go(i)}
                    className="absolute inset-0 cursor-pointer"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <div className="flex items-center gap-2">
          <button type="button" className={roundBtn} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous screen">
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            className={roundBtn}
            onClick={() => go(index + 1)}
            disabled={index === slides.length - 1}
            aria-label="Next screen"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
        <p className="min-w-0 flex-1 text-sm" aria-live="polite">
          <span className="font-mono text-xs text-muted-foreground">
            {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
          <span className="ml-3 text-foreground">{current.title}</span>
        </p>
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="flex items-center gap-2 rounded-full border border-border px-3.5 py-2 font-mono text-xs tracking-wide text-foreground uppercase transition-colors hover:bg-muted"
        >
          <Maximize2 className="size-3.5" />
          Expand
        </button>
      </div>
      {caption && <figcaption className="text-sm text-muted-foreground">{caption}</figcaption>}

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[100] flex flex-col bg-black/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div className="mb-3 flex items-center gap-3 text-white">
            <button type="button" className={cn(roundBtn, 'border-white/25 bg-white/10 text-white hover:bg-white/20')} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous screen">
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              className={cn(roundBtn, 'border-white/25 bg-white/10 text-white hover:bg-white/20')}
              onClick={() => go(index + 1)}
              disabled={index === slides.length - 1}
              aria-label="Next screen"
            >
              <ArrowRight className="size-4" />
            </button>
            <p className="min-w-0 flex-1 truncate text-sm">
              <span className="font-mono text-xs opacity-60">
                {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
              <span className="ml-3">{current.title}</span>
            </p>
            <button
              type="button"
              className={cn(roundBtn, 'border-white/25 bg-white/10 text-white hover:bg-white/20')}
              onClick={() => setExpanded(false)}
              aria-label="Close"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <div className="absolute inset-0 overflow-hidden rounded-xl bg-white">
              {/* Wider layout than the inline slide, so the screen shows close to full size. */}
              <LiveFrame key={current.src} src={current.src} title={current.title} designWidth={Math.max(designWidth, 1440)} />
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}

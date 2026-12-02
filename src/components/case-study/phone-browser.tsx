import { useEffect, useRef, useState } from 'react';
import { ArrowUpFromLine, BookOpen, ChevronLeft, ChevronRight, Copy, Lock, RotateCw } from 'lucide-react';

import { cn } from '@/lib/utils';

import { LiveFrame } from './live-frame';

export type PhoneScreen = {
  /** Label under the phone. */
  title: string;
  /** Domain shown in the address bar. */
  domain: string;
  /** Live page, laid out at phone width. */
  src?: string;
  /** Static screenshot instead of a live page (shown from the top). */
  image?: string;
};

/**
 * A phone running a mobile browser, drawn in code: status bar at the top, the page in the
 * middle, the address bar and toolbar at the bottom. The page starts below the status bar, so a
 * mobile web screen never slides under the camera cut-out the way a full-bleed screenshot does.
 * Sizes use container units, so the frame holds its proportions at any width.
 */
export function PhoneBrowser({ screen, className }: { screen: PhoneScreen; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // Load the live page only when the phone is near the viewport.
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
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
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn('relative w-full [container-type:inline-size]', className)}
      style={{ aspectRatio: '390 / 812' }}
    >
      <div className="absolute inset-0 rounded-[14cqw] bg-neutral-900 p-[2.8cqw] shadow-[0_0_0_0.4cqw_rgb(12_10_8/0.12),0_6cqw_12cqw_-5cqw_rgb(12_10_8/0.35)]">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[11.4cqw] bg-white text-neutral-900">
          {/* Status bar */}
          <div aria-hidden className="relative flex h-[12.5cqw] shrink-0 items-center justify-between px-[7cqw] pt-[1cqw]">
            <span className="font-sans text-[4cqw] leading-none font-semibold">9:41</span>
            <span className="absolute top-[2.6cqw] left-1/2 h-[7.6cqw] w-[26cqw] -translate-x-1/2 rounded-full bg-neutral-900" />
            <span className="flex items-center gap-[1.4cqw]">
              <span className="flex items-end gap-[0.6cqw]">
                {[1.6, 2.4, 3.2, 4].map((h) => (
                  <i key={h} className="w-[0.9cqw] rounded-[0.3cqw] bg-neutral-900" style={{ height: `${h}cqw` }} />
                ))}
              </span>
              <span className="relative ml-[0.6cqw] h-[3.4cqw] w-[6.6cqw] rounded-[1cqw] border-[0.35cqw] border-neutral-900/50 p-[0.4cqw]">
                <i className="block h-full w-[80%] rounded-[0.5cqw] bg-neutral-900" />
              </span>
            </span>
          </div>

          {/* Page */}
          <div className="relative min-h-0 flex-1 bg-white">
            {screen.image ? (
              <img src={screen.image} alt={screen.title} className="absolute inset-0 size-full object-cover object-top" />
            ) : (
              seen && screen.src && <LiveFrame src={screen.src} title={screen.title} designWidth={390} />
            )}
          </div>

          {/* Address bar and toolbar */}
          <div aria-hidden className="shrink-0 border-t border-neutral-900/10 bg-neutral-100/95 px-[3.6cqw] pt-[2.2cqw] pb-[1.6cqw]">
            <div className="flex h-[10cqw] items-center gap-[2cqw] rounded-[3cqw] bg-white px-[3cqw] shadow-[0_0.2cqw_0.8cqw_rgb(12_10_8/0.08)]">
              <span className="font-sans text-[3.4cqw] font-medium text-neutral-500">AA</span>
              <span className="flex min-w-0 flex-1 items-center justify-center gap-[1.2cqw] text-[3.7cqw]">
                <Lock className="size-[2.8cqw] shrink-0 text-neutral-500" />
                <span className="truncate font-sans">{screen.domain}</span>
              </span>
              <RotateCw className="size-[3.6cqw] shrink-0 text-neutral-500" />
            </div>
            <div className="flex items-center justify-between px-[3cqw] pt-[2.6cqw] text-[#0a7aff]">
              <ChevronLeft className="size-[5.6cqw]" />
              <ChevronRight className="size-[5.6cqw] opacity-35" />
              <ArrowUpFromLine className="size-[5cqw]" />
              <BookOpen className="size-[5cqw]" />
              <Copy className="size-[5cqw]" />
            </div>
            <div className="mx-auto mt-[4cqw] h-[1.1cqw] w-[34cqw] rounded-full bg-neutral-900" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** A row of phones on the warm container; scrolls sideways when the row does not fit. */
export function PhoneRow({ screens, caption }: { screens: PhoneScreen[]; caption?: string }) {
  return (
    <figure className="flex flex-col gap-2.5">
      <div className="overflow-x-auto bg-muted">
        <ul className="flex w-max min-w-full items-start justify-center gap-6 px-6 py-10 sm:gap-10 sm:px-10">
          {screens.map((s) => (
            <li key={s.title} className="flex w-[200px] shrink-0 flex-col gap-4 sm:w-[190px] md:w-[196px]">
              <PhoneBrowser screen={s} />
              <p className="text-center text-sm text-muted-foreground">{s.title}</p>
            </li>
          ))}
        </ul>
      </div>
      {caption && <figcaption className="text-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

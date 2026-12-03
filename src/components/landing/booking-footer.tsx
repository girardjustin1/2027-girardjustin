import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

import { BODY, BODY_LARGE, CONTAINER, H2, pill } from './tokens';

export type BookingFooterProps = {
  title: string;
  titleId?: string;
  text?: string;
  /** A Cal.com booking page, e.g. "girardjustin/30min". */
  calLink: string;
  /** Name for the embedded calendar, read by screen readers. */
  calTitle: string;
  /** Label for the plain link to the same booking page. */
  openLabel: string;
  links?: { label: string; href: string }[];
  note?: string;
  className?: string;
};

/**
 * The page's last section: a heading, one sentence and a booking calendar, then the footer links.
 * The calendar is Cal.com's own embed page in a frame, loaded only when the section comes near the
 * window, with a plain link to the same page beside it. Made for a dark ground.
 */
export function BookingFooter({ title, titleId, text, calLink, calTitle, openLabel, links = [], note, className }: BookingFooterProps) {
  const frame = useRef<HTMLDivElement>(null);
  // Without IntersectionObserver there is nothing to wait for: load the calendar at once.
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = frame.current;
    if (!el || near) return;
    const observer = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && setNear(true), { rootMargin: '600px 0px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, [near]);

  const page = `https://cal.com/${calLink}`;
  return (
    <footer className={className}>
      <section aria-labelledby={titleId} className={cn(CONTAINER, 'pt-[clamp(56px,8vw,128px)] pb-[clamp(40px,5vw,80px)] text-center')}>
        <h2 id={titleId} className={H2}>
          {title}
        </h2>
        {text && <p className={cn(BODY_LARGE, 'mx-auto mt-[clamp(16px,2vw,28px)] max-w-[44ch] text-foreground/75')}>{text}</p>}
        <div ref={frame} className="mx-auto mt-[clamp(32px,4vw,64px)] h-[clamp(560px,70svh,760px)] max-w-[1100px] overflow-hidden rounded-[clamp(20px,2.4vw,36px)] bg-foreground/5">
          {near ? <iframe src={`${page}?embed=true&theme=dark&layout=month_view`} title={calTitle} loading="lazy" className="size-full border-0" /> : null}
        </div>
        <p className="m-0 mt-6">
          <a href={page} target="_blank" rel="noreferrer" className={pill(false)}>
            {openLabel}
          </a>
        </p>
      </section>
      <div className={cn(CONTAINER, 'flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-foreground/15 py-[clamp(24px,3vw,40px)]')}>
        {note && <p className={cn(BODY, 'm-0 max-w-[46ch] text-foreground/60')}>{note}</p>}
        {links.length > 0 && (
          <ul className="m-0 flex list-none flex-wrap gap-x-8 gap-y-2 p-0">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="rounded-sm underline-offset-4 outline-offset-4 hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}

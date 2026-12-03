import { useEffect, useRef, useState, type ReactNode } from 'react';

import { SocialMark, type SocialName } from '@/components/logos/social-mark';
import { cn } from '@/lib/utils';

import { BODY_LARGE, CONTAINER, H2 } from './tokens';

export type BookingFooterProps = {
  title: string;
  titleId?: string;
  text?: string;
  /** A Cal.com booking page, e.g. "girardjustin/30min". */
  calLink: string;
  /** Name for the embedded calendar, read by screen readers. */
  calTitle: string;
  /** A small figure of one's own above the email (an avatar, say), centred in a square box. Make it fill that box. */
  mark?: ReactNode;
  /** An address to write to, set large under the calendar (a `mailto:` link). */
  email?: string;
  /** Profiles elsewhere, as a row of large round buttons under the email. `icon` picks the mark; without one the label's first letter stands in. They open in a new tab. */
  socials?: { label: string; href: string; icon?: SocialName }[];
  className?: string;
};

/**
 * The page's last section, and its foot: a heading, one sentence and a booking calendar, then a
 * figure of one's own (an avatar), an email address in large type and a row of round buttons to
 * profiles elsewhere. Nothing comes
 * after it. The calendar is Cal.com's own embed page in a frame, loaded only when the section comes
 * near the window. Made for a dark ground.
 * Layout reference for the email and the buttons: the footer of outcrowd.io (seen Dec 3 2026).
 */
export function BookingFooter({ title, titleId, text, calLink, calTitle, mark, email, socials = [], className }: BookingFooterProps) {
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

  // A frame swallows the wheel, so a page scrolling past would stop dead on the calendar. It takes
  // the pointer only once the pointer has really moved over it, and gives it back when the pointer
  // leaves. A pointer that is merely carried over it by the scroll does not count. Touch screens
  // have no such pointer: there it is always live.
  const [live, setLive] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches);
  const seen = useRef<{ x: number; y: number } | null>(null);

  const page = `https://cal.com/${calLink}`;
  return (
    <footer className={className}>
      <section aria-labelledby={titleId} className={cn(CONTAINER, 'pt-[clamp(56px,8vw,128px)] pb-[clamp(56px,7vw,112px)] text-center')}>
        <h2 id={titleId} className={H2}>
          {title}
        </h2>
        {text && <p className={cn(BODY_LARGE, 'mx-auto mt-[clamp(16px,2vw,28px)] max-w-[44ch] text-foreground/75')}>{text}</p>}
        <div
          ref={frame}
          onPointerMove={(e) => {
            if (e.pointerType === 'touch') return setLive(true);
            const was = seen.current;
            if (was && (was.x !== e.clientX || was.y !== e.clientY)) setLive(true);
            seen.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerLeave={() => (seen.current = null)}
          className="mx-auto mt-[clamp(32px,4vw,64px)] h-[clamp(560px,70svh,760px)] max-w-[1100px] overflow-hidden rounded-[clamp(20px,2.4vw,36px)] bg-foreground/5"
        >
          {near ? (
            <iframe
              src={`${page}?embed=true&theme=dark&layout=month_view`}
              title={calTitle}
              loading="lazy"
              data-live={live ? '' : undefined}
              onPointerLeave={() => {
                seen.current = null;
                if (!window.matchMedia('(hover: none)').matches) setLive(false);
              }}
              className="size-full border-0"
              style={{ pointerEvents: live ? 'auto' : 'none' }}
            />
          ) : null}
        </div>
        {mark && (
          <div aria-hidden="true" data-footer-mark="" className="mx-auto mt-[clamp(56px,8vw,128px)] size-[clamp(72px,8.5vw,132px)]">
            {mark}
          </div>
        )}
        {email && (
          <p className={cn('m-0', mark ? 'mt-[clamp(12px,1.6vw,24px)]' : 'mt-[clamp(56px,8vw,128px)]')}>
            <a
              href={`mailto:${email}`}
              // As large as the width allows: the address never wraps, so its size follows the window.
              className="inline-block max-w-full rounded-md font-heading text-[clamp(22px,5.6vw,96px)] leading-none font-medium tracking-[-0.03em] whitespace-nowrap underline-offset-[0.12em] outline-offset-8 hover:underline"
            >
              {email}
            </a>
          </p>
        )}
        {socials.length > 0 && (
          <ul aria-label="Elsewhere" className="m-0 mt-[clamp(28px,3.6vw,56px)] flex list-none flex-wrap justify-center gap-[clamp(10px,1.2vw,18px)] p-0">
            {socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  // The button answers the pointer itself, so the cursor follower stays a dot and leaves the mark in view.
                  data-cursor="dot"
                  className="group/round relative isolate flex size-[clamp(64px,7.6vw,116px)] items-center justify-center overflow-hidden rounded-full bg-foreground/10 text-foreground outline-offset-4 transition-colors duration-500 hover:text-background focus-visible:text-background"
                >
                  {/* The same fill as the site's buttons: it rises from the foot and its round top flattens out. */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 translate-y-[102%] rounded-t-[50%] bg-foreground transition-[translate,border-radius] duration-500 ease-[cubic-bezier(0.4,0,0,1)] group-hover/round:translate-y-0 group-hover/round:rounded-none group-focus-visible/round:translate-y-0 group-focus-visible/round:rounded-none motion-reduce:transition-none"
                  />
                  {social.icon ? <SocialMark name={social.icon} className="size-[36%]" /> : <span className="text-[clamp(20px,2.4vw,36px)] font-medium">{social.label.slice(0, 1)}</span>}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </footer>
  );
}

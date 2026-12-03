import { useEffect, useRef, useState, type ReactNode } from 'react';

import { cn } from '@/lib/utils';

import { BODY_LARGE, CONTAINER, H2, LABEL, LEAD, ROUND, SECTION } from './tokens';

export type StepCard = { title: string; text: string; link?: { label: string; href: string } };

export type StepCardsProps = {
  title: string;
  titleId?: string;
  /** A paragraph beside the title. With one, the title is set small, as a label. */
  intro?: string;
  steps: StepCard[];
  /** The picture for a step, drawn on the dark card. `open` is true while its card is open. */
  renderArt?: (index: number, open: boolean) => ReactNode;
  className?: string;
};

/** A card opens when its top passes this share of the window's height, and closes again a little lower. */
const OPEN_AT = 0.7;
const CLOSE_AT = 0.8;

/**
 * Numbered steps as a stack of cards. A card starts closed, on the page's light grey, showing only
 * its title and number. As it scrolls up into view it opens and turns dark: its text appears and its
 * picture comes up on the dark ground beside it. Scrolling back closes it again. A card's title is
 * also a button, for anyone not scrolling.
 * Layout reference: the "What we do" cards on cuberto.com (seen Dec 3 2026). Nothing of theirs is used.
 */
export function StepCards({ title, titleId, intro, steps, renderArt, className }: StepCardsProps) {
  const list = useRef<HTMLOListElement>(null);
  const [open, setOpen] = useState<boolean[]>(() => steps.map(() => false));

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const cards = [...el.children] as HTMLElement[];
      const view = window.innerHeight;
      setOpen((now) => {
        const next = cards.map((card, i) => {
          const top = card.getBoundingClientRect().top;
          return now[i] ? top < view * CLOSE_AT : top < view * OPEN_AT;
        });
        return next.length === now.length && next.every((value, i) => value === now[i]) ? now : next;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
    };
  }, [steps.length]);

  return (
    <section aria-labelledby={titleId} className={cn(CONTAINER, SECTION, className)}>
      {intro ? (
        <div className="grid gap-x-[clamp(24px,4vw,64px)] gap-y-6 md:grid-cols-12">
          <h2 id={titleId} className={cn(LABEL, 'md:col-span-3 md:pt-2')}>
            {title}
          </h2>
          <p className={cn(LEAD, 'm-0 max-w-[40ch] md:col-span-8')}>{intro}</p>
        </div>
      ) : (
        <h2 id={titleId} className={H2}>
          {title}
        </h2>
      )}

      <ol ref={list} className="m-0 mt-[clamp(32px,5vw,72px)] flex list-none flex-col gap-[clamp(8px,1vw,16px)] p-0">
        {steps.map((step, i) => {
          const on = open[i] ?? false;
          return (
            <li
              key={step.title}
              // `dark` switches the card to the dark palette; the colours themselves glide across.
              className={cn(
                ROUND,
                'relative overflow-hidden transition-colors duration-700 ease-out motion-reduce:transition-none',
                on ? 'dark bg-[#0b0b0d] text-foreground [--hairline-surface:#0b0b0d]' : 'bg-muted text-foreground',
              )}
            >
              {/* The picture, on the right half of the open card */}
              {renderArt && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] items-center justify-center transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none md:flex"
                  style={{ opacity: on ? 1 : 0, transform: on ? 'none' : 'translate3d(0, 24px, 0)', transitionDelay: on ? '180ms' : '0ms' }}
                >
                  <div className="aspect-[5/4] h-[88%] max-w-full">{renderArt(i, on)}</div>
                </div>
              )}

              <div className="relative px-[clamp(24px,5vw,80px)] py-[clamp(24px,3.6vw,56px)]">
                <div className="flex items-baseline justify-between gap-6">
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={on}
                      onClick={() => setOpen((now) => now.map((value, k) => (k === i ? !value : value)))}
                      className="cursor-pointer rounded-sm text-left font-heading text-[clamp(26px,3.4vw,52px)] leading-[1.05] font-medium tracking-[-0.02em] outline-offset-4"
                    >
                      {step.title}
                    </button>
                  </h3>
                  <span aria-hidden="true" className="text-[clamp(16px,1.6vw,26px)] text-foreground/40 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div
                  className={cn(
                    'grid transition-[grid-template-rows,opacity] duration-700 ease-out motion-reduce:transition-none',
                    on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="min-h-0 overflow-hidden" inert={!on}>
                    <div className="pt-[clamp(16px,2vw,32px)] pb-[clamp(8px,1vw,16px)] md:max-w-[50%] md:min-h-[clamp(150px,15vw,240px)]">
                      <p className={cn(BODY_LARGE, 'm-0 max-w-[44ch] text-foreground/85')}>{step.text}</p>
                      {step.link && (
                        <a href={step.link.href} className="mt-6 inline-flex items-center gap-3 rounded-sm text-[clamp(15px,1.25vw,18px)] outline-offset-4 hover:underline">
                          {step.link.label}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

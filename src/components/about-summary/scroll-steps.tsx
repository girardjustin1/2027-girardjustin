import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

import { cn } from '@/lib/utils';

export type ScrollStep = { title: string; text: string };

export type ScrollStepsProps = {
  /** Small heading above the steps, e.g. "How I work". */
  label: string;
  /** Id for that heading, so a section around this can point at it. */
  labelId?: string;
  steps: ScrollStep[];
  /** The picture for a step. `active` is true for the step in front, so only that one needs to move. */
  renderArt: (index: number, active: boolean) => ReactNode;
  /** How far to scroll for each step, as a share of the window's height. */
  travel?: number;
  className?: string;
};

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
/** Below this width the pinned layout has no room: the steps become a plain list. */
const WIDE = 900;

const LABEL = 'text-[clamp(12px,1vw,14.4px)] leading-none font-semibold tracking-normal uppercase text-muted-foreground';
const CARD = 'overflow-hidden rounded-[clamp(28px,3.4vw,52px)] bg-muted';

/** The element whose scrolling moves `el`: the nearest scrolling ancestor, or null for the window. */
function scrollParent(el: HTMLElement): HTMLElement | null {
  for (let node = el.parentElement; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
    const { overflowY } = getComputedStyle(node);
    if ((overflowY === 'auto' || overflowY === 'scroll') && node.scrollHeight > node.clientHeight) return node;
  }
  return null;
}

/** Where the section is in its scroll: how far it has travelled, how far it can, and what scrolls it. */
function measure(el: HTMLElement) {
  const parent = scrollParent(el);
  const top = parent ? parent.getBoundingClientRect().top : 0;
  const view = parent ? parent.clientHeight : window.innerHeight;
  const rect = el.getBoundingClientRect();
  return { parent, travelled: top - rect.top, total: Math.max(1, rect.height - view) };
}

/** Where a card of the stack sits, by how many steps it is from the one in front. */
function cardStyle(offset: number, animate: boolean): CSSProperties {
  const place =
    offset === 0
      ? { transform: 'none', opacity: 1 }
      : offset === -1
        ? // The step before: smaller, faint, peeking out above.
          { transform: 'translate3d(0, -15%, 0) scale(0.84)', opacity: 0.55 }
        : offset < -1
          ? { transform: 'translate3d(0, -24%, 0) scale(0.72)', opacity: 0 }
          : // Steps to come wait below.
            { transform: 'translate3d(0, 46%, 0)', opacity: 0 };
  return {
    ...place,
    zIndex: offset === 0 ? 30 : offset === -1 ? 20 : 10,
    // A card arriving turns solid quickly, so the one it covers does not show through it.
    transition: animate ? `transform 800ms ${EASE}, opacity ${offset === 0 ? 240 : 500}ms ease` : 'none',
  };
}

/**
 * Steps told by scrolling. On a wide screen the section pins to the window: the pictures stack on
 * the left, each new one rising over the last, while the step headings on the right light up one at
 * a time and open their text. A heading can also be clicked. On a narrow screen, and for anyone who
 * cannot scroll through it, every step is in the page as plain text.
 * Layout reference: a "how it works" section on klarna.com/us (seen Dec 3 2026). Nothing of theirs is used.
 */
export function ScrollSteps({ label, labelId, steps, renderArt, travel = 0.7, className }: ScrollStepsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(true);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);
  const count = steps.length;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setWide(el.clientWidth >= WIDE);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener('change', read);
    return () => query.removeEventListener('change', read);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !wide) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const { travelled, total } = measure(el);
      const progress = Math.min(1, Math.max(0, travelled / total));
      setActive(Math.min(count - 1, Math.floor(progress * count)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    // Capture, so a scrolling ancestor is heard as well as the window.
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
    };
  }, [wide, count]);

  /** Scrolls to the middle of a step's stretch, so its heading is the one lit. */
  const goTo = useCallback(
    (index: number) => {
      const el = ref.current;
      if (!el) return;
      const { parent, travelled, total } = measure(el);
      const top = ((index + 0.5) / count) * total - travelled;
      (parent ?? window).scrollBy({ top, behavior: reduced ? 'auto' : 'smooth' });
    },
    [count, reduced],
  );

  if (!wide) {
    return (
      <div ref={ref} className={cn(className, 'py-[clamp(56px,8vw,128px)]')}>
        <h2 id={labelId} className={LABEL}>
          {label}
        </h2>
        <ol className="m-0 mt-8 list-none p-0">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t border-border py-8">
              <div className={cn(CARD, 'aspect-[5/4]')}>{renderArt(i, true)}</div>
              <h3 className="mt-6 font-heading text-[clamp(26px,7vw,36px)] leading-[1.05] font-medium tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-3 max-w-[40ch] text-[17px] leading-[1.4] text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative" style={{ height: `calc(100svh + ${count * travel * 100}svh)` }}>
      <div className={cn('sticky top-0 grid h-svh grid-cols-12 items-center gap-x-[clamp(24px,4vw,64px)]', className)}>
        {/* Which step is in front, as dots down the left edge */}
        <div aria-hidden="true" className="absolute top-1/2 left-[clamp(6px,1.4vw,22px)] flex -translate-y-1/2 flex-col items-center gap-2">
          {steps.map((step, i) => (
            <span
              key={step.title}
              className={cn(
                'w-1.5 rounded-full transition-[height,background-color] duration-500 motion-reduce:transition-none',
                i === active ? 'h-6 bg-foreground' : 'h-1.5 bg-foreground/25',
              )}
            />
          ))}
        </div>

        {/* The pictures, stacked */}
        <div className="col-span-6">
          <div className="relative mx-auto aspect-[11/10] w-full max-w-[72svh]">
            {steps.map((step, i) => (
              <div key={step.title} className={cn(CARD, 'absolute inset-0 will-change-transform')} style={cardStyle(i - active, !reduced)}>
                {renderArt(i, i === active)}
              </div>
            ))}
          </div>
        </div>

        {/* The steps */}
        <div className="col-span-5 col-start-8">
          <h2 id={labelId} className={LABEL}>
            {label}
          </h2>
          <ol className="m-0 mt-[clamp(16px,2vw,28px)] list-none p-0">
            {steps.map((step, i) => {
              const on = i === active;
              return (
                <li key={step.title}>
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-current={on ? 'step' : undefined}
                      onClick={() => goTo(i)}
                      className={cn(
                        'block w-full cursor-pointer rounded-sm py-[0.22em] text-left font-heading text-[clamp(30px,3.7vw,58px)] leading-[1.05] font-medium tracking-[-0.02em] outline-offset-4 transition-colors duration-500 motion-reduce:transition-none',
                        on ? 'text-foreground' : 'text-foreground/30 hover:text-foreground/60',
                      )}
                    >
                      {step.title}
                    </button>
                  </h3>
                  <div
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none',
                      on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="m-0 max-w-[38ch] pt-2 pb-5 text-[clamp(16px,1.3vw,20px)] leading-[1.4] text-muted-foreground">{step.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

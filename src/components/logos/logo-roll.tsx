import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';
import type { LogoEntry } from '@/content/logos';

import { LogoMark } from './logo-mark';

export type LogoRollProps = {
  logos: LogoEntry[];
  /** Number of slots shown side by side; logos are dealt round-robin into them. */
  slots?: number;
  /** Time each logo stays before rolling to the next, in ms. */
  interval?: number;
  /** Delay between neighbouring slots rolling, in ms. */
  stagger?: number;
  /** Logo box height in px. */
  logoHeight?: number;
  caption?: string;
  /** Glowing line under the logos. Set to null to hide. */
  glowColor?: string | null;
  className?: string;
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

function Slot({
  logos,
  delay,
  interval,
  paused,
  logoHeight,
}: {
  logos: LogoEntry[];
  delay: number;
  interval: number;
  paused: boolean;
  logoHeight: number;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (paused || logos.length < 2) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      setActive((i) => (i + 1) % logos.length);
      timer = setInterval(() => setActive((i) => (i + 1) % logos.length), interval);
    }, interval + delay);
    return () => {
      clearTimeout(start);
      if (timer) clearInterval(timer);
    };
  }, [paused, logos.length, interval, delay]);

  const prev = (active - 1 + logos.length) % logos.length;

  return (
    <div className="relative w-full" style={{ height: logoHeight }}>
      {logos.map((logo, i) => {
        const state = i === active ? 'in' : i === prev && logos.length > 1 ? 'out' : 'next';
        return (
          <div
            key={logo.id}
            aria-hidden={state !== 'in'}
            className={cn(
              'absolute inset-0 flex items-center justify-center transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
              state === 'in' && 'translate-x-0 opacity-100 blur-0',
              state === 'out' && 'translate-x-[35%] opacity-0 blur-[6px]',
              state === 'next' && '-translate-x-[35%] opacity-0 blur-[6px]',
            )}
          >
            <LogoMark id={logo.id} name={logo.name} style={{ height: logoHeight * (logo.scale ?? 1) }} />
          </div>
        );
      })}
    </div>
  );
}

/**
 * Footer-style logo row: N slots that each roll through their own logos with a slide + fade + blur,
 * staggered so they never change together. Pauses on hover; static with reduced motion.
 */
export function LogoRoll({
  logos,
  slots = 4,
  interval = 2600,
  stagger = 450,
  logoHeight = 36,
  caption,
  glowColor = '#5eead4',
  className,
}: LogoRollProps) {
  const reduced = usePrefersReducedMotion();
  const [hovered, setHovered] = useState(false);
  const count = Math.max(1, Math.min(slots, logos.length));
  const groups = Array.from({ length: count }, (_, s) => logos.filter((_, i) => i % count === s));

  return (
    <section
      className={cn('relative flex flex-col items-center gap-10 pb-16', className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {caption && <p className="text-center text-base text-current/60">{caption}</p>}

      <div
        className="grid w-full items-center gap-x-10 gap-y-8 text-current/45"
        style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
      >
        {groups.map((group, s) => (
          <Slot
            key={s}
            logos={group}
            delay={s * stagger}
            interval={interval}
            paused={reduced || hovered}
            logoHeight={logoHeight}
          />
        ))}
      </div>

      {glowColor && (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16">
          {/* soft glow */}
          <div
            className="absolute inset-x-[10%] bottom-0 h-10 opacity-40 blur-2xl"
            style={{ background: `radial-gradient(50% 100% at 50% 100%, ${glowColor}, transparent)` }}
          />
          {/* the line */}
          <div
            className="absolute inset-x-0 bottom-0 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${glowColor} 50%, transparent)` }}
          />
        </div>
      )}
    </section>
  );
}

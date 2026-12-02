import { useEffect, useState, type ReactNode } from 'react';
import { SunMoon } from 'lucide-react';

import { LogoMark } from '@/components/logos/logo-mark';
import CipherReveal from '@/components/react-bits/cipher-reveal';
import ContourTide from '@/components/react-bits/contour-tide';
import { cn } from '@/lib/utils';
import type { Project } from '@/content/projects';
import { LOGOS } from '@/content/logos';

export type SideNavItem = { label: string; href: string; active?: boolean };
export type SocialLink = { label: string; href: string };

/* ------------------------------------------------------------------ */
/* Side nav (vertical on desktop, a row on small screens)              */
/* ------------------------------------------------------------------ */

export function SideNav({ items, className }: { items: SideNavItem[]; className?: string }) {
  return (
    <nav aria-label="Primary" className={className}>
      <ul className="flex gap-5 lg:flex-col lg:gap-1.5">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              aria-current={item.active ? 'page' : undefined}
              className={cn(
                'relative text-sm transition-colors',
                item.active ? 'text-brand' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {item.active && (
                <span
                  aria-hidden
                  className="absolute top-1/2 -left-2.5 size-1 -translate-y-1/2 rounded-full bg-brand"
                />
              )}
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Project card                                                        */
/* ------------------------------------------------------------------ */

export function ProjectCard({ project }: { project: Project }) {
  const logoName = LOGOS.find((l) => l.id === project.logo)?.name ?? project.name;
  const cover = (
    <div
      className="relative flex w-full items-center justify-center overflow-hidden border border-border/60"
      style={{ aspectRatio: project.aspect, background: project.cover }}
    >
      {project.image ? (
        <img
          src={project.image}
          alt=""
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        <LogoMark
          id={project.logo}
          name={logoName}
          className="w-1/2 text-white transition-transform duration-500 group-hover:scale-[1.04]"
          style={{ height: `${2.5 * (project.logoScale ?? 1)}rem` }}
        />
      )}
    </div>
  );

  const caption = (
    <p className="mt-2.5 text-sm">
      <span className="text-foreground">{project.name}</span>
      <span className="mx-1.5 text-muted-foreground/60">/</span>
      <span className="text-muted-foreground">
        {project.kind} {project.year}
      </span>
    </p>
  );

  return project.href ? (
    <a href={project.href} target="_top" className="group block">
      {cover}
      {caption}
    </a>
  ) : (
    <div className="group">
      {cover}
      {caption}
    </div>
  );
}

/** Two staggered columns: items alternate left/right, each keeps its own aspect ratio. */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const cols = [projects.filter((_, i) => i % 2 === 0), projects.filter((_, i) => i % 2 === 1)];
  return (
    <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
      {cols.map((col, c) => (
        <div key={c} className="flex flex-col gap-8">
          {col.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Numbered list like carlthomasiv.com: rail + number, thumbnail, company/tags, title, summary. */
export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ol className="flex flex-col gap-10">
      {projects.map((p, i) => {
        const row = (
          <>
            <span className="relative z-10 mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-background font-mono text-[11px] text-muted-foreground">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div
              className="relative aspect-[4/3] w-40 shrink-0 overflow-hidden border border-border/70 sm:w-52"
              style={{ background: p.cover }}
            >
              {p.image ? (
                <img
                  src={p.image}
                  alt=""
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <LogoMark id={p.logo} name={p.name} className="absolute inset-0 m-auto h-8 w-1/2 text-foreground/70" />
              )}
            </div>
            <div className="flex min-w-0 flex-col gap-2 pt-0.5">
              <p className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                <span>{p.name}</span>
                {p.tags?.map((t) => (
                  <span key={t} className="rounded-sm border border-border px-1.5 py-0.5">
                    {t}
                  </span>
                ))}
              </p>
              <h3 className="font-heading text-2xl leading-tight tracking-tight text-foreground group-hover:underline group-hover:underline-offset-4">
                {p.name}
              </h3>
              {p.summary && <p className="text-sm leading-relaxed text-muted-foreground">{p.summary}</p>}
              <p className="font-mono text-[11px] text-muted-foreground/80">
                {p.kind} · {p.year}
              </p>
            </div>
          </>
        );
        return (
          <li key={p.id} className="relative">
            {i < projects.length - 1 && (
              <span aria-hidden className="absolute top-9 bottom-[-2.5rem] left-4 w-px bg-border" />
            )}
            {p.href ? (
              <a href={p.href} target="_top" className="group flex items-start gap-5">
                {row}
              </a>
            ) : (
              <div className="group flex items-start gap-5">{row}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Backdrop                                                            */
/* ------------------------------------------------------------------ */

function useIsDark() {
  const [dark, setDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.classList.contains('dark'),
  );
  useEffect(() => {
    const root = document.documentElement;
    const obs = new MutationObserver(() => setDark(root.classList.contains('dark')));
    obs.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);
  return dark;
}

type TideRandom = {
  seed: number;
  wavelength: number;
  choppiness: number;
  windAngle: number;
  baseHeight: number;
  phaseA: number;
  phaseB: number;
};

/** Random wave settings, picked once per page load (subtle ranges). */
function rollTide(): TideRandom {
  const r = Math.random;
  return {
    seed: Math.round(r() * 1000),
    wavelength: 1.0 + r() * 0.9, // 1.0–1.9: shorter chop to long rolling swells
    choppiness: 0.55 + r() * 0.4, // 0.55–0.95: sharper crests, more foam lines
    windAngle: -30 + r() * 60, // -30°–30°
    baseHeight: 0.95 + r() * 0.5, // 0.95–1.45: bigger swells than the default
    phaseA: r() * Math.PI * 2,
    phaseB: r() * Math.PI * 2,
  };
}

/** Smooth 0→1→0 bump over a swell set: rises for `rise` seconds, settles for `fall` seconds. */
function swellEnvelope(t: number, rise: number, fall: number) {
  if (t <= 0 || t >= rise + fall) return 0;
  const ease = (x: number) => x * x * (3 - 2 * x); // smoothstep
  return t < rise ? ease(t / rise) : ease(1 - (t - rise) / fall);
}

/**
 * Wave height that breathes on two overlapping slow cycles, plus occasional "sets":
 * every 10–20 s a bigger swell builds over ~3 s and settles over ~5 s.
 */
function useBreathingHeight(t: TideRandom, enabled: boolean) {
  const [height, setHeight] = useState(t.baseHeight);
  useEffect(() => {
    if (!enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    let nextSet = 4 + Math.random() * 6; // first set soon after load
    let setStart = -1;
    let setAmp = 0;
    const id = window.setInterval(() => {
      const s = (performance.now() - start) / 1000;
      if (setStart < 0 && s >= nextSet) {
        setStart = s;
        setAmp = 0.6 + Math.random() * 0.6; // set swells 1.6x–2.2x
      }
      let set = 0;
      if (setStart >= 0) {
        set = swellEnvelope(s - setStart, 3, 5);
        if (s - setStart >= 8) {
          setStart = -1;
          nextSet = s + 10 + Math.random() * 10;
        }
      }
      const breathe = 1 + 0.3 * Math.sin(s * 0.11 + t.phaseA) + 0.15 * Math.sin(s * 0.29 + t.phaseB);
      setHeight(Math.min(2.8, Math.max(0.3, t.baseHeight * breathe * (1 + setAmp * set))));
    }, 50);
    return () => window.clearInterval(id);
  }, [t, enabled]);
  return height;
}

/** Subtle particle ocean behind the hero (React Bits Contour Tide), fading into the page. */
export function TideBackdrop({
  className,
  randomize = true,
}: {
  className?: string;
  /** Random waves per load + slowly varying wave height. Off = fixed settings. */
  randomize?: boolean;
}) {
  const dark = useIsDark();
  const [tide] = useState<TideRandom>(() =>
    randomize
      ? rollTide()
      : { seed: 0, wavelength: 1.3, choppiness: 0.7, windAngle: 0, baseHeight: 1.1, phaseA: 0, phaseB: 0 },
  );
  const waveHeight = useBreathingHeight(tide, randomize);

  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-x-0 top-0 h-[820px]', className)}>
      <ContourTide
        className="pointer-events-auto h-full w-full"
        backgroundColor={dark ? '#0a0a0a' : '#ffffff'}
        colors={dark ? ['#3a3a44', '#9a9aa8'] : ['#dfe2e9', '#959cab']}
        density={0.7}
        particleSize={0.9}
        seed={tide.seed}
        waveHeight={waveHeight}
        choppiness={tide.choppiness}
        wavelength={tide.wavelength}
        windAngle={tide.windAngle}
        horizon={0.36}
        glow={0.22}
        foam={0.9}
        speed={0.45}
        parallax={0.4}
        swell={0.6}
      />
      {/* fade into the page */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Home page                                                           */
/* ------------------------------------------------------------------ */

export type HomePageProps = {
  name: string;
  /** Big statement line. */
  statement: string;
  /** Decode the statement from scrambled characters (React Bits Cipher Reveal). */
  cipher?: boolean;
  currently: ReactNode;
  previously: ReactNode;
  projects: Project[];
  /** Work section layout: staggered grid (rachelchen.tech) or numbered list (carlthomasiv.com). */
  workLayout?: 'grid' | 'list';
  workLabel?: string;
  /** Background behind the hero. */
  backdrop?: 'none' | 'contour-tide';
  /** Contour Tide: random waves per load and slowly varying height. */
  randomWaves?: boolean;
  /** Extra content between the work section and the footer (e.g. the logo roll). */
  beforeFooter?: ReactNode;
  nav: SideNavItem[];
  socials?: SocialLink[];
  onToggleTheme?: () => void;
};

/** Home page modelled on rachelchen.tech: side nav, statement, current/previous, staggered work grid. */
export function HomePage({
  name,
  statement,
  cipher = true,
  currently,
  previously,
  projects,
  workLayout = 'grid',
  workLabel = 'Selected work',
  backdrop = 'none',
  randomWaves = true,
  beforeFooter,
  nav,
  socials = [],
  onToggleTheme,
}: HomePageProps) {
  return (
    <div className="relative isolate min-h-svh overflow-x-clip bg-background text-foreground">
      {backdrop === 'contour-tide' && <TideBackdrop className="-z-10" randomize={randomWaves} />}
      <header className="relative flex items-center justify-between px-6 py-5 text-sm">
        <a href="#" className="text-muted-foreground hover:text-foreground">
          {name}
        </a>
        {onToggleTheme && (
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="text-muted-foreground hover:text-foreground"
          >
            <SunMoon className="size-4" />
          </button>
        )}
      </header>

      <SideNav items={nav} className="px-6 lg:fixed lg:top-40 lg:left-6 lg:px-0" />

      <main className="mx-auto w-full max-w-[1040px] px-6 pt-16 pb-24 lg:pt-28">
        <h1 className="max-w-[18ch] font-heading text-4xl leading-[1.12] font-normal tracking-tight text-foreground/90 sm:text-6xl">
          {cipher ? (
            <CipherReveal
              key={statement}
              text={statement}
              align="left"
              fontSize="inherit"
              fontWeight={400}
              letterSpacing="-0.025em"
              lineHeight={1.12}
              trigger="mount"
              hover="trail"
              duration={1.6}
            />
          ) : (
            statement
          )}
        </h1>

        <dl className="mt-10 grid max-w-2xl grid-cols-1 gap-6 text-sm sm:grid-cols-[1fr_1.6fr]">
          <div>
            <dt className="text-muted-foreground">Currently</dt>
            <dd className="mt-1.5 text-foreground/80">{currently}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Previously</dt>
            <dd className="mt-1.5 text-foreground/80">{previously}</dd>
          </div>
        </dl>

        <section aria-label="Work" className="mt-14 flex flex-col gap-8">
          {workLayout === 'list' && (
            <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">{workLabel}</p>
          )}
          {workLayout === 'list' ? <ProjectList projects={projects} /> : <ProjectGrid projects={projects} />}
        </section>
      </main>

      {beforeFooter}

      <footer className="flex items-center justify-between px-6 py-5 text-sm text-muted-foreground">
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-1 rounded-full bg-brand" />© {new Date().getFullYear()} {name}
        </span>
        <ul className="flex gap-6">
          {socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} className="hover:text-foreground">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}

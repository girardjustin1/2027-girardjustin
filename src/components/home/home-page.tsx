import { useEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import { SunMoon } from 'lucide-react';

import { LogoMark } from '@/components/logos/logo-mark';
import { SiteNav } from '@/components/site/site-shell';
import ContourTide from '@/components/react-bits/contour-tide';
import { cn } from '@/lib/utils';
import type { Project } from '@/content/projects';
import { LOGOS } from '@/content/logos';

import {
  RevealFrame,
  RevealGroup,
  RevealText,
  revealTextStyle,
  useReveal,
  type CardReveal,
  type TextReveal,
} from './card-reveal';
import { CAPTION_FOR_STATEMENT, StatementText, type StatementEffect } from './statement-effects';

export { CARD_REVEALS, TEXT_REVEALS, type CardReveal, type TextReveal } from './card-reveal';
export { STATEMENT_EFFECTS, type StatementEffect } from './statement-effects';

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

/** Motion shared by the grid and the list: how thumbnails and captions enter on scroll. */
export type ProjectMotion = {
  /** Thumbnail transition, played once when the card scrolls into view. */
  reveal?: CardReveal;
  /** Caption / title intro, played with the card. */
  captionEffect?: TextReveal;
};

export function ProjectCard({
  project,
  index = 0,
  reveal = 'none',
  captionEffect = 'none',
}: { project: Project; /** Position in the list, for the stagger order. */ index?: number } & ProjectMotion) {
  const logoName = LOGOS.find((l) => l.id === project.logo)?.name ?? project.name;
  const animated = reveal !== 'none' || captionEffect !== 'none';
  const [ref, shown] = useReveal<HTMLDivElement>(index, animated);

  const cover = (
    <RevealFrame
      reveal={reveal}
      shown={shown}
      image={project.image}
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
    </RevealFrame>
  );

  const caption = (
    <p className="mt-2.5 text-sm" style={revealTextStyle(shown, animated, 120)}>
      <RevealText text={project.name} effect={captionEffect} shown={shown} duration={0.7} className="text-foreground" />
      <span className="mx-1.5 text-muted-foreground/60">/</span>
      <RevealText
        text={`${project.kind} ${project.year}`}
        effect={captionEffect}
        shown={shown}
        duration={1}
        className="text-muted-foreground"
      />
    </p>
  );

  return (
    <div ref={ref}>
      {project.href ? (
        <a href={project.href} target="_top" className="group block">
          {cover}
          {caption}
        </a>
      ) : (
        <div className="group">
          {cover}
          {caption}
        </div>
      )}
    </div>
  );
}

/** Two staggered columns: items alternate left/right, each keeps its own aspect ratio. */
export function ProjectGrid({
  projects,
  reveal = 'none',
  captionEffect = 'none',
  revealDelay = 0,
}: { projects: Project[]; /** Milliseconds before the first card may start. */ revealDelay?: number } & ProjectMotion) {
  const indexed = projects.map((project, index) => ({ project, index }));
  const cols = [indexed.filter((_, i) => i % 2 === 0), indexed.filter((_, i) => i % 2 === 1)];
  return (
    <RevealGroup initialDelay={revealDelay}>
      <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
        {cols.map((col, c) => (
          <div key={c} className="flex flex-col gap-8">
            {col.map(({ project, index }) => (
              <ProjectCard
                key={`${project.id}-${reveal}-${captionEffect}`}
                project={project}
                index={index}
                reveal={reveal}
                captionEffect={captionEffect}
              />
            ))}
          </div>
        ))}
      </div>
    </RevealGroup>
  );
}

function ProjectListItem({
  project: p,
  index: i,
  last,
  reveal = 'none',
  captionEffect = 'none',
}: { project: Project; index: number; last: boolean } & ProjectMotion) {
  const animated = reveal !== 'none' || captionEffect !== 'none';
  const [ref, shown] = useReveal<HTMLLIElement>(i, animated);
  const row = (
    <>
      <span className="relative z-10 mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-background font-mono text-[11px] text-muted-foreground">
        {String(i + 1).padStart(2, '0')}
      </span>
      <RevealFrame
        reveal={reveal}
        shown={shown}
        image={p.image}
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
      </RevealFrame>
      <div className="flex min-w-0 flex-col gap-2 pt-0.5" style={revealTextStyle(shown, animated, 120)}>
        <p className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
          <span>{p.name}</span>
          {p.tags?.map((t) => (
            <span key={t} className="rounded-sm border border-border px-1.5 py-0.5">
              {t}
            </span>
          ))}
        </p>
        <h3 className="font-heading text-2xl leading-tight tracking-tight text-foreground group-hover:underline group-hover:underline-offset-4">
          <RevealText text={p.name} effect={captionEffect} shown={shown} duration={0.8} lineHeight={1.25} />
        </h3>
        {p.summary && <p className="text-sm leading-relaxed text-muted-foreground">{p.summary}</p>}
        <p className="font-mono text-[11px] text-muted-foreground/80">
          {p.kind} · {p.year}
        </p>
      </div>
    </>
  );
  return (
    <li ref={ref} className="relative">
      {!last && <span aria-hidden className="absolute top-9 bottom-[-2.5rem] left-4 w-px bg-border" />}
      {p.href ? (
        <a href={p.href} target="_top" className="group flex items-start gap-5">
          {row}
        </a>
      ) : (
        <div className="group flex items-start gap-5">{row}</div>
      )}
    </li>
  );
}

/** Numbered list like carlthomasiv.com: rail + number, thumbnail, company/tags, title, summary. */
export function ProjectList({
  projects,
  reveal = 'none',
  captionEffect = 'none',
  revealDelay = 0,
}: { projects: Project[]; /** Milliseconds before the first row may start. */ revealDelay?: number } & ProjectMotion) {
  return (
    <RevealGroup initialDelay={revealDelay}>
      <ol className="flex flex-col gap-10">
        {projects.map((p, i) => (
          <ProjectListItem
            key={`${p.id}-${reveal}-${captionEffect}`}
            project={p}
            index={i}
            last={i === projects.length - 1}
            reveal={reveal}
            captionEffect={captionEffect}
          />
        ))}
      </ol>
    </RevealGroup>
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

const TIDE_TONES = {
  /** Home hero: clear ink particles. */
  default: {
    light: ['#b4bbc9', '#3f4756'],
    dark: ['#4a4a58', '#c4c4d2'],
    glow: 0.3,
    foam: 1,
    particleSize: 1.25,
  },
  /** Behind or near body copy: paler particles, less foam. */
  soft: {
    light: ['#bfc6d2', '#5f6878'],
    dark: ['#40404c', '#a6a6b4'],
    glow: 0.25,
    foam: 0.85,
    particleSize: 1.2,
  },
} as const satisfies Record<string, { light: [string, string]; dark: [string, string]; glow: number; foam: number; particleSize: number }>;

export type TideBackdropProps = {
  className?: string;
  /** Random waves per load + slowly varying wave height. Off = fixed settings. */
  randomize?: boolean;
  /** Where the horizon sits, as a fraction from the top of the backdrop (above it is empty page colour). */
  horizon?: number;
  /** Height of the backdrop: pixels or any CSS length. */
  height?: number | string;
  /** Edge of the parent the backdrop is pinned to. */
  anchor?: 'top' | 'bottom';
  /** Which edge dissolves into the page colour. */
  fade?: 'bottom' | 'top' | 'both' | 'none';
  /** Height of that fade: pixels or any CSS length. */
  fadeSize?: number | string;
  /** `soft` uses paler particles for pages where copy sits close to the waves. */
  tone?: keyof typeof TIDE_TONES;
  /** Particle count, 0.3–2 (1 ≈ 340,000). */
  density?: number;
  /** Pointer swell + parallax. */
  interactive?: boolean;
};

/** Subtle particle ocean behind the hero (React Bits Contour Tide), fading into the page. */
export function TideBackdrop({
  className,
  randomize = true,
  horizon = 0.3,
  height = 900,
  anchor = 'top',
  fade = 'bottom',
  fadeSize = 192,
  tone = 'default',
  density = 1,
  interactive = true,
}: TideBackdropProps) {
  const dark = useIsDark();
  const [tide] = useState<TideRandom>(() =>
    randomize
      ? rollTide()
      : { seed: 0, wavelength: 1.3, choppiness: 0.7, windAngle: 0, baseHeight: 1.1, phaseA: 0, phaseB: 0 },
  );
  const waveHeight = useBreathingHeight(tide, randomize);
  const look = TIDE_TONES[tone];
  const fadeStyle: CSSProperties = { height: fadeSize };

  return (
    <div
      aria-hidden
      className={cn('pointer-events-none absolute inset-x-0', anchor === 'top' ? 'top-0' : 'bottom-0', className)}
      style={{ height }}
    >
      <ContourTide
        className={cn('h-full w-full', interactive && 'pointer-events-auto')}
        backgroundColor={dark ? '#0a0a0a' : '#ffffff'}
        colors={dark ? [...look.dark] : [...look.light]}
        density={density}
        particleSize={look.particleSize}
        seed={tide.seed}
        waveHeight={waveHeight}
        choppiness={tide.choppiness}
        wavelength={tide.wavelength}
        windAngle={tide.windAngle}
        horizon={horizon}
        fog={0.75}
        glow={look.glow}
        foam={look.foam}
        speed={0.45}
        interactive={interactive}
        parallax={0.4}
        swell={0.6}
      />
      {/* fade into the page */}
      {(fade === 'top' || fade === 'both') && (
        <div className="absolute inset-x-0 top-0 bg-gradient-to-t from-transparent to-background" style={fadeStyle} />
      )}
      {(fade === 'bottom' || fade === 'both') && (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-b from-transparent to-background" style={fadeStyle} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Home page                                                           */
/* ------------------------------------------------------------------ */

const NARROW_QUERY = '(max-width: 639px)';
const subscribeNarrow = (notify: () => void) => {
  const media = window.matchMedia(NARROW_QUERY);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};
/** True below Tailwind's `sm` breakpoint. */
function useIsNarrow() {
  return useSyncExternalStore(
    subscribeNarrow,
    () => window.matchMedia(NARROW_QUERY).matches,
    () => false,
  );
}

export type HomePageProps = {
  name: string;
  /** Big statement line. */
  statement: string;
  /**
   * Intro animation for the statement (React Bits text effects). Default: 'cipher'.
   * See STATEMENT_EFFECTS for the full list.
   */
  statementEffect?: StatementEffect;
  /** @deprecated Use `statementEffect`. `false` = 'none', `true` = 'cipher'; ignored when `statementEffect` is set. */
  cipher?: boolean;
  /** How project thumbnails enter on scroll (staggered, once). Default: 'none'. */
  cardReveal?: CardReveal;
  /**
   * Intro for project captions (grid) and titles (list), played with each card.
   * 'auto' follows the statement effect's family (cipher headline → cipher captions).
   */
  captionEffect?: TextReveal | 'auto';
  currently: ReactNode;
  previously: ReactNode;
  projects: Project[];
  /** Work section layout: staggered grid (rachelchen.tech) or numbered list (carlthomasiv.com). */
  workLayout?: 'grid' | 'list';
  workLabel?: string;
  /** Background behind the hero. */
  backdrop?: 'none' | 'contour-tide';
  /** Custom background behind the hero (e.g. a Lab effect); replaces `backdrop`. */
  backdropSlot?: ReactNode;
  /** Contour Tide: random waves per load and slowly varying height. */
  randomWaves?: boolean;
  /** Extra content between the work section and the footer (e.g. the logo roll). */
  beforeFooter?: ReactNode;
  nav: SideNavItem[];
  /**
   * 'top' (default): the global bar, initials left and links right. 'side': the earlier layout,
   * name at the top and links down the left edge.
   */
  navStyle?: 'top' | 'side';
  /** Brand shown in the top bar; it decodes into `name` on hover. Default: the initials of `name`. */
  brand?: string;
  /** Where the brand links to. */
  homeHref?: string;
  /** Link target for the top bar, e.g. "_top" inside a Storybook iframe. */
  linkTarget?: string;
  socials?: SocialLink[];
  onToggleTheme?: () => void;
};

/** Home page modelled on rachelchen.tech: side nav, statement, current/previous, staggered work grid. */
export function HomePage({
  name,
  statement,
  statementEffect,
  cipher = true,
  cardReveal = 'none',
  captionEffect = 'auto',
  currently,
  previously,
  projects,
  workLayout = 'grid',
  workLabel = 'Selected work',
  backdrop = 'none',
  backdropSlot,
  randomWaves = true,
  beforeFooter,
  nav,
  navStyle = 'top',
  brand,
  homeHref = '#',
  linkTarget,
  socials = [],
  onToggleTheme,
}: HomePageProps) {
  const narrow = useIsNarrow();
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  const effect: StatementEffect = statementEffect ?? (cipher ? 'cipher' : 'none');
  const caption: TextReveal = captionEffect === 'auto' ? CAPTION_FOR_STATEMENT[effect] : captionEffect;
  // Let the headline lead: cards already on screen at load wait a beat.
  const revealDelay = effect === 'none' ? 0 : 450;
  return (
    <div className="relative isolate min-h-svh overflow-x-clip bg-background text-foreground">
      {backdropSlot ? (
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[900px] overflow-hidden">
          {backdropSlot}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background" />
        </div>
      ) : (
        backdrop === 'contour-tide' && (
          // On phones the small "Currently / Previously" text sits on the waves, so they go paler.
          <TideBackdrop
            key={narrow ? 'narrow' : 'wide'}
            className="-z-10"
            randomize={randomWaves}
            tone={narrow ? 'soft' : 'default'}
            density={narrow ? 0.6 : 1}
          />
        )
      )}
      {navStyle === 'top' ? (
        <SiteNav
          brand={brand ?? initials}
          brandName={name}
          homeHref={homeHref}
          links={nav}
          linkTarget={linkTarget}
          onToggleTheme={onToggleTheme}
          className="max-w-[1040px] px-6 sm:px-6"
        />
      ) : (
        <>
          <header className="relative flex items-center justify-between px-6 py-5 text-sm">
            <a href={homeHref} className="text-muted-foreground hover:text-foreground">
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
        </>
      )}

      <main className={cn('mx-auto w-full max-w-[1040px] px-6 pb-24', navStyle === 'top' ? 'pt-14 lg:pt-24' : 'pt-16 lg:pt-28')}>
        <h1 className="max-w-[18ch] font-heading text-4xl leading-[1.12] font-normal tracking-tight text-foreground/90 sm:text-6xl">
          <StatementText key={`${effect}-${statement}`} text={statement} effect={effect} />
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
          {workLayout === 'list' ? (
            <ProjectList projects={projects} reveal={cardReveal} captionEffect={caption} revealDelay={revealDelay} />
          ) : (
            <ProjectGrid projects={projects} reveal={cardReveal} captionEffect={caption} revealDelay={revealDelay} />
          )}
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

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type TouchEvent,
  type WheelEvent,
} from 'react';
import { ChevronDown } from 'lucide-react';

import { cn } from '@/lib/utils';

import {
  NARROW,
  coverRects,
  filmstripRects,
  mosaicArea,
  mosaicRects,
  restOnCover,
  type Rect,
} from './showcase-layout';
import type { ShowcaseLocation, ShowcaseOverlay } from './showcase-location';

export type ShowcaseShot = {
  id: string;
  kind: 'image' | 'video';
  /** Full-size picture, or the video file. */
  src: string;
  /** Small picture for the mosaic, or the video poster. */
  thumb: string;
  w: number;
  h: number;
  alt: string;
};

export type ShowcaseSection = { label: string; kind: 'list' | 'pills' | 'text'; items: string[] };

export type ShowcaseProject = {
  id: string;
  name: string;
  category: string;
  years?: string;
  cover: { src: string; alt: string; position?: string };
  shots: ShowcaseShot[];
  /** The first section stays visible under the mosaic; the rest appear when the panel is opened. */
  sections: ShowcaseSection[];
};

export type ShowcaseAboutBlock =
  | { kind: 'text'; label?: string; paragraphs: string[] }
  | { kind: 'columns'; columns: { label: string; items: string[] }[] }
  | { kind: 'pills'; label: string; items: string[] }
  | { kind: 'links'; label: string; lines: { text?: string; links?: { label: string; href: string }[] }[] }
  | { kind: 'node'; label: string; node: ReactNode }
  | { kind: 'roles'; label: string; roles: ShowcaseRole[] };

/** One entry of a work or education history. */
export type ShowcaseRole = { org: string; title: string; dates?: string; location?: string; points?: string[] };

export type ShowcaseProps = {
  brand: string;
  tagline: string;
  /** Left side of the top bar, when there is no `resume` to open. */
  leftLink?: { label: string; href: string };
  /** The resume, shown in the same overlay as About. Its button takes the left side of the top bar. */
  resume?: ShowcaseAboutBlock[];
  resumeLabel?: string;
  aboutLabel?: string;
  projects: ShowcaseProject[];
  about: ShowcaseAboutBlock[];
  /** Start in a given state (stories). */
  initial?: { project?: number; shot?: number; details?: boolean; about?: boolean; resume?: boolean };
  /**
   * Deep link: the place to show. The Showcase starts here and follows whenever it changes
   * (browser back and forward). Wins over `initial`.
   */
  location?: ShowcaseLocation;
  /**
   * Called when the visitor moves. 'push' is a step in or out (open a project, open a picture,
   * close); 'replace' is a step sideways (next picture, next project), so Back does not have to
   * walk through every picture.
   */
  onLocationChange?: (location: ShowcaseLocation, mode: 'push' | 'replace') => void;
  /** 'viewport' fills the screen; 'container' fills the nearest positioned parent. */
  fill?: 'viewport' | 'container';
  className?: string;
};

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';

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

const label = 'text-[10px] leading-4 tracking-[0.01em] text-foreground/60';
const body = 'text-[15px] leading-[21px] tracking-[0.005em] text-foreground/65';

function Pills({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-foreground/15 px-2.5 py-1 text-[12px] leading-4 text-foreground/60">
          {item}
        </li>
      ))}
    </ul>
  );
}

function SectionBody({ section }: { section: ShowcaseSection }) {
  if (section.kind === 'pills') return <Pills items={section.items} />;
  if (section.kind === 'list') {
    return (
      <ol className={cn(body, 'list-none')}>
        {section.items.map((item, i) => (
          <li key={item} className="flex gap-1.5">
            <span aria-hidden="true" className="tabular-nums">{i + 1}.</span>
            <span className="text-balance">{item}</span>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <div className={cn(body, 'flex flex-col gap-2')}>
      {section.items.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  );
}

function AboutBlock({ block }: { block: ShowcaseAboutBlock }) {
  if (block.kind === 'text') {
    return (
      <div>
        {block.label ? <h3 className={cn(label, 'mb-1')}>{block.label}</h3> : null}
        <div className={cn(body, 'flex flex-col gap-3')}>
          {block.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    );
  }
  if (block.kind === 'columns') {
    return (
      <div className="grid grid-cols-2 gap-4">
        {block.columns.map((col) => (
          <div key={col.label}>
            <h3 className={cn(label, 'mb-1')}>{col.label}</h3>
            <ul className={body}>
              {col.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }
  if (block.kind === 'pills') {
    return (
      <div>
        <h3 className={cn(label, 'mb-1.5')}>{block.label}</h3>
        <Pills items={block.items} />
      </div>
    );
  }
  if (block.kind === 'links') {
    return (
      <div>
        <h3 className={cn(label, 'mb-1')}>{block.label}</h3>
        <ul className={body}>
          {block.lines.map((line, i) => (
            <li key={i}>
              {line.text}
              {line.links?.map((l, k) => (
                <span key={l.href}>
                  {k > 0 || line.text ? ' ' : ''}
                  <a href={l.href} className="underline decoration-foreground/30 underline-offset-2 hover:text-foreground">
                    {l.label}
                  </a>
                  {k < (line.links?.length ?? 0) - 1 ? ',' : ''}
                </span>
              ))}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (block.kind === 'roles') {
    return (
      <div>
        <h3 className={cn(label, 'mb-2')}>{block.label}</h3>
        <ol className="flex list-none flex-col gap-6">
          {block.roles.map((role) => (
            <li key={`${role.org} ${role.title} ${role.dates ?? ''}`}>
              <p className="text-[15px] leading-[21px] font-extrabold text-foreground/70">{role.org}</p>
              <p className={body}>{role.title}</p>
              {role.dates || role.location ? (
                <p className={cn(label, 'mt-0.5')}>{[role.dates, role.location].filter(Boolean).join(' · ')}</p>
              ) : null}
              {role.points?.length ? (
                <ul className={cn(body, 'mt-2 flex list-disc flex-col gap-1.5 pl-4 marker:text-foreground/25')}>
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    );
  }
  return (
    <div>
      <h3 className={cn(label, 'mb-1.5')}>{block.label}</h3>
      {block.node}
    </div>
  );
}

/** A column of text over the blurred covers. Clicking beside it closes it. */
function Overlay({
  open,
  name,
  blocks,
  onClose,
  fade,
  dur,
}: {
  open: boolean;
  name: string;
  blocks: ShowcaseAboutBlock[];
  onClose: () => void;
  fade: number;
  dur: number;
}) {
  return (
    <div
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn('absolute inset-0 z-30 overflow-y-auto', open ? 'cursor-zoom-out' : 'pointer-events-none')}
      style={{
        opacity: open ? 1 : 0,
        visibility: open ? 'visible' : 'hidden',
        transition: `opacity ${fade}ms ease, visibility 0s linear ${open ? 0 : fade}ms`,
      }}
    >
      <section
        aria-label={name}
        className="mx-auto flex w-[min(398px,calc(100%-32px))] cursor-auto flex-col gap-7 pt-[100px] pb-16 select-text"
        style={{
          transform: open ? 'none' : 'translateY(16px)',
          transition: `transform ${dur}ms ${EASE}`,
        }}
      >
        {blocks.map((block, i) => (
          <AboutBlock key={i} block={block} />
        ))}
      </section>
    </div>
  );
}

/**
 * A one-screen portfolio. Covers sit in a row; opening one sends its pictures out of the cover into a
 * justified mosaic, with the project's outcomes underneath. A picture opens into a filmstrip. Scroll or
 * arrow keys move between projects (or between pictures in the filmstrip); Escape steps back out.
 */
export function Showcase({
  brand,
  tagline,
  leftLink,
  resume,
  resumeLabel = 'Resume',
  aboutLabel = 'About',
  projects,
  about,
  initial,
  location,
  onLocationChange,
  fill = 'viewport',
  className,
}: ShowcaseProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstSectionRef = useRef<HTMLDivElement>(null);
  const coverRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const wheelLock = useRef(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const reduced = usePrefersReducedMotion();

  const hasResume = Boolean(resume?.length);
  /** A location in the component's own terms: indexes, with unknown ids and out-of-range numbers made safe. */
  const resolve = useCallback(
    (loc: ShowcaseLocation) => {
      const none = { project: null as number | null, shot: null as number | null, overlay: null as ShowcaseOverlay | null };
      if (loc.overlay === 'about' || (loc.overlay === 'resume' && hasResume)) return { ...none, overlay: loc.overlay };
      const pi = loc.project == null ? -1 : projects.findIndex((p) => p.id === loc.project);
      if (pi < 0) return none;
      const total = projects[pi].shots.length;
      const si = loc.shot == null || total === 0 ? null : Math.min(total, Math.max(1, Math.round(loc.shot))) - 1;
      return { ...none, project: pi, shot: si };
    },
    [projects, hasResume],
  );
  const [start] = useState(() =>
    location
      ? resolve(location)
      : {
          project: initial?.project ?? null,
          shot: initial?.project != null ? (initial?.shot ?? null) : null,
          overlay: (initial?.about ? 'about' : initial?.resume && hasResume ? 'resume' : null) as ShowcaseOverlay | null,
        },
  );

  const [{ W, H }, setSize] = useState({ W: 0, H: 0 });
  const [project, setProject] = useState<number | null>(start.project);
  const [shot, setShot] = useState<number | null>(start.shot);
  const [details, setDetails] = useState(Boolean(initial?.details && start.project != null));
  const [overlay, setOverlay] = useState<ShowcaseOverlay | null>(start.overlay);
  const overlayOpen = overlay != null;
  /** Last opened project, so the panel keeps its content while it fades out. */
  const [shown, setShown] = useState(start.project ?? 0);
  const [panelH, setPanelH] = useState(0);
  /** Height of the part of the panel that shows before it is opened: name plus the first section. */
  const [closedH, setClosedH] = useState(112);
  /** Skip the first transition so a story or deep link starts in place. */
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const measure = () => setSize({ W: el.clientWidth, H: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (W === 0) return;
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, [W]);

  const narrow = W < NARROW;
  const count = projects.length;

  const covers = useMemo(() => coverRects(count, W, H), [count, W, H]);
  const aspects = useMemo(() => projects.map((p) => p.shots.map((s) => s.w / s.h)), [projects]);
  /** Room kept free at the bottom for the closed panel and the dots. */
  const reserve = Math.max(152, closedH + 40);
  const mosaics = useMemo(() => {
    const area = mosaicArea(W, H, reserve);
    return aspects.map((a) => mosaicRects(a, area));
  }, [aspects, W, H, reserve]);
  const strip = useMemo(
    () => (project != null && shot != null ? filmstripRects(aspects[project], shot, W, H, reserve) : null),
    [aspects, project, shot, W, H, reserve],
  );
  const restStrips = useMemo(() => aspects.map((a) => filmstripRects(a, 0, W, H, reserve)), [aspects, W, H, reserve]);

  const open = useCallback(
    (index: number) => {
      setOverlay(null);
      setDetails(false);
      setShown(index);
      setProject(index);
      setShot(narrow ? 0 : null);
    },
    [narrow],
  );

  const goHome = useCallback(() => {
    setProject(null);
    setShot(null);
    setDetails(false);
    setOverlay(null);
  }, []);

  /** About and Resume share one place: opening one closes the other and any open project. */
  const toggleOverlay = useCallback((name: ShowcaseOverlay) => {
    setOverlay((current) => (current === name ? null : name));
    setProject(null);
    setShot(null);
    setDetails(false);
  }, []);

  const stepProject = useCallback(
    (dir: 1 | -1) => {
      setProject((p) => {
        if (p == null) return p;
        const next = Math.min(count - 1, Math.max(0, p + dir));
        setShown(next);
        return next;
      });
    },
    [count],
  );

  const stepShot = useCallback(
    (dir: 1 | -1) => {
      if (project == null) return;
      const total = projects[project].shots.length;
      setShot((s) => (s == null ? s : Math.min(total - 1, Math.max(0, s + dir))));
    },
    [project, projects],
  );

  /** One step back: an overlay, then details, then filmstrip, then the project. */
  const back = useCallback(() => {
    if (overlayOpen) setOverlay(null);
    else if (details) setDetails(false);
    else if (shot != null && !narrow) setShot(null);
    else goHome();
  }, [overlayOpen, details, shot, narrow, goHome]);

  /** Set when a change did not come from the visitor, so it must not add a history entry. */
  const quiet = useRef(false);

  // Follow the location when it changes from outside (browser back and forward, an edited URL).
  const locProject = location?.project ?? null;
  const locShot = location?.shot ?? null;
  const locOverlay = location?.overlay ?? null;
  const hasLocation = location != null;
  const firstLocation = useRef(true);
  useEffect(() => {
    if (firstLocation.current) {
      firstLocation.current = false;
      return;
    }
    if (!hasLocation) return;
    const next = resolve({ project: locProject, shot: locShot, overlay: locOverlay });
    if (next.project === project && next.shot === shot && next.overlay === overlay) return;
    quiet.current = true;
    setDetails(false);
    setOverlay(next.overlay);
    setProject(next.project);
    setShot(next.shot);
    if (next.project != null) setShown(next.project);
    // Only a change of location should run this; the current state is read, not watched.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [hasLocation, locProject, locShot, locOverlay, resolve]);

  // On a phone a project has no mosaic: it is always on a picture.
  useEffect(() => {
    if (W === 0 || !narrow || project == null || shot != null) return;
    quiet.current = true;
    setShot(0);
  }, [W, narrow, project, shot]);

  // Tell the outside where the visitor is now.
  const reported = useRef({ project, shot, overlay });
  useEffect(() => {
    const prev = reported.current;
    if (prev.project === project && prev.shot === shot && prev.overlay === overlay) return;
    reported.current = { project, shot, overlay };
    const sideways =
      prev.overlay === overlay &&
      prev.project != null &&
      project != null &&
      (prev.project !== project || (prev.shot != null && shot != null));
    const mode = quiet.current || sideways ? 'replace' : 'push';
    quiet.current = false;
    onLocationChange?.(
      { project: project == null ? null : projects[project].id, shot: shot == null ? null : shot + 1, overlay },
      mode,
    );
  }, [project, shot, overlay, projects, onLocationChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const root = rootRef.current;
      if (!root) return;
      const active = document.activeElement;
      if (active && active !== document.body && !root.contains(active)) return;
      if (e.key === 'Escape') {
        if (project != null || overlayOpen) {
          e.preventDefault();
          back();
        }
        return;
      }
      if (project == null || overlayOpen || details) return;
      if (shot != null) {
        if (e.key === 'ArrowRight') stepShot(1);
        if (e.key === 'ArrowLeft') stepShot(-1);
      } else {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') stepProject(1);
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') stepProject(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, shot, details, overlayOpen, back, stepShot, stepProject]);

  // Keyboard users land on the panel when a project opens and back on its cover when it closes.
  const lastProject = useRef<number | null>(start.project);
  useEffect(() => {
    if (!ready) return;
    if (project != null && lastProject.current == null) toggleRef.current?.focus({ preventScroll: true });
    if (project == null && lastProject.current != null) coverRefs.current[lastProject.current]?.focus({ preventScroll: true });
    lastProject.current = project;
  }, [project, ready]);

  useLayoutEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const measure = () => {
      setPanelH(el.scrollHeight);
      const first = firstSectionRef.current;
      if (first) setClosedH(first.offsetTop + first.offsetHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [shown]);

  const onWheel = (e: WheelEvent) => {
    if (project == null || overlayOpen || details) return;
    const now = performance.now();
    if (now < wheelLock.current) return;
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(d) < 24) return;
    wheelLock.current = now + (shot == null ? 750 : 380);
    if (shot == null) stepProject(d > 0 ? 1 : -1);
    else stepShot(d > 0 ? 1 : -1);
  };

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || project == null || shot == null || details || overlayOpen) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) stepShot(dx < 0 ? 1 : -1);
  };

  const dur = reduced || !ready ? 0 : 900;
  const fade = reduced || !ready ? 0 : 450;

  function shotStyle(pi: number, si: number): CSSProperties {
    const base = mosaics[pi][si];
    let rect: Rect;
    let opacity = 1;
    let delay = 0;
    if (project === pi) {
      if (strip) rect = strip[si];
      else {
        rect = base;
        delay = si * 16;
      }
    } else if (project == null) {
      opacity = 0;
      if (narrow) {
        const r = restStrips[pi][si];
        rect = { ...r, y: r.y + 24 };
      } else rect = restOnCover(aspects[pi][si], covers.rects[pi]);
    } else {
      opacity = 0;
      rect = { ...base, y: base.y + (pi < project ? -1 : 1) * H * 0.22 };
    }
    const scale = base.w > 0 ? rect.w / base.w : 1;
    return {
      width: base.w,
      height: base.h,
      opacity,
      zIndex: project === pi && shot === si ? 200 : 100 - si,
      transform: `translate3d(${rect.x}px, ${rect.y}px, 0) scale(${scale})`,
      transition: `transform ${dur}ms ${EASE} ${reduced ? 0 : delay}ms, opacity ${fade}ms ease ${opacity ? delay : 0}ms`,
    };
  }

  const current = projects[shown];
  const panelTopClosed = H - reserve;
  const panelTopOpen = Math.max(96, Math.min(H * 0.41, H - panelH - 32));
  const panelTop = details ? panelTopOpen : panelTopClosed;
  const inProject = project != null;
  const leftIsClose = narrow && inProject;

  return (
    <div
      ref={rootRef}
      onWheel={onWheel}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className={cn(
        'overflow-hidden bg-background font-sans text-foreground select-none',
        fill === 'viewport' ? 'relative h-svh w-full' : 'absolute inset-0',
        className,
      )}
    >
      {/* Top bar */}
      <nav
        aria-label="Primary"
        className="pointer-events-none absolute inset-x-4 top-4 z-40 grid grid-cols-[1fr_auto_1fr] items-start text-[15px] leading-[21px]"
      >
        <i
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-4 -top-4 -z-10 h-24 bg-linear-to-b from-background to-transparent"
        />
        <div className="justify-self-start">
          {leftIsClose ? (
            <button type="button" onClick={goHome} className="pointer-events-auto cursor-zoom-out text-foreground/50 hover:text-foreground">
              Close
            </button>
          ) : hasResume ? (
            <button
              type="button"
              aria-pressed={overlay === 'resume'}
              onClick={() => toggleOverlay('resume')}
              className={cn(
                'pointer-events-auto hover:text-foreground',
                overlay === 'resume' ? 'cursor-zoom-out text-foreground/80' : 'cursor-zoom-in text-foreground/50',
              )}
            >
              {resumeLabel}
            </button>
          ) : leftLink ? (
            <a href={leftLink.href} className="pointer-events-auto text-foreground/50 hover:text-foreground">
              {leftLink.label}
            </a>
          ) : null}
        </div>
        <button
          type="button"
          onClick={goHome}
          aria-label={`${brand}, ${tagline}. Back to all work`}
          className={cn('pointer-events-auto text-center', inProject || overlayOpen ? 'cursor-zoom-out' : 'cursor-default')}
        >
          <b className="block font-extrabold text-foreground/70">{brand}</b>
          <span className="block text-foreground/45">{tagline}</span>
        </button>
        <button
          type="button"
          aria-pressed={overlay === 'about'}
          onClick={() => toggleOverlay('about')}
          className={cn(
            'pointer-events-auto justify-self-end hover:text-foreground',
            overlay === 'about' ? 'cursor-zoom-out text-foreground/80' : 'cursor-zoom-in text-foreground/50',
          )}
        >
          {aboutLabel}
        </button>
      </nav>

      {/* Covers */}
      <div
        aria-hidden={inProject || overlayOpen}
        className={cn('absolute inset-0', narrow ? 'overflow-y-auto' : 'overflow-hidden', (inProject || overlayOpen) && 'pointer-events-none')}
        style={{
          filter: overlayOpen ? 'blur(18px)' : 'none',
          opacity: overlayOpen ? 0.3 : 1,
          transition: `filter ${fade}ms ease, opacity ${fade}ms ease`,
        }}
      >
        <ul className="relative m-0 list-none p-0" style={{ height: covers.contentH }}>
          {projects.map((p, i) => {
            const r = covers.rects[i];
            return (
              <li key={p.id} className="absolute top-0 left-0" style={{ transform: `translate3d(${r.x}px, ${r.y}px, 0)`, width: r.w }}>
                <button
                  ref={(el) => {
                    coverRefs.current[i] = el;
                  }}
                  type="button"
                  tabIndex={inProject || overlayOpen ? -1 : 0}
                  onClick={() => open(i)}
                  className="group block w-full cursor-zoom-in text-center outline-none"
                  style={{
                    opacity: inProject ? 0 : 1,
                    transform: inProject ? 'scale(0.96)' : 'none',
                    transition: `opacity ${reduced || !ready ? 0 : 320}ms ease, transform ${dur}ms ${EASE}`,
                  }}
                >
                  <span className="block overflow-hidden bg-muted group-focus-visible:ring-2 group-focus-visible:ring-ring" style={{ height: r.h }}>
                    <img
                      src={p.cover.src}
                      alt={p.cover.alt}
                      draggable={false}
                      className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      style={{ objectPosition: p.cover.position ?? '50% 50%' }}
                    />
                  </span>
                  <span className="mt-2.5 block text-[15px] leading-[21px] text-foreground/65">{p.name}</span>
                  <span className="block text-[15px] leading-[21px] text-foreground/40">{p.category}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Click anywhere empty to step back */}
      {inProject ? (
        <button type="button" aria-label="Back" tabIndex={-1} onClick={back} className="absolute inset-0 z-10 cursor-zoom-out" />
      ) : null}

      {/* Pictures: every one is mounted once and only its transform changes */}
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          filter: details ? 'blur(16px)' : 'none',
          opacity: details ? 0.3 : 1,
          transform: details ? 'scale(0.92)' : 'none',
          transition: `filter ${fade}ms ease, opacity ${fade}ms ease, transform ${dur}ms ${EASE}`,
        }}
      >
        {W > 0
          ? projects.map((p, pi) =>
              p.shots.map((s, si) => {
                const active = project === pi && !details;
                const selected = active && shot === si;
                const near = project === pi && shot != null && Math.abs(shot - si) <= 1;
                return (
                  <button
                    key={s.id}
                    type="button"
                    tabIndex={active ? 0 : -1}
                    aria-hidden={!active}
                    aria-label={`${p.name}, picture ${si + 1} of ${p.shots.length}: ${s.alt}`}
                    aria-current={selected ? 'true' : undefined}
                    onClick={() => (selected && !narrow ? setShot(null) : setShot(si))}
                    className={cn(
                      'absolute top-0 left-0 origin-top-left overflow-hidden bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      active ? 'pointer-events-auto' : 'pointer-events-none',
                      selected ? 'cursor-zoom-out' : 'cursor-zoom-in',
                    )}
                    style={shotStyle(pi, si)}
                  >
                    <img src={s.thumb} alt="" draggable={false} decoding="async" className="absolute inset-0 size-full object-cover" />
                    {s.kind === 'video' && project === pi ? (
                      <video
                        src={s.src}
                        poster={s.thumb}
                        muted
                        loop
                        playsInline
                        autoPlay={!reduced}
                        controls={reduced && selected}
                        className="absolute inset-0 size-full object-cover"
                      />
                    ) : null}
                    {s.kind === 'image' && near ? (
                      <img src={s.src} alt="" draggable={false} decoding="async" className="absolute inset-0 size-full object-cover" />
                    ) : null}
                  </button>
                );
              }),
            )
          : null}
      </div>

      {/* Project panel */}
      <div
        className={cn('absolute left-1/2 z-30 w-[min(398px,calc(100%-32px))]', !inProject && 'pointer-events-none')}
        style={{
          top: 0,
          transform: `translate3d(-50%, ${inProject ? panelTop : panelTopClosed + 24}px, 0)`,
          opacity: inProject ? 1 : 0,
          transition: `transform ${dur}ms ${EASE}, opacity ${fade}ms ease ${inProject && !reduced && ready ? 250 : 0}ms`,
          maxHeight: details ? H - panelTopOpen - 16 : undefined,
          overflowY: details ? 'auto' : 'visible',
        }}
      >
        {current ? (
          <section ref={panelRef} aria-label={`${current.name} details`} aria-hidden={!inProject} className="relative select-text pb-2">
            <h2 className="text-[15px] leading-[21px] font-extrabold text-foreground/70">
              {current.name}
              {current.years ? <sup className="ml-1 align-super text-[9px] font-normal text-foreground/50">{current.years}</sup> : null}
            </h2>
            <div className="mt-5 flex flex-col gap-5">
              {current.sections.map((section, i) => (
                <div
                  key={section.label}
                  ref={i === 0 ? firstSectionRef : undefined}
                  aria-hidden={i > 0 && !details}
                  style={
                    i === 0
                      ? undefined
                      : {
                          opacity: details ? 1 : 0,
                          visibility: details ? 'visible' : 'hidden',
                          transition: `opacity ${fade}ms ease ${details ? 120 : 0}ms, visibility 0s linear ${details ? 0 : fade}ms`,
                        }
                  }
                >
                  {i === 0 ? (
                    <button
                      ref={toggleRef}
                      type="button"
                      tabIndex={inProject ? 0 : -1}
                      aria-expanded={details}
                      onClick={() => setDetails((d) => !d)}
                      className={cn(label, 'mb-1 flex items-center gap-0.5 outline-none hover:text-foreground focus-visible:underline')}
                    >
                      {section.label}
                      <ChevronDown aria-hidden="true" className={cn('size-2.5 transition-transform duration-300', details && 'rotate-180')} />
                    </button>
                  ) : (
                    <h3 className={cn(label, 'mb-1')}>{section.label}</h3>
                  )}
                  <SectionBody section={section} />
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {/* Which project you are on */}
      <div
        className={cn('absolute inset-x-0 bottom-3 z-30 flex justify-center gap-1', (!inProject || details) && 'pointer-events-none')}
        style={{ opacity: inProject && !details ? 1 : 0, transition: `opacity ${fade}ms ease` }}
      >
        {projects.map((p, i) => (
          <button
            key={p.id}
            type="button"
            tabIndex={inProject && !details ? 0 : -1}
            aria-label={`Go to ${p.name}`}
            aria-current={project === i ? 'true' : undefined}
            onClick={() => {
              setShown(i);
              setProject(i);
              setShot(narrow ? 0 : null);
            }}
            className="group grid size-3 place-items-center outline-none"
          >
            <span className={cn('size-1 rounded-full transition-colors group-focus-visible:ring-2 group-focus-visible:ring-ring', project === i ? 'bg-foreground/70' : 'bg-foreground/20')} />
          </button>
        ))}
      </div>

      {/* About and Resume share the same overlay */}
      <Overlay open={overlay === 'about'} name={aboutLabel} blocks={about} onClose={() => setOverlay(null)} fade={fade} dur={dur} />
      {resume?.length ? (
        <Overlay open={overlay === 'resume'} name={resumeLabel} blocks={resume} onClose={() => setOverlay(null)} fade={fade} dur={dur} />
      ) : null}
    </div>
  );
}

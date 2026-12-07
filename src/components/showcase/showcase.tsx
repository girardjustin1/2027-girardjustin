import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';
import { ArrowDown, ArrowUpRight, X } from 'lucide-react';

import { useHoverIntent } from '@/lib/use-hover-intent';
import { cn } from '@/lib/utils';

import './showcase.css';

import {
  NARROW,
  coverRects,
  fitOnCover,
  filmstripLayout,
  mosaicArea,
  mosaicRects,
  nearestShot,
  parsePosition,
  shotRadius,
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
  /**
   * The cover. `shot` is the index of the picture it is taken from: closing the project stacks every
   * picture back under that one. Without it the picture with the same `src` is used, else the first.
   */
  cover: { src: string; alt: string; position?: string; shot?: number };
  shots: ShowcaseShot[];
  /**
   * The picture that takes the exact middle of the mosaic (its index in `shots`). Nine pictures of one
   * shape then sit as three rows of three around it. A project's video still wins the middle.
   */
  middle?: number;
  /**
   * Links under the mosaic, such as the project's Storybook. They show where "Scroll for details" would
   * be, so only when the details sheet is off (`showDetails={false}`). Each opens in a new tab.
   */
  links?: { label: string; href: string }[];
  /** The first section stays visible under the mosaic; the rest appear when the panel is opened. */
  sections: ShowcaseSection[];
};

export type ShowcaseAboutBlock =
  | { kind: 'text'; label?: string; paragraphs: string[] }
  | { kind: 'columns'; columns: { label: string; items: string[] }[] }
  | { kind: 'pills'; label: string; items: string[] }
  | { kind: 'links'; label: string; lines: { text?: string; links?: { label: string; href: string }[] }[] }
  /** Anything of your own. `wide` lets it out of the text column, to 90% of the window's width (the resume's pages). */
  | { kind: 'node'; label?: string; node: ReactNode; wide?: boolean }
  | { kind: 'roles'; label: string; roles: ShowcaseRole[] };

/** One entry of a work or education history. */
export type ShowcaseRole = { org: string; title: string; dates?: string; location?: string; points?: string[] };

/** A cover's place on the page under the Showcase, in window coordinates, with its corner radius. */
export type ShowcaseCoverRect = Rect & { radius?: number };

export type ShowcaseOutside = {
  /** Where a project's cover is right now, or null if the page has none. With `reveal`, the page first scrolls it into view. */
  coverRect: (projectId: string, reveal?: boolean) => ShowcaseCoverRect | null;
  /** The pictures have folded back (or an overlay has closed): the Showcase can be taken away. */
  onClosed: () => void;
  /** Open the starting project with its pictures flying out of the cover. False: start in place. */
  animateIn?: boolean;
};

export type ShowcaseProps = {
  brand: string;
  tagline: string;
  /** Left side of the top bar, when there is no `resume` to open. */
  leftLink?: { label: string; href: string };
  /** The resume, shown in the same overlay as About. Its button takes the left side of the top bar. */
  resume?: ShowcaseAboutBlock[];
  resumeLabel?: string;
  aboutLabel?: string;
  /**
   * The words under a project's pictures that lead to its details: on a wide screen, where scrolling
   * leads through the pictures one by one and then into the details ("Scroll for details"), and on
   * a phone, where a tap does ("Project details"). Either way it is also a button, which skips
   * straight to the details.
   */
  detailsLabel?: string;
  detailsTapLabel?: string;
  /** What the details sheet is called (it follows the project's name, for screen readers). */
  detailsTitle?: string;
  /**
   * Whether a project has its details sheet. Default true. With `false` the sheet is out of reach
   * (no "Scroll for details", an address that names the details shows the project): scrolling past
   * the last picture, or stepping on from it, goes back to all the project's pictures instead.
   * (The landing page's showcase has them off since Dec 3 2026: Justin is keeping the sheet for later.)
   */
  showDetails?: boolean;
  /**
   * How About and Resume arrive. 'blur' (default): the text fades in over the blurred covers.
   * 'wipe' (draft): a sheet rises over the covers, then a large heading and the text come up in turn.
   */
  overlayMotion?: 'blur' | 'wipe';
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
   * close); 'replace' is a step sideways (the next picture), so Back does not have to
   * walk through every picture.
   */
  onLocationChange?: (location: ShowcaseLocation, mode: 'push' | 'replace') => void;
  /** 'viewport' fills the screen; 'container' fills the nearest positioned parent; 'fixed' lies over the page. */
  fill?: 'viewport' | 'container' | 'fixed';
  /**
   * The covers live outside this Showcase, on a page underneath it (use with `fill="fixed"`). It then
   * shows no covers of its own: a project's pictures fly out of the place its cover has on that page
   * and fold back onto it, and the page shows through while they do.
   */
  outside?: ShowcaseOutside;
  className?: string;
};

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
/** Spring rates (1/s): a slow one for settling and stepping, a quick one for following the hand. */
/** How a cover grows and narrows: a gentle start, so a row that changes its mind does not twitch. */
const COVER_EASE = 'cubic-bezier(0.5, 0, 0.15, 1)';
/** How long the pointer has to stay on a cover before it grows, and how long the row waits before it relaxes. */
const HOVER_WAIT = 110;
const LEAVE_WAIT = 180;
/** A pointer moving faster than this (px per ms) is passing through, not arriving. */
const HOVER_RUSH = 0.45;
const SOFT = 6;
const FOLLOW = 9;
/**
 * How far the filmstrip travels for each pixel the wheel reports, and the most one wheel event may
 * move it. Well under 1 so a swipe carries the row about one picture, not across the whole project.
 */
const WHEEL_GAIN = 0.4;
const WHEEL_MAX = 180;
/** Travel (px) that is enough to carry on to the next picture when the hand lets go. */
const PUSH = 36;
/** How far past the ends the strip may be pulled before it springs back. */
const OVERPULL = 90;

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
    <div data-wide={block.wide ? '' : undefined} className={cn(block.wide && 'relative left-1/2 w-[90vw] -translate-x-1/2')}>
      {block.label ? <h3 className={cn(label, 'mb-1.5')}>{block.label}</h3> : null}
      {block.node}
    </div>
  );
}

/** The gap between two pictures in the phone's list, in px. */
const LIST_GAP = 12;

/** The sheet's own easing: slow to leave, quick through the middle, slow to arrive. */
const SHEET = 'cubic-bezier(0.76, 0, 0.24, 1)';

/**
 * A column of text over the covers. Clicking beside it closes it.
 * With `wipe`, a sheet has already covered the screen: the name comes up as a large heading out of a
 * mask, then each block rises in turn.
 */
function Overlay({
  open,
  name,
  blocks,
  onClose,
  fade,
  dur,
  wipe = false,
}: {
  open: boolean;
  name: string;
  blocks: ShowcaseAboutBlock[];
  onClose: () => void;
  fade: number;
  dur: number;
  wipe?: boolean;
}) {
  const still = dur === 0;
  const flush = blocks.some((block) => block.kind === 'node' && block.wide);
  const rise = (index: number): CSSProperties =>
    wipe
      ? {
          opacity: open ? 1 : 0,
          transform: open ? 'none' : 'translateY(22px)',
          transition: still
            ? 'none'
            : open
              ? `opacity 700ms ease ${620 + index * 70}ms, transform 900ms ${EASE} ${620 + index * 70}ms`
              : 'opacity 160ms ease, transform 0ms linear 200ms',
        }
      : {};
  return (
    <div
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn('absolute inset-0 z-30 overflow-y-auto', open ? 'cursor-zoom-out' : 'pointer-events-none')}
      style={
        wipe
          ? { visibility: open ? 'visible' : 'hidden', transition: `visibility 0s linear ${open || still ? 0 : 220}ms` }
          : {
              opacity: open ? 1 : 0,
              visibility: open ? 'visible' : 'hidden',
              transition: `opacity ${fade}ms ease, visibility 0s linear ${open ? 0 : fade}ms`,
            }
      }
    >
      <section
        aria-label={name}
        className={cn(
          'mx-auto flex w-[min(398px,calc(100%-32px))] cursor-auto flex-col gap-7 select-text',
          // A wide block (the resume's pages) may pin something to the bottom of the screen (its download
          // button). Room left under the block would let that come to rest above the bottom edge at the
          // end of the scroll, so there is none: it stays where it is all the way down.
          flush ? 'pb-0' : 'pb-16',
          wipe ? 'pt-[clamp(96px,14vh,150px)]' : 'pt-[100px]',
        )}
        style={wipe ? undefined : { transform: open ? 'none' : 'translateY(16px)', transition: `transform ${dur}ms ${EASE}` }}
      >
        {wipe ? (
          <h2 className="-mx-[40vw] mb-[clamp(20px,5vh,56px)] overflow-hidden pb-[0.12em] text-center font-heading text-[clamp(44px,5.625vw,81px)] leading-none font-medium tracking-[-0.01em] text-foreground">
            <span
              className="block"
              style={{
                transform: open ? 'none' : 'translateY(112%)',
                transition: still ? 'none' : open ? `transform 1000ms ${EASE} 460ms` : 'transform 0ms linear 220ms',
              }}
            >
              {name}
            </span>
          </h2>
        ) : null}
        {blocks.map((block, i) => (
          <div key={i} style={rise(i)}>
            <AboutBlock block={block} />
          </div>
        ))}
      </section>
    </div>
  );
}

/** A project's links (its Storybooks), each opening in a new tab: under the mosaic, or at the foot of the phone's list. */
function ProjectLinks({ links, reachable, className }: { links: { label: string; href: string }[]; reachable: boolean; className?: string }) {
  return (
    <p className={cn('m-0 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 py-2 text-[clamp(16px,1.35vw,21px)] font-medium tracking-[-0.01em]', className)}>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          tabIndex={reachable ? 0 : -1}
          data-cursor="dot"
          className="inline-flex items-center gap-1.5 text-foreground underline decoration-foreground/30 underline-offset-4 outline-offset-4 transition-opacity duration-300 hover:opacity-70"
        >
          {link.label}
          <ArrowUpRight aria-hidden="true" className="size-[1em]" strokeWidth={1.75} />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </p>
  );
}

/**
 * A one-screen portfolio. Covers sit in a row; opening one sends its pictures out of the cover into a
 * justified mosaic, with "Scroll for details" and a hopping arrow underneath: a button that opens the
 * project's details sheet. With all of a project's pictures in view, scrolling (or the down and up
 * arrows) leads to the next project and back to the one before. A picture opens into a filmstrip
 * that follows the scroll and settles on a picture; scrolling on past the last one opens the
 * details, and back before the first returns to all the pictures. Closing a project stacks its
 * pictures back under the cover, the cover's own picture on top. Escape steps back out.
 * `showDetails={false}` puts the details sheet out of reach: no words under the pictures, and past
 * the last picture the way leads back to all of them.
 */
export function Showcase({
  brand,
  tagline,
  leftLink,
  resume,
  resumeLabel = 'Resume',
  aboutLabel = 'About',
  detailsLabel = 'Scroll for details',
  detailsTapLabel = 'Project details',
  detailsTitle = 'Project details',
  showDetails = true,
  overlayMotion = 'blur',
  projects,
  about,
  initial,
  location,
  onLocationChange,
  fill = 'viewport',
  outside,
  className,
}: ShowcaseProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const coverRefs = useRef<(HTMLButtonElement | null)[]>([]);
  /** The covers' own scroller (phones only), so pictures can be stacked on a cover that has been scrolled. */
  const coversRef = useRef<HTMLDivElement>(null);
  /** One layer per project. In the filmstrip the whole layer slides; its pictures stay put inside it. */
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  /**
   * The filmstrip's motion. `s` is the strip position under the middle of the screen, `target` where it
   * is heading, `v` its speed. A critically damped spring carries `s` to `target`, so every move starts
   * and ends gently, whether it comes from the wheel, a finger, a key or a click.
   */
  const motion = useRef({
    s: 0,
    v: 0,
    target: 0,
    omega: SOFT,
    raf: 0,
    last: 0,
    /** The picture the strip last came to rest on. */
    anchor: 0,
    /** True while the wheel or a finger is leading: the selection then follows the strip. */
    following: false,
    idle: 0 as ReturnType<typeof setTimeout> | 0,
    /**
     * The picture this code last selected by itself, and when. React may deliver such selections late
     * and out of step with the strip, so for a moment they are not treated as a request to go there.
     */
    want: null as number | null,
    wantAt: 0,
  });
  const wheel = useRef({ last: 0, sum: 0, used: false, lock: 0, edge: 0, prev: 0 });
  /** The wheel over the open details sheet: pulling up again from its very top closes it. */
  const sheetWheel = useRef({ last: 0, sum: 0, fromTop: false, lock: 0 });
  /** True for the one scroll event that follows a scroll position set from code. */
  const scrollSet = useRef(false);
  const touch = useRef<{ x: number; y: number; target: number; dragging: boolean } | null>(null);
  const reduced = usePrefersReducedMotion();

  const hasResume = Boolean(resume?.length);
  /** A location in the component's own terms: indexes, with unknown ids and out-of-range numbers made safe. */
  const resolve = useCallback(
    (loc: ShowcaseLocation) => {
      const none = { project: null as number | null, shot: null as number | null, overlay: null as ShowcaseOverlay | null, details: false };
      if (loc.overlay === 'about' || (loc.overlay === 'resume' && hasResume)) return { ...none, overlay: loc.overlay };
      const pi = loc.project == null ? -1 : projects.findIndex((p) => p.id === loc.project);
      if (pi < 0) return none;
      const total = projects[pi].shots.length;
      const si = loc.shot == null || total === 0 ? null : Math.min(total, Math.max(1, Math.round(loc.shot))) - 1;
      const sheet = showDetails && Boolean(loc.details);
      return { ...none, project: pi, shot: sheet ? null : si, details: sheet };
    },
    [projects, hasResume, showDetails],
  );
  const [target] = useState(() =>
    location
      ? resolve(location)
      : {
          project: initial?.project ?? null,
          shot: initial?.project != null ? (initial?.shot ?? null) : null,
          overlay: (initial?.about ? 'about' : initial?.resume && hasResume ? 'resume' : null) as ShowcaseOverlay | null,
          details: showDetails && Boolean(initial?.details),
        },
  );
  /** Over a page, a project can start folded on its cover there and fly out once this has been laid out. */
  const [takeoff] = useState(() => (outside?.animateIn && target.project != null && target.shot == null ? target.project : null));
  const [start] = useState(() => (takeoff != null ? { project: null, shot: null, overlay: null, details: false } : target));
  const external = outside != null;
  const outsideRef = useRef(outside);
  useEffect(() => {
    outsideRef.current = outside;
  });
  /** Each project's cover on the page underneath, measured when this opens and again when a project closes. */
  const [outsideRects, setOutsideRects] = useState<(ShowcaseCoverRect | null)[] | null>(null);

  const [{ W, H }, setSize] = useState({ W: 0, H: 0 });
  const [project, setProject] = useState<number | null>(start.project);
  const [shot, setShot] = useState<number | null>(start.shot);
  const [details, setDetails] = useState(Boolean(start.details && start.project != null));
  const [overlay, setOverlay] = useState<ShowcaseOverlay | null>(start.overlay);
  const overlayOpen = overlay != null;
  /** Last opened project, so the panel keeps its content while it fades out. */
  const [shown, setShown] = useState(start.project ?? takeoff ?? 0);
  /** Height of the part of the panel that shows before it is opened: name plus the first section. */
  const [closedH, setClosedH] = useState(112);
  /** Skip the first transition so a story or deep link starts in place. */
  const [ready, setReady] = useState(false);
  /** Opened on the covers: they rise in one after another. A deep link into a project or an overlay skips it. */
  const [entrance] = useState(start.project == null && start.overlay == null);
  /**
   * The cover under the pointer (or reached with the keyboard): it grows wide and the others narrow.
   * Hover with intent, so a pointer rushing across the row moves nothing.
   */
  const hover = useHoverIntent({ wait: HOVER_WAIT, leave: LEAVE_WAIT, rush: HOVER_RUSH });
  const hovered = hover.hovered;
  const setHover = hover.set;
  /** False while a closed project's pictures are still gathering on their cover: the covers hold still until then. */
  const [settled, setSettled] = useState(start.project == null);
  /** A cover's place at the moment it was clicked, which may be part-way through growing. */
  const [launch, setLaunch] = useState<{ index: number; rect: Rect } | null>(null);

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

  const grown = settled && project == null && overlay == null && !reduced && !narrow ? hovered : null;
  const covers = useMemo(() => coverRects(count, W, H, grown), [count, W, H, grown]);
  const aspects = useMemo(() => projects.map((p) => p.shots.map((s) => s.w / s.h)), [projects]);
  /** Room kept free at the bottom for the words that lead to the details. */
  const reserve = Math.max(152, closedH + 40);
  const mosaics = useMemo(() => {
    const area = mosaicArea(W, H, reserve);
    // A project's video is the one thing that moves, so it takes the middle of the mosaic; without one,
    // the picture the project names as its middle does.
    return aspects.map((a, pi) => {
      const video = projects[pi].shots.findIndex((s) => s.kind === 'video');
      return mosaicRects(a, area, video >= 0 ? video : projects[pi].middle);
    });
  }, [aspects, projects, W, H, reserve]);
  const strips = useMemo(() => aspects.map((a) => filmstripLayout(a, W, H, reserve)), [aspects, W, H, reserve]);
  /**
   * The phone's list of a project's pictures (see `listed`): where each stands, in the list's own
   * measure, as if the list were not scrolled. The first stands where the row would have put it, in
   * the middle of the screen, and the rest follow below it, each the same width.
   */
  const lists = useMemo(
    () =>
      projects.map((p, pi) => {
        const first = strips[pi].rects[0];
        if (!first) return { pad: LIST_GAP, rects: [] as Rect[] };
        const pad = Math.max(LIST_GAP, first.y);
        let y = pad;
        const rects = p.shots.map((s) => {
          const rect: Rect = { x: (W - first.w) / 2, y, w: first.w, h: (first.w * s.h) / s.w };
          y += rect.h + LIST_GAP;
          return rect;
        });
        return { pad, rects };
      }),
    [projects, strips, W],
  );
  /** Which picture each cover shows, and every picture folded away under its cover. */
  const coverShots = useMemo(
    () =>
      projects.map((p) => {
        if (p.cover.shot != null && p.shots[p.cover.shot]) return p.cover.shot;
        const same = p.shots.findIndex((s) => s.src === p.cover.src || s.thumb === p.cover.src);
        return Math.max(0, same);
      }),
    [projects],
  );
  const folded = useMemo(
    () =>
      projects.map((p, pi) => {
        const [px, py] = parsePosition(p.cover.position);
        const cover = outsideRects?.[pi] ?? (launch?.index === pi ? launch.rect : covers.rects[pi]);
        return aspects[pi].map((a) => fitOnCover(a, cover, px, py));
      }),
    [projects, aspects, covers, launch, outsideRects],
  );

  /** The project that was open before this one (null: the covers), to tell opening from stepping across. */
  const [trail, setTrail] = useState<{ now: number | null; before: number | null }>({ now: start.project, before: null });
  if (trail.now !== project) setTrail({ now: project, before: trail.now });
  const cameFrom = trail.now !== project ? trail.now : trail.before;

  const open = useCallback(
    (index: number) => {
      // The cover may be part-way through growing or narrowing. Put its pictures exactly where it is
      // right now, in one step, so they leave from there and not from where it was heading.
      const face = coverRefs.current[index]?.firstElementChild;
      const root = rootRef.current;
      const scroller = coversRef.current;
      if (face && root && scroller && !narrow && settled) {
        const box = face.getBoundingClientRect();
        const origin = root.getBoundingClientRect();
        const rect = { x: box.left - origin.left + scroller.scrollLeft, y: box.top - origin.top + scroller.scrollTop, w: box.width, h: box.height };
        flushSync(() => setLaunch({ index, rect }));
        // Reading a size makes the browser take that position in before the pictures are sent off.
        void root.offsetWidth;
      }
      setLaunch(null);
      setHover(null);
      setOverlay(null);
      setDetails(false);
      setShown(index);
      setProject(index);
      setShot(narrow ? 0 : null);
    },
    [narrow, settled, setHover],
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

  const stepShot = useCallback(
    (dir: 1 | -1) => {
      if (project == null) return;
      const total = projects[project].shots.length;
      motion.current.want = null;
      setShot((s) => (s == null ? s : Math.min(total - 1, Math.max(0, s + dir))));
    },
    [project, projects],
  );

  /** To the project after this one, or the one before: from all of one project's pictures to all of the next one's. */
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

  /** One step back: an overlay, then details, then filmstrip, then the project. */
  const back = useCallback(() => {
    if (overlayOpen) setOverlay(null);
    else if (details) setDetails(false);
    else if (shot != null && !narrow) setShot(null);
    else goHome();
  }, [overlayOpen, details, shot, narrow, goHome]);

  /** Set when a change did not come from the visitor, so it must not add a history entry. */
  const quiet = useRef(false);
  /**
   * Places reported to the outside that have not come back as `location` yet. When one does come
   * back it is only an echo: the visitor may already be two pictures further on, and following it
   * would pull them back.
   */
  const echoes = useRef<string[]>([]);

  // Follow the location when it changes from outside (browser back and forward, an edited URL).
  const locProject = location?.project ?? null;
  const locShot = location?.shot ?? null;
  const locOverlay = location?.overlay ?? null;
  const locDetails = Boolean(location?.details);
  const hasLocation = location != null;
  // The location last acted on. Comparing with it (and not counting runs) keeps this correct when
  // React runs an effect twice in development.
  const locKey = `${locProject}/${locShot}/${locOverlay}/${locDetails}`;
  const followed = useRef(locKey);
  useEffect(() => {
    if (followed.current === locKey) return;
    followed.current = locKey;
    if (!hasLocation) return;
    const echo = echoes.current.lastIndexOf(`${locProject}/${locShot}/${locOverlay}/${locDetails}`);
    if (echo >= 0) {
      echoes.current.splice(0, echo + 1);
      return;
    }
    echoes.current = [];
    const next = resolve({ project: locProject, shot: locShot, overlay: locOverlay, details: locDetails });
    if (next.project === project && (next.details || next.shot === shot) && next.overlay === overlay && next.details === details) return;
    quiet.current = true;
    motion.current.want = null;
    setDetails(next.details);
    setOverlay(next.overlay);
    setProject(next.project);
    // The sheet lies over whatever was open: opening or closing it leaves the picture where it was.
    if (!next.details && !(details && next.project === project)) setShot(next.shot);
    if (next.project != null) setShown(next.project);
    // Only a change of location should run this; the current state is read, not watched.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [hasLocation, locKey, locProject, locShot, locOverlay, locDetails, resolve]);

  // On a phone a project has no mosaic: it is always on a picture.
  useEffect(() => {
    if (W === 0 || !narrow || project == null || shot != null) return;
    quiet.current = true;
    setShot(0);
  }, [W, narrow, project, shot]);

  // Tell the outside where the visitor is now.
  const reported = useRef({ project, shot, overlay, details });
  useEffect(() => {
    const prev = reported.current;
    if (prev.project === project && prev.shot === shot && prev.overlay === overlay && prev.details === details) return;
    reported.current = { project, shot, overlay, details };
    // The details sheet is a step in and out, never sideways.
    const sideways =
      prev.details === details &&
      prev.overlay === overlay &&
      prev.project != null &&
      project != null &&
      (prev.project !== project || (prev.shot != null && shot != null));
    const mode = quiet.current || sideways ? 'replace' : 'push';
    quiet.current = false;
    if (!onLocationChange) return;
    const open = details && project != null;
    const next = { project: project == null ? null : projects[project].id, shot: shot == null || open ? null : shot + 1, overlay, details: open };
    echoes.current.push(`${next.project}/${next.shot}/${next.overlay}/${next.details}`);
    if (echoes.current.length > 24) echoes.current.shift();
    onLocationChange(next, mode);
  }, [project, shot, overlay, details, projects, onLocationChange]);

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
      // With one picture in view the arrows step through that project's pictures (without the details
      // sheet, stepping on from the last one goes back to all of them). With all of a project's
      // pictures in view, down and up step to the next project and the one before, as the wheel does.
      if (shot != null) {
        if (e.key === 'ArrowRight') {
          if (!showDetails && shot === projects[project].shots.length - 1) setShot(null);
          else stepShot(1);
        }
        if (e.key === 'ArrowLeft') stepShot(-1);
      } else if (!narrow) {
        if (e.key === 'ArrowDown') stepProject(1);
        if (e.key === 'ArrowUp') stepProject(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, shot, details, overlayOpen, back, stepShot, stepProject, showDetails, projects, narrow]);

  // Keyboard users land on the panel when a project opens and back on its cover when it closes.
  const lastProject = useRef<number | null>(start.project);
  useEffect(() => {
    if (!ready) return;
    if (project != null && lastProject.current == null) (toggleRef.current ?? panelRef.current)?.focus({ preventScroll: true });
    if (project == null && lastProject.current != null) coverRefs.current[lastProject.current]?.focus({ preventScroll: true });
    lastProject.current = project;
  }, [project, ready]);

  // The details sheet takes the keyboard when it opens and gives it back to its button when it closes.
  // (An address that leads straight to the details counts as opening them: the sheet takes the keyboard then too.)
  const sheetWas = useRef(false);
  useEffect(() => {
    if (!ready || sheetWas.current === details) return;
    sheetWas.current = details;
    if (details) {
      sheetRef.current?.scrollTo(0, 0);
      sheetRef.current?.focus({ preventScroll: true });
    } else if (project != null) toggleRef.current?.focus({ preventScroll: true });
  }, [details, ready, project]);

  useLayoutEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    const measure = () => setClosedH(el.scrollHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [shown]);

  const dur = reduced || !ready ? 0 : 900;
  const fade = reduced || !ready ? 0 : 450;

  /**
   * On a phone, over a page, an open project is a list: every picture, one under the other, full
   * width, scrolled up and down like any page (Justin, on his phone, Dec 3 2026: "put all the images
   * in a list or top down on this mobile view and we scroll vertically"). The pictures fly out of the
   * card to their places in that list, one after another down the screen, and fold back up into the
   * card the same way ("expand the images top down and then roll up bottom up"). The list itself (the
   * same pictures, in the same places, scrolling as a page does) comes up over them once they have
   * landed and goes at once when the project is closed; the pictures under it follow its scroll, so
   * they fold back from wherever the list was left.
   */
  const listed = external && narrow && project != null && !details;
  const [listIn, setListIn] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!listed) {
      setListIn(false);
      return;
    }
    const id = window.setTimeout(() => setListIn(true), dur ? dur + 60 : 0);
    return () => window.clearTimeout(id);
  }, [listed, dur]);
  // The list comes up with the picture that flew out of the card exactly where it landed, so nothing
  // jumps: the first picture stands in the middle of the screen (see the list's padding) with the rest
  // under it, and an address that names a later picture has the list scrolled to put that one there.
  const landed = useRef({ project, shot });
  useEffect(() => {
    landed.current = { project, shot };
  });
  /** The visitor has taken hold of the list: it is theirs to scroll from then on. */
  const listHeld = useRef(false);
  /** How far the list is scrolled when it opens on a given picture (with the layout as it is now). */
  const startTop = useRef<(pi: number, at: number) => number | null>(() => null);
  useLayoutEffect(() => {
    startTop.current = (pi, at) => {
      const inList = lists[pi]?.rects[at];
      const inRow = strips[pi]?.rects[at];
      return inList && inRow ? inList.y - inRow.y : null;
    };
  });
  useLayoutEffect(() => {
    const { project: pi, shot: at } = landed.current;
    listHeld.current = false;
    if (!listIn || pi == null || at == null || at === 0) return;
    const align = () => {
      const list = listRef.current;
      // The list is scrolled so that the picture opened on stands where the row would have put it.
      const top = startTop.current(pi, at);
      if (!list || top == null || listHeld.current) return;
      if (Math.abs(list.scrollTop - top) > 0.5) list.scrollTop = top;
    };
    align();
    // Loaded straight to a picture, the page is still settling (its size, its fonts, the picture's own
    // way there): put it right again once it has, unless the visitor has started scrolling.
    const again = [150, 500, 1200].map((ms) => window.setTimeout(align, ms));
    return () => again.forEach((id) => window.clearTimeout(id));
  }, [listIn]);

  // Over a page: note where its covers are, so the pictures can start folded on them.
  useLayoutEffect(() => {
    const page = outsideRef.current;
    if (!page) return;
    setOutsideRects(projects.map((p) => page.coverRect(p.id)));
  }, [projects]);

  // Over a page: once laid out, send the starting project's pictures out of its cover.
  const tookOff = useRef(false);
  useEffect(() => {
    if (takeoff == null || !ready || tookOff.current) return;
    tookOff.current = true;
    quiet.current = true;
    setShown(takeoff);
    setProject(takeoff);
    setShot(narrow ? 0 : null);
    if (target.details) setDetails(true);
  }, [takeoff, ready, narrow, target.details]);

  // Over a page: when a project closes, find its cover again (the page may bring it into view) so the
  // pictures fold onto where it is now. Runs before the screen is drawn, so they never aim at the old place.
  const openBefore = useRef<number | null>(start.project);
  useLayoutEffect(() => {
    const page = outsideRef.current;
    const was = openBefore.current;
    openBefore.current = project;
    if (!page || project != null || was == null) return;
    const rect = page.coverRect(projects[was].id, true);
    setOutsideRects((rects) => projects.map((_, i) => (i === was ? rect : (rects?.[i] ?? null))));
  }, [project, projects]);

  // Over a page: when everything is closed and the pictures have landed, say so.
  const everOpen = useRef(false);
  const closedFrom = useRef<'project' | 'overlay'>('overlay');
  useEffect(() => {
    if (!external) return;
    if (project != null || overlay != null) {
      everOpen.current = true;
      closedFrom.current = project != null ? 'project' : 'overlay';
      return;
    }
    if (!everOpen.current) return;
    const wait = closedFrom.current === 'project' ? (dur ? dur + 260 : 0) : fade;
    const id = setTimeout(() => outsideRef.current?.onClosed(), wait);
    return () => clearTimeout(id);
  }, [external, project, overlay, dur, fade]);

  // Back on the covers, wait for the pictures to gather before the covers may move again.
  if (project != null && settled) setSettled(false);
  useEffect(() => {
    if (project != null) return;
    const id = setTimeout(() => setSettled(true), dur ? dur + 520 : 0);
    return () => clearTimeout(id);
  }, [project, dur]);

  /** What the handlers below need to know, without being rebuilt on every change. */
  const live = useRef({ project, shot, details, overlayOpen, W, H, strips, reduced, showDetails });
  useEffect(() => {
    live.current = { project, shot, details, overlayOpen, W, H, strips, reduced, showDetails };
  });

  /** Runs the spring until the strip has reached its target. */
  const run = useCallback(() => {
    const m = motion.current;
    if (m.raf) return;
    const first = live.current;
    const layer = first.project == null ? null : layerRefs.current[first.project];
    if (!layer) return;
    // Pick up from wherever the layer is on screen, in case it is still flying in.
    const matrix = new DOMMatrixReadOnly(getComputedStyle(layer).transform);
    m.s = first.W / 2 - matrix.m41;
    layer.style.transition = 'none';
    m.last = performance.now();
    const frame = (now: number) => {
      const state = live.current;
      const el = state.project == null ? null : layerRefs.current[state.project];
      if (!el || state.shot == null) {
        m.raf = 0;
        return;
      }
      const dt = Math.min(0.05, (now - m.last) / 1000);
      m.last = now;
      // Exact step of a critically damped spring.
      const x = m.s - m.target;
      const k = (m.v + m.omega * x) * dt;
      const decay = Math.exp(-m.omega * dt);
      m.s = m.target + (x + k) * decay;
      m.v = (m.v - k * m.omega) * decay;
      const done = !m.following && Math.abs(m.s - m.target) < 0.4 && Math.abs(m.v) < 4;
      if (done) {
        m.s = m.target;
        m.v = 0;
      }
      el.style.transform = `translate3d(${state.W / 2 - m.s}px, 0, 0)`;
      if (m.following) {
        const near = nearestShot(state.strips[state.project!].centres, m.s);
        if (near !== state.shot) {
          m.want = near;
          m.wantAt = now;
          state.shot = near;
          setShot(near);
        }
      }
      m.raf = done ? 0 : requestAnimationFrame(frame);
    };
    m.raf = requestAnimationFrame(frame);
  }, []);

  /** The hand has let go: come to rest on a picture. A small push is enough to reach the next one. */
  const settle = useCallback(() => {
    const m = motion.current;
    const state = live.current;
    if (state.project == null || state.shot == null) return;
    const { centres } = state.strips[state.project];
    const travelled = m.target - centres[m.anchor];
    let to = nearestShot(centres, m.target);
    if (to === m.anchor && Math.abs(travelled) > PUSH) to = Math.min(centres.length - 1, Math.max(0, m.anchor + Math.sign(travelled)));
    m.following = false;
    m.target = centres[to];
    m.anchor = to;
    m.omega = SOFT;
    if (to !== state.shot) {
      m.want = to;
      m.wantAt = performance.now();
      state.shot = to;
      setShot(to);
    }
    run();
  }, [run]);

  /** Moves the strip by hand: the wheel, or a finger. */
  const pull = useCallback(
    (to: number) => {
      const m = motion.current;
      const state = live.current;
      if (state.project == null) return;
      const { centres } = state.strips[state.project];
      m.target = Math.min(centres[centres.length - 1] + OVERPULL, Math.max(centres[0] - OVERPULL, to));
      m.omega = FOLLOW;
      m.following = true;
      run();
    },
    [run],
  );

  // Put each project's layer where it belongs when the filmstrip opens, closes or is resized.
  const placed = useRef<{ project: number | null; inStrip: boolean }>({ project: null, inStrip: false });
  const inStrip = project != null && shot != null;
  useLayoutEffect(() => {
    const m = motion.current;
    const before = placed.current;
    const glide = `transform ${dur}ms ${EASE}`;
    const scroller = coversRef.current;
    // Back on the covers: scroll to the project that was open, so its pictures fold onto a cover in view.
    // Not over a page: there the covers are the page's own cards, and the pictures fold onto those
    // where they are; scrolling this (unseen) row would carry the folding pictures off their card.
    const home = !external && project == null && before.project != null ? covers.rects[before.project] : null;
    if (scroller && home) {
      const fit = (start: number, size: number, at: number, view: number, room: number, lead: number) => {
        if (room <= 1) return at;
        let next = at;
        if (start - lead < next) next = start - lead;
        if (start + size + 24 > next + view) next = start + size + 24 - view;
        return Math.max(0, Math.min(room, next));
      };
      const left = fit(home.x, home.w, scroller.scrollLeft, scroller.clientWidth, scroller.scrollWidth - scroller.clientWidth, 24);
      // The top bar covers the first 96px.
      const top = fit(home.y, home.h, scroller.scrollTop, scroller.clientHeight, scroller.scrollHeight - scroller.clientHeight, 96);
      if (Math.abs(left - scroller.scrollLeft) > 0.5 || Math.abs(top - scroller.scrollTop) > 0.5) {
        scrollSet.current = true;
        scroller.scrollTo(left, top);
      }
    }
    const scrolledX = project == null ? (scroller?.scrollLeft ?? 0) : 0;
    const scrolledY = project == null ? (scroller?.scrollTop ?? 0) : 0;
    layerRefs.current.forEach((el, pi) => {
      if (!el) return;
      const active = inStrip && project === pi;
      const was = before.inStrip && before.project === pi;
      if (active) {
        if (m.raf && was) return; // the spring is already moving it
        cancelAnimationFrame(m.raf);
        clearTimeout(m.idle);
        m.raf = 0;
        m.following = false;
        m.v = 0;
        m.anchor = shot ?? 0;
        m.s = m.target = strips[pi].centres[m.anchor] ?? 0;
        el.style.transition = glide;
        if (listed) {
          // The phone's list: the pictures stand in the list's own places, so the layer does not slide
          // sideways. It stands where the list is scrolled to: at first, so that the picture opened on
          // is where the row would have put it.
          const list = listRef.current;
          const at = lists[pi].rects[m.anchor];
          const row = strips[pi].rects[m.anchor];
          const top = list?.hasAttribute('data-in') ? list.scrollTop : at && row ? at.y - row.y : 0;
          el.style.transform = `translate3d(0, ${-top}px, 0)`;
        } else el.style.transform = `translate3d(${W / 2 - m.s}px, 0, 0)`;
      } else {
        if (was) {
          cancelAnimationFrame(m.raf);
          clearTimeout(m.idle);
          m.raf = 0;
          m.following = false;
        }
        // On the covers the layer rides along with their scroller, so a folded picture stays on its cover.
        el.style.transition = glide;
        el.style.transform = `translate3d(${-scrolledX}px, ${-scrolledY}px, 0)`;
      }
    });
    placed.current = { project, inStrip };
    // `shot` is read for the starting picture only; moving along the strip is the spring's job.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [project, inStrip, W, strips, dur, covers, listed, lists]);

  // A picture chosen with a key, a click or a link: glide to it.
  useEffect(() => {
    const m = motion.current;
    if (project == null || shot == null) {
      m.want = null;
      return;
    }
    if (m.want != null && performance.now() - m.wantAt < 400) {
      // The strip chose this picture itself (or an earlier one that is only now arriving): it is already on its way.
      if (m.want === shot) m.want = null;
      return;
    }
    m.want = null;
    const centre = strips[project].centres[shot];
    if (centre == null || (centre === m.target && !m.following)) return;
    clearTimeout(m.idle);
    m.following = false;
    m.target = centre;
    m.anchor = shot;
    m.omega = SOFT;
    if (reduced) {
      cancelAnimationFrame(m.raf);
      m.raf = 0;
      m.s = centre;
      m.v = 0;
      const el = layerRefs.current[project];
      if (el) {
        el.style.transition = 'none';
        el.style.transform = `translate3d(${W / 2 - centre}px, 0, 0)`;
      }
    } else run();
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [shot, project]);

  useEffect(() => {
    const m = motion.current;
    return () => {
      cancelAnimationFrame(m.raf);
      clearTimeout(m.idle);
    };
  }, []);

  // The wheel. Registered by hand so it can stop the browser's own sideways "back" swipe.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onWheel = (e: globalThis.WheelEvent) => {
      const state = live.current;
      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? state.H : 1;
      // In the open panel and in an overlay the wheel scrolls the page as usual. So it does on the
      // covers, except that an up-and-down wheel also moves a row that is wider than the screen.
      if (state.project == null || state.overlayOpen || state.details) {
        const row = coversRef.current;
        const sideways = row != null && row.scrollWidth > row.clientWidth + 1;
        if (state.project == null && !state.overlayOpen && sideways && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          row.scrollLeft += e.deltaY * unit;
        }
        return;
      }
      e.preventDefault();
      const d = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * unit;
      const now = performance.now();
      const w = wheel.current;
      // A pause in the wheel events marks a new gesture.
      if (now - w.last > 180) {
        w.sum = 0;
        w.used = false;
        w.edge = 0;
      }
      w.last = now;
      // With all of a project's pictures in view, scrolling leads to the next project (and back up to
      // the one before). With one picture in view it leads through the pictures in turn; past the last
      // one it opens the details, or without the details sheet goes back to all the pictures.
      const toDetails = () => {
        w.used = true;
        w.lock = now + 700;
        w.edge = 0;
        // What is left of this gesture must not close the sheet again.
        sheetWheel.current = { last: now, sum: 0, fromTop: false, lock: now + 700 };
        setDetails(true);
      };
      const toAll = () => {
        w.used = true;
        w.lock = now + 500;
        w.edge = 0;
        motion.current.want = null;
        setShot(null);
      };
      if (state.shot != null && state.project != null) {
        const pictures = state.strips[state.project].centres;
        const final = pictures.length - 1;
        if (!state.reduced) {
          // Just arrived among the pictures: the rest of that same push does not run on through them.
          if (now < w.lock) return;
          const m = motion.current;
          const pastEnd = d > 0 && state.shot === final && m.target >= pictures[final] - 1;
          const beforeStart = d < 0 && state.shot === 0 && m.target <= pictures[0] + 1;
          if (pastEnd || beforeStart) {
            // Pushing on past the last picture opens the details; pulling back before the first
            // returns to all the pictures. Once per gesture, and only with a real push.
            w.edge += Math.abs(d);
            if (!w.used && w.edge >= 120) (pastEnd && state.showDetails ? toDetails : toAll)();
            return;
          }
          w.edge = 0;
          pull(m.target + Math.max(-WHEEL_MAX, Math.min(WHEEL_MAX, d * WHEEL_GAIN)));
          clearTimeout(m.idle);
          m.idle = setTimeout(settle, 130);
          return;
        }
        // With reduced motion: one step per gesture, however long the gesture runs on.
        w.sum += d;
        if (w.used || now < w.lock || Math.abs(w.sum) < 30) return;
        if (w.sum > 0 && state.shot === final) return (state.showDetails ? toDetails : toAll)();
        if (w.sum < 0 && state.shot === 0) return toAll();
        w.used = true;
        w.lock = now + 500;
        stepShot(w.sum > 0 ? 1 : -1);
        return;
      }
      // All of a project's pictures in view: scrolling down goes to the next project, up to the one
      // before, one project for each gesture however long it runs on.
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      // A trackpad goes on sending smaller and smaller pushes after the fingers have left. A new
      // swipe begun during that glide comes with no pause before it, so it is told by its strength:
      // a push clearly stronger than the one before, or one the size of a wheel's notch. Once the
      // last step has had its time, such a push starts a new gesture.
      const size = Math.abs(d);
      const fresh = now >= w.lock && (size > w.prev * 1.3 + 2 || size >= 50);
      w.prev = size;
      if (w.used && fresh) {
        w.used = false;
        w.sum = 0;
      }
      // A change of direction starts the count again.
      if (w.sum !== 0 && Math.sign(d) !== Math.sign(w.sum)) w.sum = 0;
      w.sum += d;
      if (w.used || now < w.lock || Math.abs(w.sum) < 60) return;
      w.used = true;
      w.lock = now + 600;
      motion.current.want = null;
      stepProject(w.sum > 0 ? 1 : -1);
    };
    root.addEventListener('wheel', onWheel, { passive: false });
    return () => root.removeEventListener('wheel', onWheel);
  }, [pull, settle, stepShot, stepProject]);

  // A finger drags the strip and lets go.
  const onTouchStart = (e: TouchEvent) => {
    // Only a touch that begins on the Showcase itself.
    if (!(e.target instanceof Node) || !rootRef.current?.contains(e.target)) return;
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY, target: motion.current.target, dragging: false };
  };
  const onTouchMove = (e: TouchEvent) => {
    const start = touch.current;
    // In the phone's list the finger scrolls the list itself.
    if (!start || project == null || shot == null || details || overlayOpen || listed) return;
    const t = e.touches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (!start.dragging && (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy))) return;
    start.dragging = true;
    if (reduced) return;
    clearTimeout(motion.current.idle);
    pull(start.target - dx);
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start?.dragging || project == null || shot == null) return;
    if (reduced) {
      const dx = e.changedTouches[0].clientX - start.x;
      if (Math.abs(dx) > 40) stepShot(dx < 0 ? 1 : -1);
    } else settle();
  };

  // The finger is listened for on the window, as the touch begins its way down the page, and not on
  // the Showcase's own element. A page under the Showcase may stop a sideways touch before it gets
  // that far: GSAP's ScrollSmoother, paused while the Showcase is up, does exactly that (it keeps
  // sideways moves for scrollers nested in the page), and the pictures then could not be dragged on a
  // phone. (Found by Justin on his phone on the live site, Dec 3 2026.)
  const fingers = useRef({ start: onTouchStart, move: onTouchMove, end: onTouchEnd });
  useEffect(() => {
    fingers.current = { start: onTouchStart, move: onTouchMove, end: onTouchEnd };
  });
  useEffect(() => {
    const start = (e: TouchEvent) => fingers.current.start(e);
    const move = (e: TouchEvent) => fingers.current.move(e);
    const end = (e: TouchEvent) => fingers.current.end(e);
    const how = { capture: true, passive: true } as const;
    window.addEventListener('touchstart', start, how);
    window.addEventListener('touchmove', move, how);
    window.addEventListener('touchend', end, how);
    window.addEventListener('touchcancel', end, how);
    return () => {
      window.removeEventListener('touchstart', start, how);
      window.removeEventListener('touchmove', move, how);
      window.removeEventListener('touchend', end, how);
      window.removeEventListener('touchcancel', end, how);
    };
  }, []);

  /** Keeps the folded pictures on their covers while the covers are scrolled: down on phones, sideways in the row. */
  const onCoversScroll = () => {
    if (scrollSet.current) {
      // The scroll this code made itself when a project closed: the layers are already gliding there.
      scrollSet.current = false;
      return;
    }
    if (project != null) return;
    const top = coversRef.current?.scrollTop ?? 0;
    const left = coversRef.current?.scrollLeft ?? 0;
    for (const el of layerRefs.current) {
      if (!el) continue;
      el.style.transition = 'none';
      el.style.transform = `translate3d(${-left}px, ${-top}px, 0)`;
    }
  };

  function shotStyle(pi: number, si: number): CSSProperties {
    const base = mosaics[pi][si];
    const top = coverShots[pi];
    // The cover's picture leads; the others trail behind it, nearest first.
    const lag = reduced ? 0 : Math.min(220, Math.abs(si - top) * 14);
    let rect: Rect;
    let inset = { top: 0, right: 0, bottom: 0, left: 0 };
    /** Corner radius as it shows on screen. */
    let radius: number;
    let opacity = 1;
    let delay = 0;
    let showHide = '0ms'; // how opacity changes
    if (project === pi) {
      // In the filmstrip a picture sits at its place in the row; the layer does the sliding.
      if (shot != null && listed && lists[pi].rects[si]) {
        // On a phone: its place in the list, with the row's corners. The picture opened on leads and
        // the others follow it down the screen, one after another.
        rect = lists[pi].rects[si];
        radius = shotRadius(strips[pi].rects[0] ?? rect, 'strip');
        delay = reduced ? 0 : Math.min(360, Math.abs(si - (shot ?? 0)) * 30);
      } else if (shot != null) {
        rect = strips[pi].rects[si];
        radius = shotRadius(rect, 'strip');
      } else {
        rect = base;
        radius = shotRadius(rect, 'mosaic');
        delay = lag;
      }
      // Out of the cover: there from the first frame. Across from another project: faded in.
      if (cameFrom != null) showHide = `${fade}ms ease ${delay}ms`;
    } else if (project == null) {
      // Folded under the cover, solid all the way. Once the stack has landed the cover itself takes over.
      const fit = folded[pi][si];
      rect = fit.rect;
      inset = fit.inset;
      // Folded on its cover a picture takes the cover's round corners.
      radius = outsideRects?.[pi]?.radius ?? covers.radius;
      delay = lag;
      if (external) {
        // There is no cover of its own to take over: the stack itself stands in for the page's cover
        // (which the page hides meanwhile) until this Showcase is taken away. Not under About or
        // Resume, though: no project was opened, so there is no cover to stand in for, and the stack
        // would show beside the overlay wherever the page's card happens to be.
        opacity = pi === shown && overlay == null ? 1 : 0;
      } else {
        opacity = 0;
        showHide = pi === shown ? `0ms linear ${dur + (dur ? 260 : 0)}ms` : '0ms';
      }
    } else {
      opacity = 0;
      rect = { ...base, y: base.y + (pi < project ? -1 : 1) * H * 0.22 };
      radius = shotRadius(base, 'mosaic');
      showHide = `${fade}ms ease`;
    }
    const scale = base.w > 0 ? rect.w / base.w : 1;
    const pct = (n: number) => `${Math.round(n * 10000) / 100}%`;
    const line = 2 / Math.max(scale, 0.01);
    // The corners are cut before the picture is scaled, so the radius is divided by the same factor.
    const round = Math.round((radius / Math.max(scale, 0.01)) * 100) / 100;
    return {
      width: base.w,
      height: base.h,
      // The focus outline is drawn before the picture is scaled up, so thin it by the same factor.
      // It sits inside the picture, where the crop below cannot cut it off.
      outlineWidth: line,
      outlineOffset: -line,
      opacity,
      zIndex: project === pi && shot === si ? 200 : si === top ? 150 : 100 - si,
      // The same radius on the box itself, so the focus outline follows the corners.
      borderRadius: round,
      clipPath: `inset(${pct(inset.top)} ${pct(inset.right)} ${pct(inset.bottom)} ${pct(inset.left)} round ${round}px)`,
      transform: `translate3d(${rect.x}px, ${rect.y}px, 0) scale(${scale})`,
      // Resting under a cover (out of sight) a picture follows it at once, however the cover moves.
      transition:
        project == null && settled
          ? 'none'
          : `transform ${dur}ms ${EASE} ${delay}ms, clip-path ${dur}ms ${EASE} ${delay}ms, border-radius ${dur}ms ${EASE} ${delay}ms, opacity ${showHide}`,
    };
  }

  /** The box of a picture's full-size file: as large as the picture is in the row, scaled back to fit its small box. */
  function fullSize(pi: number, si: number): CSSProperties {
    const small = mosaics[pi][si];
    const large = strips[pi].rects[si];
    const grow = small.w > 0 && large ? Math.min(8, Math.max(1, large.w / small.w)) : 1;
    return { width: `${grow * 100}%`, height: `${grow * 100}%`, transform: `scale(${1 / grow})` };
  }

  const current = projects[shown];
  const panelTopClosed = H - reserve;
  const panelTop = panelTopClosed;
  const inProject = project != null;
  /** On a wide screen with one picture in view: the band the row of pictures takes, top to bottom. */
  const strip = useMemo(() => {
    if (project == null || shot == null || narrow) return null;
    const { rects } = strips[project];
    if (!rects[shot]) return null;
    const top = Math.min(...rects.map((r) => r.y));
    const bottom = Math.max(...rects.map((r) => r.y + r.h));
    return { top, height: bottom - top };
  }, [project, shot, narrow, strips]);
  const leftIsClose = narrow && inProject;
  const tileFade = reduced || !ready ? 0 : 360;
  const sheetMs = reduced || !ready ? 0 : 700;
  /** On the way back the other covers wait until the pictures have mostly gathered. */
  const coverWait = tileFade ? 260 : 0;
  /** How long a cover takes to grow or narrow. */
  const coverMs = reduced || !ready ? 0 : 640;
  /** Over a page: whether that page is hidden behind this. */
  const veiled = inProject || overlayOpen;
  /**
   * Over a page: the resume shows with no top bar (Justin, Dec 3 2026: "get rid of this top nav"), only
   * its pages and the download button. Escape, a click beside the pages or the close button (touch and
   * keyboard) take it away.
   */
  const resumeAlone = external && overlay === 'resume';
  /** Over a page: whether the top bar shows (About only). */
  const barUp = overlayOpen && !resumeAlone;

  return (
    <div
      ref={rootRef}
      className={cn(
        'touch-pan-y overflow-hidden overscroll-none font-sans text-foreground select-none',
        fill === 'viewport' ? 'relative h-svh w-full' : fill === 'fixed' ? 'fixed inset-0 z-50' : 'absolute inset-0',
        // Over a page, the page shows (and can be used) whenever nothing of this is open.
        external ? !veiled && 'pointer-events-none' : 'bg-background',
        className,
      )}
      // On a phone the close X stands at the foot of the resume, on the right: whatever is pinned to the
      // bottom there (the download button) keeps this much room beside itself for it (the X and a gap).
      style={narrow && resumeAlone ? ({ '--close-room': '68px' } as CSSProperties) : undefined}
    >
      {/* Over a page: the sheet that hides it while a project or an overlay is open */}
      {external ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-background"
          style={{ opacity: veiled ? 1 : 0, transition: `opacity ${fade}ms ease` }}
        />
      ) : null}

      {/* Top bar */}
      <nav
        aria-label="Primary"
        // The details sheet is a dialog over everything: what lies behind it is out of reach meanwhile.
        inert={details}
        className="pointer-events-none absolute inset-x-4 top-4 z-40 grid grid-cols-[1fr_auto_1fr] items-start text-[15px] leading-[21px]"
        // Over a page the bar belongs to About and Resume only: a project is shown without it.
        style={external ? { opacity: barUp ? 1 : 0, visibility: barUp ? 'visible' : 'hidden', transition: `opacity ${fade}ms ease, visibility 0ms linear ${barUp ? 0 : fade}ms` } : undefined}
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

      {/*
        Closing. With a mouse the cursor follower says it (the dot becomes a cross over anywhere a
        click steps back), so this button is for touch, where there is no cursor, and for the
        keyboard, where it shows when it has focus. It closes the details sheet if that is open,
        otherwise the project, or the resume (which has no top bar to close it from).
      */}
      {external || details ? (
        <button
          type="button"
          aria-label={details ? `Close ${current.name} details` : resumeAlone ? `Close ${resumeLabel}` : `Close ${current.name}`}
          tabIndex={inProject || resumeAlone ? 0 : -1}
          onClick={() => (details ? setDetails(false) : goHome())}
          className={cn(
            'absolute z-[46] flex cursor-pointer items-center justify-center rounded-full outline-offset-4 backdrop-blur-md transition-[opacity,background-color,color]',
            // On a phone it is a plain X, solid so it cannot be missed, in the bottom right corner where
            // the thumb is (Justin, Dec 3 2026: "a clear X button", "move the X to the bottom by the user's
            // thumb", then "push the x to the bottom right where we have it on the resume page"). Over the
            // resume that puts it on the download button's line, to its right, and the button makes room
            // for it (`--close-room` on the root). Elsewhere it is small and quiet in the top corner.
            narrow
              ? 'right-[5%] bottom-[calc(max(24px,env(safe-area-inset-bottom))+4px)] size-14 bg-foreground text-background shadow-[0_6px_20px_-6px_rgb(0_0_0/0.45)]'
              : 'top-4 right-4 size-11 bg-foreground/5 text-foreground/70 hover:bg-foreground/10 hover:text-foreground',
            details && (narrow ? 'dark' : 'dark bg-white/10 text-white'),
            !inProject && !resumeAlone && 'invisible',
            // No cursor on a touch screen or a phone: always there. Otherwise only on keyboard focus.
            !narrow && 'pointer-events-none opacity-0 focus-visible:pointer-events-auto focus-visible:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100',
          )}
        >
          <X aria-hidden="true" className={narrow ? 'size-6' : 'size-5'} strokeWidth={narrow ? 2.25 : 1.75} />
        </button>
      ) : null}

      {/* Covers */}
      <div
        ref={coversRef}
        onScroll={onCoversScroll}
        aria-hidden={inProject || overlayOpen}
        className={cn(
          'absolute inset-0',
          // The covers scroll down when there are more rows than fit. On a wide screen the bar is hidden:
          // the next row showing below is the cue.
          'overflow-x-hidden overflow-y-auto',
          !narrow && '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          (inProject || overlayOpen) && 'pointer-events-none',
        )}
        style={{
          ...(overlayMotion === 'wipe'
            ? {
                // The covers dim and drift up while the sheet rises over them.
                opacity: overlayOpen ? 0.55 : 1,
                transform: overlayOpen ? 'translate3d(0, -32px, 0)' : 'none',
                transition: `opacity ${sheetMs}ms ease, transform ${sheetMs}ms ${SHEET}`,
              }
            : {
                filter: overlayOpen ? 'blur(18px)' : 'none',
                opacity: overlayOpen ? 0.3 : 1,
                transition: `filter ${fade}ms ease, opacity ${fade}ms ease`,
              }),
        }}
      >
        <ul className="relative m-0 list-none p-0" style={{ width: covers.contentW, height: covers.contentH }}>
          {(external ? [] : projects).map((p, i) => {
            const r = covers.rects[i];
            return (
              <li
                key={p.id}
                className="absolute top-0 left-0"
                style={{
                  transform: `translate3d(${r.x}px, ${r.y}px, 0)`,
                  width: r.w,
                  transition: coverMs ? `transform ${coverMs}ms ${COVER_EASE}, width ${coverMs}ms ${COVER_EASE}` : 'none',
                }}
                onPointerEnter={(e) => hover.over(i, e)}
                onPointerMove={(e) => hover.over(i, e)}
                onPointerLeave={hover.out}
              >
                <button
                  ref={(el) => {
                    coverRefs.current[i] = el;
                  }}
                  type="button"
                  tabIndex={inProject || overlayOpen ? -1 : 0}
                  onClick={() => open(i)}
                  data-cursor="arrow"
                  onFocus={(e) => {
                    // Reached with the keyboard only: focus that comes from a click, or is handed back
                    // from code when a project closes, must not leave the card grown.
                    if (e.currentTarget.matches(':focus-visible')) hover.set(i);
                  }}
                  onBlur={() => hover.release(i)}
                  className={cn('group block w-full cursor-zoom-in text-center outline-none', entrance && 'showcase-cover-in')}
                  style={{ '--cover-i': i } as CSSProperties}
                >
                  {/*
                    The opened project's cover is swapped for its own pictures: gone the moment they leave,
                    back the moment they have stacked up again. The other covers fade.
                  */}
                  <span
                    className="relative block overflow-hidden bg-muted group-focus-visible:ring-2 group-focus-visible:ring-ring"
                    style={{
                      height: r.h,
                      borderRadius: covers.radius,
                      opacity: inProject ? 0 : 1,
                      transition:
                        i === shown
                          ? `opacity 0ms linear ${inProject ? 0 : Math.round(dur * 0.94)}ms`
                          : `opacity ${tileFade}ms ease ${inProject ? 0 : coverWait}ms`,
                    }}
                  >
                    <img
                      src={p.cover.src}
                      alt={p.cover.alt}
                      draggable={false}
                      className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      style={{ objectPosition: p.cover.position ?? '50% 50%' }}
                    />
                    {/* The project's name, on a pill: on hover and focus, and always where there is no hover. */}
                    <span
                      className={cn(
                        'pointer-events-none absolute inset-x-0 bottom-[7%] flex justify-center px-3 transition-[opacity,transform] duration-300 ease-out',
                        !narrow &&
                          'translate-y-1.5 opacity-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100',
                        // Where covers grow, the pill waits for the same settled hover, so labels do not flash
                        // as the pointer passes. Without the growing (reduced motion) plain hover shows it.
                        !narrow && (reduced ? 'group-hover:translate-y-0 group-hover:opacity-100' : hovered === i && 'translate-y-0 opacity-100'),
                      )}
                    >
                      <span
                        className={cn(
                          'max-w-full truncate rounded-full bg-[rgb(96_96_96/0.55)] py-2 leading-5 font-semibold text-white backdrop-blur-md',
                          narrow ? 'px-3.5 text-[12px]' : 'px-5 text-[13px]',
                        )}
                      >
                        {p.name}
                        {/* The wide cover has room for what kind of work it is. */}
                        {grown === i ? <span className="ml-2.5 font-normal text-white/75">{p.category}</span> : null}
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Click anywhere empty to step back: out of the project (the cursor shows a cross), or from one
          picture back to all of them (a returning arrow). */}
      {inProject ? (
        <button type="button" aria-label="Back" tabIndex={-1} onClick={back} data-cursor={strip ? 'back' : 'close'} className="absolute inset-0 z-10 cursor-zoom-out" />
      ) : null}

      {/* Pictures: every one is mounted once and only its transform changes */}
      <div
        // Under the phone's list they are out of reach: the list has every picture.
        inert={listIn}
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          filter: details ? 'blur(16px)' : 'none',
          opacity: details ? 0.3 : 1,
          transform: details ? 'scale(0.92)' : 'none',
          transition: `filter ${fade}ms ease, opacity ${fade}ms ease, transform ${dur}ms ${EASE}`,
        }}
      >
        {W > 0
          ? projects.map((p, pi) => (
              <div
                key={p.id}
                ref={(el) => {
                  layerRefs.current[pi] = el;
                }}
                className="absolute inset-0 will-change-transform"
              >
                {p.shots.map((s, si) => {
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
                    data-cursor="dot"
                    onClick={() => {
                      motion.current.want = null;
                      setShot(selected && !narrow ? null : si);
                    }}
                    className={cn(
                      'absolute top-0 left-0 origin-top-left overflow-hidden bg-muted outline-ring outline-none focus-visible:outline-solid',
                      active ? 'pointer-events-auto' : 'pointer-events-none',
                      selected ? 'cursor-zoom-out' : 'cursor-zoom-in',
                    )}
                    style={shotStyle(pi, si)}
                  >
                    <img src={s.thumb} alt="" draggable={false} decoding="async" className="absolute inset-0 size-full object-cover" />
                    {/* Over a page, the cover's picture stands in for the page's own card from the first frame,
                        so it uses the file that card has already loaded. */}
                    {external && si === coverShots[pi] ? (
                      <img src={p.cover.src} alt="" draggable={false} decoding="sync" className="absolute inset-0 size-full object-cover" />
                    ) : null}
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
                      // The full-size picture. A picture's box is laid out small (its place in the mosaic) and
                      // scaled up to its place in the row. Safari, and every browser on an iPhone, paints a
                      // scaled-up box at its small size and stretches that, which made the picture blurry on
                      // a phone (found by Justin, Dec 3 2026). So this one is laid out at the size it is seen
                      // at, in a layer of its own, and scaled back down by as much as its box is scaled up.
                      <span data-full-size="" className="absolute top-0 left-0 block origin-top-left will-change-transform" style={fullSize(pi, si)}>
                        <img src={s.src} alt="" draggable={false} decoding="async" className="absolute inset-0 size-full object-cover" />
                      </span>
                    ) : null}
                  </button>
                );
                })}
              </div>
            ))
          : null}
      </div>

      {/* On a phone, over a page: the open project as a list of its pictures (see `listed`). */}
      {listed && project != null ? (
        <div
          ref={listRef}
          role="region"
          aria-label={`${projects[project].name}: every picture`}
          data-picture-list=""
          data-in={listIn ? '' : undefined}
          onTouchStart={() => (listHeld.current = true)}
          onWheel={() => (listHeld.current = true)}
          // The pictures under the list keep step with it, so they fold back from where it was left.
          onScroll={(e) => {
            const layer = layerRefs.current[project];
            if (!layer) return;
            layer.style.transition = 'none';
            layer.style.transform = `translate3d(0, ${-e.currentTarget.scrollTop}px, 0)`;
          }}
          className={cn('absolute inset-0 z-[25] overflow-y-auto overscroll-contain bg-background transition-opacity duration-300', listIn ? 'opacity-100' : 'pointer-events-none opacity-0')}
        >
          {/* The first picture is laid exactly where it landed when it flew out of the card: in the
              middle of the screen, the width it had there, with the same corners. The other pictures
              follow below. No title over them (Justin, Dec 3 2026: "I don't want this title to show in
              the gallery"); the list is named for screen readers. */}
          <div
            className="mx-auto flex flex-col pb-[calc(max(24px,env(safe-area-inset-bottom))+88px)]"
            style={{ width: strips[project].rects[0]?.w, paddingTop: lists[project].pad, gap: LIST_GAP }}
          >
            {projects[project].shots.map((s, si) => {
              const radius = strips[project].rects[0] ? shotRadius(strips[project].rects[0], 'strip') : 14;
              return s.kind === 'video' ? (
                <video key={s.id} data-n={si} src={s.src} poster={s.thumb} muted loop playsInline autoPlay={!reduced} controls={reduced} aria-label={s.alt} className="block h-auto w-full bg-muted ring-1 ring-foreground/10" style={{ aspectRatio: `${s.w} / ${s.h}`, borderRadius: radius }} />
              ) : (
                <img key={s.id} data-n={si} src={s.src} alt={s.alt} width={s.w} height={s.h} loading={si < 2 ? 'eager' : 'lazy'} decoding="async" draggable={false} className="block h-auto w-full bg-muted ring-1 ring-foreground/10" style={{ borderRadius: radius }} />
              );
            })}
            {/* On a phone the links come after the last picture, where the list ends. */}
            {projects[project].links?.length ? <ProjectLinks links={projects[project].links} reachable={listIn} className="pt-4" /> : null}
          </div>
        </div>
      ) : null}

      {/* A white fade along the foot of the phone's list, behind the close X, as under the resume's
          download button: the pictures do not show hard against it as they scroll by. */}
      {listed ? (
        <div
          aria-hidden="true"
          data-list-fade=""
          className={cn(
            'pointer-events-none absolute inset-x-0 bottom-0 z-[26] h-[calc(max(24px,env(safe-area-inset-bottom))+112px)] bg-linear-to-t from-background via-background/90 to-transparent transition-opacity duration-300',
            listIn ? 'opacity-100' : 'opacity-0',
          )}
        />
      ) : null}

      {/* One picture in view: the row's whole band, edge to edge, is two halves. Left of the middle of
          the screen steps to the picture before, right of it to the one after, the picture itself
          included. At either end of the row that half does nothing, so quick clicks through the
          pictures never fall out of the row. Above and below the band a click steps back. */}
      {strip && !details
        ? ([-1, 1] as const).map((dir) => {
            const more = dir < 0 ? shot! > 0 : shot! < current.shots.length - 1;
            // Without the details sheet, stepping on from the last picture goes back to all of them.
            const out = dir > 0 && !more && !showDetails;
            return (
              <button
                key={dir}
                type="button"
                aria-label={out ? 'Back to all pictures' : dir < 0 ? 'Previous picture' : 'Next picture'}
                aria-disabled={!more && !out}
                tabIndex={-1}
                data-cursor={more ? (dir < 0 ? 'left' : 'right') : out ? 'back' : 'dot'}
                data-cursor-solid=""
                onClick={() => (more ? stepShot(dir) : out ? setShot(null) : undefined)}
                className={cn('absolute z-[25] w-1/2', dir < 0 ? 'left-0' : 'left-1/2', more || out ? 'cursor-pointer' : 'cursor-default')}
                style={{ top: strip.top, height: strip.height }}
              />
            );
          })
        : null}

      {/* Under a project's pictures: one large button that opens its details */}
      <div
        className={cn('absolute left-1/2 z-30 w-max max-w-[calc(100%-32px)]', (!inProject || details) && 'pointer-events-none')}
        style={{
          top: 0,
          transform: `translate3d(-50%, ${inProject ? panelTop : panelTopClosed + 24}px, 0)`,
          opacity: inProject && !details ? 1 : 0,
          transition: `transform ${dur}ms ${EASE}, opacity ${fade}ms ease ${inProject && !details && !reduced && ready ? 250 : 0}ms`,
        }}
      >
        {current ? (
          <section ref={panelRef} tabIndex={-1} aria-label={showDetails ? `${current.name} details` : current.name} aria-hidden={!inProject} className="relative outline-none">
            <h2 className="sr-only">{current.name}</h2>
            {showDetails ? (
            <button
              ref={toggleRef}
              type="button"
              tabIndex={inProject && !details ? 0 : -1}
              aria-haspopup="dialog"
              aria-expanded={details}
              onClick={() => setDetails(true)}
              className="flex cursor-pointer flex-col items-center gap-[clamp(8px,1vh,14px)] rounded-2xl px-6 py-2 text-[clamp(16px,1.35vw,21px)] font-medium tracking-[-0.01em] text-foreground outline-offset-4 transition-opacity duration-300 hover:opacity-70"
            >
              {narrow ? detailsTapLabel : detailsLabel}
              {/* The arrow hops up and down: there is more below. */}
              <ArrowDown aria-hidden="true" className="size-[clamp(22px,1.9vw,30px)] animate-bounce motion-reduce:animate-none" strokeWidth={1.75} />
            </button>
            ) : current.links?.length && !listed ? (
              <ProjectLinks links={current.links} reachable={inProject && !details} />
            ) : null}
          </section>
        ) : null}
      </div>

      {/* A project's details: a dark sheet over everything, with its own address */}
      {current ? (
        <div
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${current.name}: ${detailsTitle}`}
          aria-hidden={!details}
          inert={!details}
          tabIndex={-1}
          data-cursor="close"
          onClick={(e) => {
            // The dark ground round the panel steps back; the panel itself does not.
            if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.sheetGround != null) setDetails(false);
          }}
          onWheel={(e) => {
            // Scrolled up again from the very top of the sheet: back to the pictures. Only a gesture
            // that began at the top counts, so coasting up to the top does not close it.
            const w = sheetWheel.current;
            const now = performance.now();
            const top = e.currentTarget.scrollTop <= 0;
            if (now - w.last > 180) {
              w.sum = 0;
              w.fromTop = top;
            }
            w.last = now;
            if (!details || !top || !w.fromTop || now < w.lock || e.deltaY >= 0) return;
            w.sum -= e.deltaY;
            if (w.sum < 60) return;
            w.lock = now + 700;
            // And what is left of this gesture must not open it again.
            wheel.current = { last: now, sum: 0, used: true, lock: now + 700, edge: 0, prev: 0 };
            setDetails(false);
          }}
          className="dark absolute inset-0 z-[45] overflow-y-auto overscroll-contain bg-black text-foreground outline-none select-text"
          style={{
            opacity: details ? 1 : 0,
            visibility: details ? 'visible' : 'hidden',
            transition: `opacity ${fade}ms ease, visibility 0s linear ${details ? 0 : fade}ms`,
          }}
        >
          <div data-sheet-ground="" className="min-h-full px-4 py-[clamp(56px,9vh,112px)]">
            <article
              data-cursor="dot"
              className="mx-auto w-full max-w-[1100px] cursor-auto rounded-[clamp(20px,2.2vw,32px)] border border-white/15 p-[clamp(24px,4.5vw,64px)]"
              style={{
                transform: details ? 'none' : 'translate3d(0, 32px, 0)',
                transition: `transform ${dur}ms ${EASE}`,
              }}
            >
              <h2 className="m-0 font-heading text-[clamp(44px,7vw,104px)] leading-[0.98] font-medium tracking-[-0.03em]">{current.name}</h2>
              <dl className="m-0 mt-[clamp(16px,2vw,28px)] text-[clamp(17px,1.6vw,24px)] leading-[1.45] text-foreground/60">
                <div className="flex gap-2">
                  <dt>Area:</dt>
                  <dd className="m-0">{current.category}</dd>
                </div>
                {current.years ? (
                  <div className="flex gap-2">
                    <dt>When:</dt>
                    <dd className="m-0">{current.years}</dd>
                  </div>
                ) : null}
              </dl>
              <img
                src={current.cover.src}
                alt={current.cover.alt}
                loading="lazy"
                decoding="async"
                className="mt-[clamp(28px,4vw,56px)] block aspect-[16/10] w-full rounded-[clamp(14px,1.6vw,24px)] bg-white/5 object-cover"
                style={{ objectPosition: current.cover.position ?? '50% 50%' }}
              />
              {current.sections.map((section) => (
                <section key={section.label} className="mt-[clamp(36px,5vw,72px)] border-t border-white/15 pt-[clamp(28px,4vw,56px)]">
                  <h3 className="m-0 font-heading text-[clamp(30px,4vw,56px)] leading-none font-medium tracking-[-0.02em]">{section.label}</h3>
                  {section.kind === 'list' ? (
                    <ol className="m-0 mt-[clamp(16px,2vw,28px)] list-none p-0 text-[clamp(18px,1.7vw,26px)] leading-[1.4] text-foreground/75">
                      {section.items.map((item, i) => (
                        <li key={item} className="flex gap-4 border-b border-white/10 py-3 last:border-b-0">
                          <span aria-hidden="true" className="text-foreground/40 tabular-nums">
                            {i + 1}.
                          </span>
                          {item}
                        </li>
                      ))}
                    </ol>
                  ) : section.kind === 'pills' ? (
                    <p className="m-0 mt-[clamp(16px,2vw,28px)] text-[clamp(18px,1.7vw,26px)] leading-[1.5] text-foreground/75">{section.items.join(' · ')}</p>
                  ) : (
                    section.items.map((item) => (
                      <p key={item} className="m-0 mt-[clamp(16px,2vw,28px)] max-w-[60ch] text-[clamp(18px,1.7vw,26px)] leading-[1.4] text-foreground/75">
                        {item}
                      </p>
                    ))
                  )}
                </section>
              ))}
            </article>
          </div>
        </div>
      ) : null}

      {/* The sheet that rises over the covers (wipe only) */}
      {overlayMotion === 'wipe' ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[25] bg-background"
          style={{
            transform: overlayOpen ? 'none' : 'translate3d(0, 101%, 0)',
            transition: `transform ${sheetMs}ms ${SHEET} ${overlayOpen || !sheetMs ? 0 : 120}ms`,
          }}
        />
      ) : null}

      {/* About and Resume share the same overlay */}
      <Overlay
        open={overlay === 'about'}
        name={aboutLabel}
        blocks={about}
        onClose={() => setOverlay(null)}
        fade={fade}
        dur={dur}
        wipe={overlayMotion === 'wipe'}
      />
      {resume?.length ? (
        <Overlay
          open={overlay === 'resume'}
          name={resumeLabel}
          blocks={resume}
          onClose={() => setOverlay(null)}
          fade={fade}
          dur={dur}
          wipe={overlayMotion === 'wipe'}
        />
      ) : null}
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { Download } from 'lucide-react';

import { cn } from '@/lib/utils';

import { markBullet, MARK_KINDS, type MarkKind, type MarkTerms } from './resume-marks';
import { MARK_STYLE, ResumeSheets, SHEET_H, SHEET_W, type ResumeSheetsProps } from './resume-sheets';

export type ResumePreviewProps = Omit<ResumeSheetsProps, 'marks' | 'onPages' | 'className'> & {
  /** A heading, and a line under it. Left out: the pages (and the download link) alone. */
  title?: string;
  text?: string;
  /** The resume as a file. Left out: no link. */
  download?: { label: string; href: string; fileName?: string };
  /** The row of switches: its name, and a label for each kind. Left out: no switches, the resume as it prints. */
  highlight?: { label: string; kinds: Record<MarkKind, string> };
  /** Kinds lit to begin with. Default: none, the resume as it prints. */
  initialMarks?: MarkKind[];
  /** One page under the other at any width, never side by side. Default false: side by side where there is room. */
  stacked?: boolean;
  /** The download link as a large button pinned to the bottom of the screen while the pages scroll under it. Default false: a small link above the pages. */
  dock?: boolean;
  /** The most pages the resume may take. More than that is flagged on the preview (`data-over`). Default 2. */
  maxPages?: number;
  className?: string;
};

const GAP = 24;
/** Stacked, a page grows to no more than this times life size, so it stays readable without towering. */
const STACKED_MAX = 1.25;

/** How many separate stretches of a kind a bullet has. */
const stretches = (bullet: string, kind: MarkKind, terms?: MarkTerms) => markBullet(bullet, terms).filter((run, i, runs) => run.kinds.includes(kind) && !runs[i - 1]?.kinds.includes(kind)).length;

/**
 * The resume's pages (`ResumeSheets`) filling the width they are given: side by side where there is
 * room and one under the other where there is not (always one under the other with `stacked`), scaled
 * to fit, with a link that downloads the file (with `dock`, a large button pinned to the bottom of
 * the screen). The site's Resume overlay uses both: that is all a visitor gets.
 * Given `highlight`, it is also a working tool: a row of five switches, each lighting up one kind of
 * thing in every bullet (action words, hard skills, soft skills, numbers, results). Each kind has a
 * colour and its own style of underline, shown on its switch too, so colour is never the only sign;
 * each switch says how many stretches of its kind the resume has. With nothing switched on the
 * pages are the resume as it downloads.
 */
export function ResumePreview({ title, text, download, highlight, initialMarks = [], stacked = false, dock = false, maxPages = 2, className, ...sheets }: ResumePreviewProps) {
  const [marks, setMarks] = useState<MarkKind[]>(initialMarks);
  const [pages, setPages] = useState(0);
  const toggle = (kind: MarkKind) => setMarks((lit) => (lit.includes(kind) ? lit.filter((other) => other !== kind) : [...lit, kind]));

  // The pages are drawn at their real size and scaled to the room there is.
  const room = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = room.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setWidth(el.clientWidth));
    observer.observe(el);
    setWidth(el.clientWidth);
    return () => observer.disconnect();
  }, []);
  const across = !stacked && pages > 1 && width >= 1040 ? 2 : 1;
  // They fill the width: smaller than life in a narrow place, a little larger in a very wide one.
  const rows = Math.max(1, Math.ceil(pages / across));
  const natural = { width: SHEET_W * across + GAP * (across - 1), height: SHEET_H * rows + GAP * (rows - 1) };
  const scale = width ? Math.min(stacked ? STACKED_MAX : 1.5, width / natural.width) : 1;
  const topLink = download && !dock ? download : null;
  // How many stretches of each kind the resume has, for the switches.
  const counts = useMemo(() => {
    const found = Object.fromEntries(MARK_KINDS.map((kind) => [kind, 0])) as Record<MarkKind, number>;
    for (const role of [...sheets.data.experience, ...(sheets.data.projects ?? [])]) for (const bullet of role.bullets) for (const kind of MARK_KINDS) found[kind] += stretches(bullet, kind, sheets.terms);
    return found;
  }, [sheets.data, sheets.terms]);

  return (
    <div data-resume-preview="" data-over={pages > maxPages ? '' : undefined} className={cn('font-sans text-foreground', className)}>
      {title || topLink ? (
        <div className={cn('flex flex-wrap items-end gap-x-8 gap-y-4', title ? 'justify-between' : 'justify-end')}>
          {title ? (
            <div>
              <h2 className="m-0 font-heading text-[clamp(32px,4vw,56px)] leading-none font-medium tracking-[-0.02em]">{title}</h2>
              {text ? <p className="m-0 mt-3 max-w-[52ch] text-[clamp(15px,1.2vw,17px)] leading-snug text-muted-foreground">{text}</p> : null}
            </div>
          ) : null}
          {topLink ? (
            <a
              href={topLink.href}
              download={topLink.fileName ?? true}
              data-cursor="dot"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-[15px] leading-none font-medium text-background no-underline transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <Download aria-hidden="true" className="size-4" />
              {topLink.label}
            </a>
          ) : null}
        </div>
      ) : null}

      {highlight ? (
        <div role="group" aria-label={highlight.label} className="mt-[clamp(20px,2.4vw,32px)] flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[13px] font-medium tracking-[0.06em] text-muted-foreground uppercase">{highlight.label}</span>
          {MARK_KINDS.map((kind) => {
            const on = marks.includes(kind);
            return (
              <button
                key={kind}
                type="button"
                aria-pressed={on}
                data-mark-switch={kind}
                data-cursor="dot"
                onClick={() => toggle(kind)}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-[14px] leading-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                  on ? 'border-foreground bg-foreground text-background' : 'border-foreground/20 bg-transparent text-foreground hover:border-foreground/50',
                )}
              >
                {/* The kind's colour and its line, as they show on the page. */}
                <span aria-hidden="true" className="grid h-4 w-5 place-items-center rounded-[3px] text-[11px] leading-none font-semibold text-neutral-900" style={{ backgroundColor: MARK_STYLE[kind].tint, textDecoration: `underline ${MARK_STYLE[kind].line} rgb(0 0 0 / 0.6) 1px`, textUnderlineOffset: '2px' }}>
                  Aa
                </span>
                {highlight.kinds[kind]}
                <span data-mark-count="" className={cn('tabular-nums', on ? 'text-background/60' : 'text-muted-foreground')}>
                  {counts[kind]}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      <div ref={room} className={cn((title || topLink || highlight) && 'mt-[clamp(20px,2.4vw,32px)]')}>
        {/* Laid out at their real size and then scaled as a picture, so every line breaks where it does in print. */}
        <div className="mx-auto" style={{ width: natural.width * scale, height: natural.height * scale }}>
          <div className="origin-top-left" style={{ width: natural.width, transform: `scale(${scale})` }}>
            <ResumeSheets {...sheets} marks={marks} onPages={setPages} className="justify-start gap-6" />
          </div>
        </div>
      </div>

      {download && dock ? (
        // Sticky to the bottom of whatever scrolls the pages (the overlay), so it stays on screen over
        // the pages and comes to rest under the last one. A fade keeps the pages from showing through it.
        // Whoever shows this may keep room to the right of the button for something of its own
        // (`--close-room`: the site's overlay puts its close X there on a phone, on the same line).
        <div data-resume-dock="" className="pointer-events-none sticky bottom-0 z-10 -mt-6 flex justify-center bg-linear-to-t from-background via-background/90 to-transparent pt-12 pr-[var(--close-room,0px)] pb-[max(24px,env(safe-area-inset-bottom))]">
          <a
            href={download.href}
            download={download.fileName ?? true}
            data-cursor="dot"
            className="pointer-events-auto inline-flex w-[min(440px,100%)] items-center justify-center gap-3 rounded-full bg-foreground px-10 py-5 text-[clamp(18px,1.5vw,22px)] leading-none font-medium text-background no-underline shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition-[opacity,transform] hover:scale-[1.02] hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <Download aria-hidden="true" className="size-6" />
            {download.label}
          </a>
        </div>
      ) : null}
    </div>
  );
}

import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import type { ResumeData, ResumeEducation, ResumeRole } from '@/components/resume/resume';
import { cn } from '@/lib/utils';

import { markBullet, type MarkKind, type MarkTerms } from './resume-marks';

/* US Letter at 96 CSS px to the inch. */
export const SHEET_W = 816;
export const SHEET_H = 1056;
const PAD_X = 54;
const PAD_Y = 46;
const CONTENT_W = SHEET_W - PAD_X * 2;
const CONTENT_H = SHEET_H - PAD_Y * 2;
/** Bullets that stay on the same page as their role's heading. */
const KEEP_WITH_HEAD = 2;

export type SheetContact = { label: string; href?: string };

export type ResumeSheetsProps = {
  data: ResumeData;
  /** The line under the name, left to right. Kept apart from `data` so private details stay out of shared data. */
  contacts?: SheetContact[];
  /** The kinds of thing lit up in the bullets. None: the resume as it prints. */
  marks?: MarkKind[];
  /** Words to find hard skills and soft skills by, in bullets that carry no marks of their own. */
  terms?: MarkTerms;
  /** Skills as labelled lines ("Design: ..."), in place of `data.skills` as one line. */
  skillLines?: { label: string; items: string }[];
  /** Names for the sections. */
  titles?: { summary?: string; experience?: string; education?: string; skills?: string };
  /** Told how many pages the resume takes, each time it is laid out. */
  onPages?: (count: number) => void;
  className?: string;
};

type Block =
  | { kind: 'header' }
  | { kind: 'summary'; text: string }
  | { kind: 'section'; title: string }
  | { kind: 'roleHead'; role: ResumeRole; bullets: string[]; last: boolean }
  | { kind: 'bullet'; text: string; last: boolean }
  | { kind: 'education'; item: ResumeEducation }
  | { kind: 'skills'; skills: string[] }
  | { kind: 'skillLine'; label: string; items: string; last: boolean };

/**
 * How each kind is lit: a tint, and a line under it of its own style, so the five can be told apart
 * without colour (and in black and white).
 */
export const MARK_STYLE: Record<MarkKind, { tint: string; line: string }> = {
  action: { tint: '#ffd3ca', line: 'solid' },
  tool: { tint: '#ffe1b8', line: 'dashed' },
  soft: { tint: '#fff3a6', line: 'dotted' },
  metric: { tint: '#c4f0d6', line: 'double' },
  win: { tint: '#d3e2ff', line: 'wavy' },
};
/** Where kinds overlap, the one that shows: a number inside a result reads as a number. */
const ON_TOP: MarkKind[] = ['metric', 'tool', 'soft', 'action', 'win'];

function Bullet({ text, marks, terms }: { text: string; marks: MarkKind[]; terms?: MarkTerms }) {
  return (
    <>
      {markBullet(text, terms).map((run, i) => {
        const kind = ON_TOP.find((candidate) => run.kinds.includes(candidate) && marks.includes(candidate));
        if (!kind) return <span key={i}>{run.text}</span>;
        const look = MARK_STYLE[kind];
        return (
          <mark key={i} data-mark={kind} className="bg-transparent text-inherit [box-decoration-break:clone] [-webkit-box-decoration-break:clone]" style={{ backgroundColor: look.tint, textDecoration: `underline ${look.line} rgb(0 0 0 / 0.45) 1px`, textUnderlineOffset: '2px' }}>
            {run.text}
          </mark>
        );
      })}
    </>
  );
}

const dates = (role: ResumeRole) => [role.start, role.end].filter(Boolean).join(' – ');

const BODY = 'text-[10.5px] leading-[1.42] text-neutral-800';
const BULLET = cn(BODY, "relative pl-[13px] before:absolute before:left-[2px] before:content-['•']");

function BlockView({ block, data, contacts, marks, terms }: { block: Block; data: ResumeData; contacts: SheetContact[]; marks: MarkKind[]; terms?: MarkTerms }) {
  switch (block.kind) {
    case 'header':
      return (
        <header className="pb-3 text-center">
          <h1 className="m-0 font-heading text-[25px] leading-tight font-semibold tracking-[-0.01em] text-neutral-950">{data.name}</h1>
          {contacts.length > 0 && (
            <p className="m-0 mt-1 text-[10.5px] leading-snug text-neutral-800">
              {contacts.map((contact, i) => (
                <span key={contact.label}>
                  {i > 0 ? <span className="px-1.5 text-neutral-400">|</span> : null}
                  {contact.href ? (
                    <a href={contact.href} className="text-inherit no-underline">
                      {contact.label}
                    </a>
                  ) : (
                    contact.label
                  )}
                </span>
              ))}
            </p>
          )}
        </header>
      );
    case 'summary':
      return <p className={cn(BODY, 'm-0 pb-2.5')}>{block.text}</p>;
    case 'section':
      return <h2 className="m-0 mb-1.5 border-b border-neutral-900 pb-[3px] font-heading text-[11px] leading-tight font-bold tracking-[0.09em] text-neutral-950 uppercase">{block.title}</h2>;
    case 'roleHead': {
      const { role } = block;
      return (
        <article className={cn(block.last && 'pb-2')}>
          {/* Company and place, then title and dates. With no place on record the dates stand beside the company. */}
          <p className="m-0 flex items-baseline justify-between gap-4 text-[11px] leading-snug font-bold text-neutral-950">
            <span>{role.company}</span>
            {role.location ? <span>{role.location}</span> : <span className="text-[10.5px] font-normal text-neutral-800 italic">{dates(role)}</span>}
          </p>
          <p className="m-0 flex items-baseline justify-between gap-4 text-[10.5px] leading-snug text-neutral-800 italic">
            <span>{role.title}</span>
            {role.location ? <span>{dates(role)}</span> : null}
          </p>
          {block.bullets.length > 0 && (
            <ul className="m-0 mt-[3px] flex list-none flex-col gap-[1.5px] p-0">
              {block.bullets.map((bullet) => (
                <li key={bullet} className={BULLET}>
                  <Bullet text={bullet} marks={marks} terms={terms} />
                </li>
              ))}
            </ul>
          )}
        </article>
      );
    }
    case 'bullet':
      return (
        <p className={cn(BULLET, 'm-0 pt-[1.5px]', block.last && 'pb-2')}>
          <Bullet text={block.text} marks={marks} terms={terms} />
        </p>
      );
    case 'education':
      return (
        <article className="pb-2">
          <p className="m-0 flex items-baseline justify-between gap-4 text-[11px] leading-snug font-bold text-neutral-950">
            <span>{block.item.school}</span>
            {block.item.location ? <span>{block.item.location}</span> : null}
          </p>
          <p className="m-0 flex items-baseline justify-between gap-4 text-[10.5px] leading-snug text-neutral-800 italic">
            <span>{block.item.credential}</span>
            {block.item.date ? <span>{block.item.date}</span> : null}
          </p>
        </article>
      );
    case 'skillLine':
      return (
        <p className={cn(BODY, 'm-0 pt-[1.5px]', block.last && 'pb-2')}>
          {/* Skills lines carry no marks: only what a bullet's own marks say is lit. */}
          <span className="font-bold text-neutral-950">{block.label}: </span>
          {block.items}
        </p>
      );
    case 'skills':
      return (
        <p className={cn(BODY, 'm-0 pb-2')}>
          {block.skills.map((skill, i) => (
            <span key={skill}>
              {i > 0 ? <span className="px-1 text-neutral-400">|</span> : null}
              {skill}
            </span>
          ))}
        </p>
      );
  }
}

function blocksOf(data: ResumeData, titles: Required<NonNullable<ResumeSheetsProps['titles']>>, skillLines: NonNullable<ResumeSheetsProps['skillLines']>): Block[] {
  const blocks: Block[] = [{ kind: 'header' }];
  if (data.summary) blocks.push({ kind: 'section', title: titles.summary }, { kind: 'summary', text: data.summary });
  blocks.push({ kind: 'section', title: titles.experience });
  for (const role of data.experience) {
    const head = role.bullets.slice(0, KEEP_WITH_HEAD);
    const rest = role.bullets.slice(KEEP_WITH_HEAD);
    blocks.push({ kind: 'roleHead', role, bullets: head, last: rest.length === 0 });
    rest.forEach((text, i) => blocks.push({ kind: 'bullet', text, last: i === rest.length - 1 }));
  }
  if (data.education?.length) {
    blocks.push({ kind: 'section', title: titles.education });
    for (const item of data.education) blocks.push({ kind: 'education', item });
  }
  if (skillLines.length > 0) {
    blocks.push({ kind: 'section', title: titles.skills });
    skillLines.forEach((line, i) => blocks.push({ kind: 'skillLine', ...line, last: i === skillLines.length - 1 }));
  } else if (data.skills?.length) blocks.push({ kind: 'section', title: titles.skills }, { kind: 'skills', skills: data.skills });
  return blocks;
}

/** Fills pages from the top. A section's heading stays with what follows it. */
function paginate(blocks: Block[], heights: number[]): Block[][] {
  const pages: Block[][] = [];
  let page: Block[] = [];
  let used = 0;
  blocks.forEach((block, i) => {
    const height = heights[i] ?? 0;
    const needed = block.kind === 'section' ? height + (heights[i + 1] ?? 0) : height;
    if (page.length > 0 && used + needed > CONTENT_H) {
      pages.push(page);
      page = [];
      used = 0;
    }
    page.push(block);
    used += height;
  });
  if (page.length > 0) pages.push(page);
  return pages;
}

/**
 * The resume as US Letter pages, in the classic one-column form of the reference Justin gave
 * (name centred, one contact line, ruled sections, company and place on one line and title and
 * dates on the next, bullets) set in the site's own type. Each block is measured and the pages are
 * filled from the top; a page prints as one sheet (`.resume-page`, see index.css).
 * `marks` lights up kinds of thing in the bullets (action words, hard skills, soft skills, numbers,
 * results): each has a tint and its own style of underline. With none, it is the resume as it prints.
 */
export function ResumeSheets({ data, contacts = [], marks = [], terms, skillLines = [], titles, onPages, className }: ResumeSheetsProps) {
  const names = { summary: 'Summary', experience: 'Work Experience', education: 'Education', skills: 'Skills & Tools', ...titles };
  const blocks = blocksOf(data, names, skillLines);
  const measure = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<Block[][] | null>(null);
  const told = useRef(onPages);
  useEffect(() => {
    told.current = onPages;
  });
  // Laid out again when the words change, not when the marks do: a mark does not move a line.
  const key = JSON.stringify([data, contacts, names, skillLines]);

  useLayoutEffect(() => {
    let live = true;
    setPages(null);
    const lay = () => {
      const el = measure.current;
      if (!el || !live) return;
      // Whoever shows the pages may scale them (CSS zoom): measured against the layer's own width, so
      // the heights are the pages' real ones whatever the scale.
      const scale = el.getBoundingClientRect().width / CONTENT_W || 1;
      const heights = Array.from(el.children).map((child) => (child as HTMLElement).getBoundingClientRect().height / scale);
      const filled = paginate(blocks, heights);
      setPages(filled);
      told.current?.(filled.length);
    };
    // After the fonts are in, so lines break where they will.
    document.fonts.ready.then(lay);
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const view = { data, contacts, marks, terms };
  return (
    <div data-resume-sheets="" data-pages={pages?.length} className={cn('resume-document flex flex-wrap justify-center gap-6 font-sans print:block print:gap-0', className)}>
      {!pages && (
        <div ref={measure} aria-hidden="true" className="pointer-events-none invisible absolute top-0 left-0" style={{ width: CONTENT_W }}>
          {blocks.map((block, i) => (
            <div key={i} className="flow-root">
              <BlockView block={block} {...view} marks={[]} />
            </div>
          ))}
        </div>
      )}
      {pages?.map((page, p) => (
        <section
          key={p}
          aria-label={`Resume page ${p + 1} of ${pages.length}`}
          className="resume-page relative shrink-0 bg-white text-left text-neutral-900 shadow-[0_1px_3px_rgba(0,0,0,0.12),0_10px_30px_rgba(0,0,0,0.08)] print:shadow-none"
          style={{ width: SHEET_W, height: SHEET_H, padding: `${PAD_Y}px ${PAD_X}px` }}
        >
          {page.map((block, i) => (
            <div key={i} className="flow-root">
              <BlockView block={block} {...view} />
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

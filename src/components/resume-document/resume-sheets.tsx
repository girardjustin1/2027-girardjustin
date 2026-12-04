import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

import type { ResumeData, ResumeEducation, ResumeRole } from '@/components/resume/resume';
import { cn } from '@/lib/utils';

import { markBullet, type MarkKind, type MarkTerms } from './resume-marks';

/* US Letter at 96 CSS px to the inch. */
export const SHEET_W = 816;
export const SHEET_H = 1056;
const PAD_X = 56;
const PAD_Y = 52;
const CONTENT_W = SHEET_W - PAD_X * 2;
const CONTENT_H = SHEET_H - PAD_Y * 2;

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
  /**
   * A small picture beside the name, where a resume might have a photo: something that fills its box
   * (`ResumeAvatar`, the site's avatar drawn still). Left out: the name stands alone.
   */
  mark?: ReactNode;
  /** A few words in grey beside the experience heading ("20 years in technology"). */
  experienceNote?: string;
  /** A short list of his strongest skills, set beside the summary. */
  topSkills?: readonly string[];
  /** Names for the sections. */
  titles?: { summary?: string; experience?: string; education?: string; skills?: string };
  /** Told how many pages the resume takes, each time it is laid out. */
  onPages?: (count: number) => void;
  className?: string;
};

type Block =
  | { kind: 'header' }
  | { kind: 'summary'; title: string; text: string; skills: readonly string[] }
  | { kind: 'experience'; title: string; note?: string }
  | { kind: 'role'; role: ResumeRole; last: boolean }
  | { kind: 'foot'; education?: { title: string; items: ResumeEducation[] }; skills?: { title: string; lines: { label?: string; items: string }[] } };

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

/** The left rail holds what a role is (company, title, dates, place); the words stand to its right. */
const ROW = 'grid gap-x-[22px] [grid-template-columns:168px_minmax(0,1fr)]';
const BODY = 'text-[10.5px] leading-[1.5] text-neutral-800';
/** A plain list marker, not a positioned dot: Chrome paints positioned boxes last, which put every bullet
 *  after all the role rails in the PDF's text, so ATS parsers lost which bullets belong to which role. */
const BULLET = cn(BODY, 'ml-[11px] list-disc marker:text-[8px] marker:text-neutral-400');
/** A section's name, and the names in the rail. */
const TITLE = 'm-0 font-heading text-[12px] leading-snug font-semibold tracking-[-0.005em] text-neutral-950';
const GREY = 'text-neutral-500';
/** Static DM Sans (see index.css): it embeds in the PDF as TrueType, so parsers keep spaces and lines. */
const STATIC_FONTS = { '--app-font-heading': "'DM Sans', sans-serif", '--app-font-sans': "'DM Sans', sans-serif" } as CSSProperties;
const RULE = 'border-t border-neutral-950';

/**
 * A round face with two eyes, flat black: the site's avatar as it stands at rest (a circle, with its
 * eyes a little above the middle), drawn still so it prints sharp. It stands beside the name, where a
 * resume might have a photo.
 */
export function ResumeAvatar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" className={cn('block size-full', className)}>
      <circle cx="50" cy="50" r="50" fill="#0a0a0a" />
      <ellipse cx="37.5" cy="47" rx="6" ry="8.6" fill="#f5f2ea" />
      <ellipse cx="62.5" cy="47" rx="6" ry="8.6" fill="#f5f2ea" />
    </svg>
  );
}

const Contact = ({ contact }: { contact: SheetContact }) =>
  contact.href ? (
    <a href={contact.href} className="text-inherit no-underline">
      {contact.label}
    </a>
  ) : (
    <>{contact.label}</>
  );

/** The one line that heads every page after the first: whose resume it is, and how to reach him. */
function Runner({ data, contacts }: { data: ResumeData; contacts: SheetContact[] }) {
  return (
    <p data-resume-runner="" className="m-0 flex items-baseline justify-between gap-6 pb-[22px] text-[10.5px] leading-snug text-neutral-800">
      <span className="font-heading text-[12px] font-semibold text-neutral-950">
        {data.name} <span className={cn('font-medium', GREY)}>· {data.headline}</span>
      </span>
      <span>
        {contacts.map((contact, i) => (
          <span key={contact.label}>
            {i > 0 ? <span className={cn('px-[5px]', GREY)}>·</span> : null}
            <Contact contact={contact} />
          </span>
        ))}
      </span>
    </p>
  );
}

function BlockView({ block, data, contacts, marks, terms, mark }: { block: Block; data: ResumeData; contacts: SheetContact[]; marks: MarkKind[]; terms?: MarkTerms; mark?: ReactNode }) {
  switch (block.kind) {
    case 'header':
      return (
        <header className="flex items-center justify-between gap-8 pb-[26px]">
          <div className="flex items-center gap-[18px]">
            {mark ? (
              <span data-resume-mark="" className="block size-[60px] shrink-0">
                {mark}
              </span>
            ) : null}
            {/* The name, and under it the title in grey at the same size, as the About page sets its headline. */}
            <div className="font-heading text-[31px] leading-[1.06] font-medium tracking-[-0.035em]">
              <h1 className="m-0 text-[length:inherit] leading-[inherit] font-[inherit] tracking-[inherit] text-neutral-950">{data.name}</h1>
              <p className="m-0 text-neutral-400">{data.headline}</p>
            </div>
          </div>
          {contacts.length > 0 && (
            <ul className="m-0 flex list-none flex-col p-0 text-[10.5px] leading-[1.5] font-semibold text-neutral-950">
              {contacts.map((contact) => (
                <li key={contact.label}>
                  <Contact contact={contact} />
                </li>
              ))}
            </ul>
          )}
        </header>
      );
    case 'summary':
      return (
        <section className={cn(ROW, RULE, 'pt-[14px] pb-[18px]')}>
          <h2 className={TITLE}>{block.title}</h2>
          {/* The summary, and beside it his strongest skills as a short list. */}
          <div className={cn(block.skills.length > 0 && 'grid gap-x-[22px] [grid-template-columns:minmax(0,1fr)_150px]')}>
            <p className="m-0 text-[11.5px] leading-[1.5] text-neutral-900">{block.text}</p>
            {block.skills.length > 0 && (
              <ul data-resume-top-skills="" className="m-0 flex list-none flex-col p-0 pt-[1px]">
                {block.skills.map((skill) => (
                  <li key={skill} className={BULLET}>
                    {skill}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      );
    case 'experience':
      return (
        <h2 className={cn(TITLE, RULE, 'pt-[14px] pb-[14px]')}>
          {block.title}
          {block.note ? <span className={cn('ml-[6px] font-medium', GREY)}>{block.note}</span> : null}
        </h2>
      );
    case 'role': {
      const { role } = block;
      return (
        <article className={cn(ROW, block.last ? 'pb-[20px]' : 'pb-[15px]')}>
          <div className="text-[10.5px] leading-[1.5] text-neutral-800">
            <h3 className={TITLE}>{role.company}</h3>
            <p className="m-0">{role.title}</p>
            <p className={cn('m-0 tabular-nums', GREY)}>{dates(role)}</p>
            {role.location ? <p className={cn('m-0', GREY)}>{role.location}</p> : null}
          </div>
          <div className={role.about ? undefined : 'pt-[1.5px]'}>
            {/* What the company is, in a line, before what he did there: set like the company name beside it
                (same size, weight and face), so the two read as one heading across the row. */}
            {role.about ? (
              <p data-role-about="" className={cn(TITLE, 'pb-[4px]')}>
                {role.about}
              </p>
            ) : null}
            <ul className="m-0 flex list-none flex-col gap-[2.5px] p-0">
              {role.bullets.map((bullet) => (
                <li key={bullet} className={BULLET}>
                  <Bullet text={bullet} marks={marks} terms={terms} />
                </li>
              ))}
            </ul>
          </div>
        </article>
      );
    }
    case 'foot':
      // Education and skills side by side, each under its own rule.
      return (
        <div className={cn('grid gap-x-[28px]', block.education && block.skills ? '[grid-template-columns:minmax(0,5fr)_minmax(0,7fr)]' : 'grid-cols-1')}>
          {block.education ? (
            <section className={cn(RULE, 'pt-[14px]')}>
              <h2 className={TITLE}>{block.education.title}</h2>
              <ul className="m-0 mt-[8px] flex list-none flex-col gap-[6px] p-0">
                {block.education.items.map((item) => (
                  <li key={item.school} className={BODY}>
                    <span className="block font-semibold text-neutral-950">{item.school}</span>
                    <span className="block">{item.credential}</span>
                    <span className={cn('block tabular-nums', GREY)}>{[item.date, item.location].filter(Boolean).join(' · ')}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {block.skills ? (
            <section className={cn(RULE, 'pt-[14px]')}>
              <h2 className={TITLE}>{block.skills.title}</h2>
              {/* Skills lines carry no marks: only what a bullet's own marks say is lit. */}
              <ul className="m-0 mt-[8px] flex list-none flex-col gap-[6px] p-0">
                {block.skills.lines.map((line) => (
                  <li key={line.label ?? line.items} className={BODY}>
                    {line.label ? <span className="block font-semibold text-neutral-950">{line.label}</span> : null}
                    <span className="block">{line.items}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      );
  }
}

function blocksOf(data: ResumeData, titles: Required<NonNullable<ResumeSheetsProps['titles']>>, skillLines: NonNullable<ResumeSheetsProps['skillLines']>, note: string | undefined, topSkills: readonly string[]): Block[] {
  const blocks: Block[] = [{ kind: 'header' }];
  if (data.summary) blocks.push({ kind: 'summary', title: titles.summary, text: data.summary, skills: topSkills });
  blocks.push({ kind: 'experience', title: titles.experience, note });
  data.experience.forEach((role, i) => blocks.push({ kind: 'role', role, last: i === data.experience.length - 1 }));
  const lines = skillLines.length > 0 ? skillLines : data.skills?.length ? [{ items: data.skills.join(', ') }] : [];
  const education = data.education?.length ? { title: titles.education, items: data.education } : undefined;
  const skills = lines.length > 0 ? { title: titles.skills, lines } : undefined;
  if (education || skills) blocks.push({ kind: 'foot', education, skills });
  return blocks;
}

/**
 * Fills pages from the top. A role is never cut in two, the experience heading stays with the role
 * after it, and every page after the first begins with the one-line header (`runner` is its height).
 */
function paginate(blocks: Block[], heights: number[], runner: number): Block[][] {
  const pages: Block[][] = [];
  let page: Block[] = [];
  let used = 0;
  blocks.forEach((block, i) => {
    const height = heights[i] ?? 0;
    const needed = block.kind === 'experience' ? height + (heights[i + 1] ?? 0) : height;
    if (page.length > 0 && used + needed > CONTENT_H) {
      pages.push(page);
      page = [];
      used = runner;
    }
    page.push(block);
    used += height;
  });
  if (page.length > 0) pages.push(page);
  return pages;
}

/**
 * The resume as US Letter pages, laid out as a designer would (Justin, Dec 3 2026: "a better layout
 * with better typography hierarchy ... a resume made by a designer with some flavor added from the
 * portfolio look and feel or the avatar"), after the two-page template in the guide he gave
 * (references/ines-mir/two-page-resume-template.png) and set in the site's own type:
 * - the name with the title under it in grey, the avatar beside them where a photo might be, and the
 *   ways to reach him in a block on the right;
 * - a ruled summary with a short list of top skills beside it;
 * - ruled sections; in each role the company, title, dates and place stand in a rail on the left and,
 *   to the right, a line on what the company is and then the bullets;
 * - every page after the first opens with one line (name, title, contacts);
 * - education and skills side by side at the foot, and a page count on each page.
 * It is all real text, top to bottom, for screening software. Each block is measured and the pages
 * are filled from the top; a role is never cut in two. A page prints as one sheet (`.resume-page`,
 * see index.css).
 * `marks` lights up kinds of thing in the bullets (action words, hard skills, soft skills, numbers,
 * results): each has a tint and its own style of underline. With none, it is the resume as it prints.
 */
export function ResumeSheets({ data, contacts = [], marks = [], terms, skillLines = [], mark, experienceNote, topSkills = [], titles, onPages, className }: ResumeSheetsProps) {
  const names = { summary: 'Summary', experience: 'Work Experience', education: 'Education', skills: 'Skills & Tools', ...titles };
  const blocks = blocksOf(data, names, skillLines, experienceNote, topSkills);
  const measure = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<Block[][] | null>(null);
  const told = useRef(onPages);
  useEffect(() => {
    told.current = onPages;
  });
  // Laid out again when the words change, not when the marks do: a mark does not move a line.
  const key = JSON.stringify([data, contacts, names, skillLines, experienceNote, topSkills, Boolean(mark)]);

  useLayoutEffect(() => {
    let live = true;
    setPages(null);
    const lay = () => {
      const el = measure.current;
      if (!el || !live) return;
      // Whoever shows the pages may scale them: measured against the layer's own width, so the
      // heights are the pages' real ones whatever the scale.
      const scale = el.getBoundingClientRect().width / CONTENT_W || 1;
      const heights = Array.from(el.children).map((child) => (child as HTMLElement).getBoundingClientRect().height / scale);
      // The last one measured is the header that pages after the first begin with.
      const runner = heights.pop() ?? 0;
      const filled = paginate(blocks, heights, runner);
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

  const view = { data, contacts, marks, terms, mark };
  return (
    <div data-resume-sheets="" data-pages={pages?.length} className={cn('resume-document flex flex-wrap justify-center gap-6 font-sans print:block print:gap-0', className)} style={STATIC_FONTS}>
      {!pages && (
        <div ref={measure} aria-hidden="true" className="pointer-events-none invisible absolute top-0 left-0" style={{ width: CONTENT_W }}>
          {blocks.map((block, i) => (
            <div key={i} className="flow-root">
              <BlockView block={block} {...view} marks={[]} />
            </div>
          ))}
          <div className="flow-root">
            <Runner data={data} contacts={contacts} />
          </div>
        </div>
      )}
      {pages?.map((page, p) => (
        <section
          key={p}
          aria-label={`Resume page ${p + 1} of ${pages.length}`}
          className="resume-page relative shrink-0 bg-white text-left text-neutral-900 shadow-[0_1px_3px_rgba(0,0,0,0.12),0_10px_30px_rgba(0,0,0,0.08)] print:shadow-none"
          style={{ width: SHEET_W, height: SHEET_H, padding: `${PAD_Y}px ${PAD_X}px` }}
        >
          {p > 0 ? <Runner data={data} contacts={contacts} /> : null}
          {page.map((block, i) => (
            <div key={i} className="flow-root">
              <BlockView block={block} {...view} />
            </div>
          ))}
          {/* At the foot, out of the words' way: which page of how many. */}
          <p data-resume-foot="" className={cn('absolute m-0 text-[9.5px] leading-none font-semibold', GREY)} style={{ left: PAD_X, bottom: 26 }}>
            Page {p + 1} / {pages.length}
          </p>
        </section>
      ))}
    </div>
  );
}

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

import type { ResumeData, ResumeEducation, ResumeRole } from '@/components/resume/resume';
import { cn } from '@/lib/utils';

import { markBullet, stripMarks, type MarkKind, type MarkTerms, type PartKind, type SheetMark } from './resume-marks';

/* US Letter at 96 CSS px to the inch. */
export const SHEET_W = 816;
export const SHEET_H = 1056;
const PAD_X = 56;
const PAD_Y = 52;
const CONTENT_W = SHEET_W - PAD_X * 2;
const CONTENT_H = SHEET_H - PAD_Y * 2;

export type SheetContact = {
  label: string;
  href?: string;
  /** Also on the one line that heads every page after the first. Default true; `false` keeps it to page 1's header. */
  runner?: boolean;
};

export type ResumeSheetsProps = {
  data: ResumeData;
  /** The line under the name, left to right. Kept apart from `data` so private details stay out of shared data. */
  contacts?: SheetContact[];
  /** The kinds of thing lit up in the bullets. None: the resume as it prints. */
  marks?: SheetMark[];
  /** Words to find hard skills and soft skills by, in bullets that carry no marks of their own. */
  terms?: MarkTerms;
  /** Skills as labelled lines ("Design: ..."), in place of `data.skills` as one line. */
  skillLines?: { label: string; items: string }[];
  /**
   * A small picture beside the name, where a resume might have a photo: something that fills its box
   * (`ResumeAvatar`, the site's avatar drawn still). Left out: the name stands alone.
   */
  mark?: ReactNode;
  /** A few words in grey beside the experience heading ("over a decade in design and technology"). */
  experienceNote?: string;
  /** One line after the last role, linking to the rest of the history (Justin, Dec 14 2026: "Earlier roles on LinkedIn →"). */
  moreRoles?: { label: string; href: string };
  /**
   * The company the `moreRoles` line follows, so it sits where the left-out roles fall in date order (Dec 21 2026). Left
   * out, or matching no role, it follows the last role.
   */
  moreRolesAfter?: string;
  /** A short list of his strongest skills, set beside the summary. */
  topSkills?: readonly string[];
  /** Names for the sections. */
  titles?: { summary?: string; experience?: string; projects?: string; education?: string; skills?: string };
  /** Told how many pages the resume takes, each time it is laid out. */
  onPages?: (count: number) => void;
  className?: string;
};

type Block =
  | { kind: 'header' }
  | { kind: 'summary'; title: string; text: string; skills: readonly string[] }
  | { kind: 'experience'; title: string; note?: string }
  | { kind: 'role'; role: ResumeRole; last: boolean }
  | { kind: 'more'; label: string; href: string }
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
/** The writing-method parts, in the Playground's framework colours (X/R green, Y violet, Z/A blue, S stone, T amber). */
export const PART_STYLE: Record<PartKind, { tint: string; line: string }> = {
  x: { tint: '#a7f3d0', line: 'none' },
  y: { tint: '#ddd6fe', line: 'none' },
  z: { tint: '#bae6fd', line: 'none' },
  s: { tint: '#e7e5e4', line: 'none' },
  t: { tint: '#fde68a', line: 'none' },
  a: { tint: '#bae6fd', line: 'none' },
  r: { tint: '#a7f3d0', line: 'none' },
};
/** Where kinds overlap, the one that shows: a number inside a result reads as a number; a measure or a "how" worded
 *  inside a result (X, or R in STAR) shows as that part, since the result is usually the outer span. */
const ON_TOP: SheetMark[] = ['y', 'z', 's', 't', 'a', 'x', 'r', 'metric', 'tool', 'soft', 'action', 'win'];

/** Hyphenated words (e-commerce, end-to-end) never break at the hyphen: some ATS parsers read a line
 *  break there as "e- commerce". The text is unchanged; only the wrapping is held. */
const HYPHENATED = /([\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)+)/u;
const Unbroken = ({ text }: { text: string }) => (
  <>
    {text.split(HYPHENATED).map((part, i) =>
      i % 2 === 1 ? (
        <span key={i} className="whitespace-nowrap">
          {part}
        </span>
      ) : (
        part
      ),
    )}
  </>
);

function Bullet({ text, marks, terms }: { text: string; marks: SheetMark[]; terms?: MarkTerms }) {
  return (
    <>
      {markBullet(text, terms).map((run, i) => {
        const kind = ON_TOP.find((candidate) => run.kinds.includes(candidate) && marks.includes(candidate));
        if (!kind)
          return (
            <span key={i}>
              <Unbroken text={run.text} />
            </span>
          );
        const look = kind in PART_STYLE ? PART_STYLE[kind as PartKind] : MARK_STYLE[kind as MarkKind];
        return (
          <mark key={i} data-mark={kind} className="bg-transparent text-inherit [box-decoration-break:clone] [-webkit-box-decoration-break:clone]" style={{ backgroundColor: look.tint, textDecoration: look.line === 'none' ? 'none' : `underline ${look.line} rgb(0 0 0 / 0.45) 1px`, textUnderlineOffset: '2px' }}>
            <Unbroken text={run.text} />
          </mark>
        );
      })}
    </>
  );
}

const dates = (role: ResumeRole) => [role.start, role.end].filter(Boolean).join(' – ');

const BODY = 'text-[10.5px] leading-[1.45] text-neutral-800';
/** A real "•" hung in the margin, not a positioned dot: Chrome paints positioned boxes last, which put every
 *  bullet after all the role rails in the PDF's text; and list markers leave no "•" in the text for parsers. */
const BULLET = cn(BODY, "pl-[11px] -indent-[11px] before:inline-block before:w-[11px] before:indent-0 before:whitespace-pre before:text-neutral-400 before:content-['•_']");
/** A section's name, and each role's company. */
const TITLE = 'm-0 font-heading text-[12px] leading-snug font-semibold tracking-[-0.005em] text-neutral-950';
const GREY = 'text-neutral-500';
/** A space the PDF keeps as a real character. Spacing made by layout (gaps, padding) prints as no
 *  character at all, so a parser that reads the text layer runs the words together ("Inc.· Senior",
 *  "(Contract)Jul 2026"). Put one between fields that layout keeps apart. */
const Space = () => <span className="whitespace-pre"> </span>;
/** The "·" between fields, with real spaces either side (not padding) for the same reason. */
const Dot = ({ className }: { className?: string }) => <span className={cn('whitespace-pre', GREY, className)}> · </span>;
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
    <p data-resume-runner="" className="m-0 flex items-baseline justify-between gap-6 pb-[16px] text-[10.5px] leading-snug text-neutral-800">
      <span className="font-heading text-[12px] font-semibold text-neutral-950">
        {data.name} <span className={cn('font-medium', GREY)}>· {data.headline}</span>
        <Space />
      </span>
      <span>
        {contacts.filter((contact) => contact.runner !== false).map((contact, i) => (
          <span key={contact.label}>
            {i > 0 ? <Dot /> : null}
            <Contact contact={contact} />
          </span>
        ))}
      </span>
    </p>
  );
}

function BlockView({ block, data, contacts, marks, terms, mark }: { block: Block; data: ResumeData; contacts: SheetContact[]; marks: SheetMark[]; terms?: MarkTerms; mark?: ReactNode }) {
  switch (block.kind) {
    case 'header':
      return (
        <header className="flex items-center gap-[18px] pb-[26px]">
          {mark ? (
            <span data-resume-mark="" className="block size-[60px] shrink-0">
              {mark}
            </span>
          ) : null}
          <div className="min-w-0">
            {/* The name, and under it the title in grey at the same size, as the About page sets its headline. */}
            <div className="font-heading text-[31px] leading-[1.06] font-medium tracking-[-0.035em]">
              <h1 className="m-0 text-[length:inherit] leading-[inherit] font-[inherit] tracking-[inherit] text-neutral-950">{data.name}</h1>
              <p className="m-0 text-neutral-400">{data.headline}</p>
            </div>
            {/* The ways to reach him on one line under the name, not in a column of their own, so parsers
                read them as the contact block. */}
            {contacts.length > 0 && (
              <p data-resume-contacts="" className="m-0 pt-[9px] text-[10.5px] leading-[1.5] font-semibold text-neutral-950">
                {contacts.map((contact, i) => (
                  <span key={contact.label}>
                    {i > 0 ? <Dot className="font-medium" /> : null}
                    <Contact contact={contact} />
                  </span>
                ))}
              </p>
            )}
          </div>
        </header>
      );
    case 'summary':
      return (
        <section className={cn(RULE, 'pt-[14px] pb-[18px]')}>
          <h2 className={cn(TITLE, 'pb-[8px]')}>{block.title}</h2>
          {/* One column, for ATS parsers: the summary, then his strongest skills on a line beneath it.
              A skills column beside the summary got read in among the summary's sentences. */}
          <p className="m-0 text-[11.5px] leading-[1.5] text-neutral-900">{stripMarks(block.text)}</p>
          {block.skills.length > 0 && (
            <ul data-resume-top-skills="" className="m-0 flex list-none flex-wrap gap-x-[16px] gap-y-[2px] p-0 pt-[8px]">
              {block.skills.map((skill) => (
                <li key={skill} className={BULLET}>
                  {skill}
                </li>
              ))}
            </ul>
          )}
        </section>
      );
    case 'experience':
      return (
        <h2 className={cn(TITLE, RULE, 'pt-[14px] pb-[14px]')}>
          {block.title}
          {block.note ? <span className={cn('ml-[6px] font-medium', GREY)}>{block.note}</span> : null}
        </h2>
      );
    case 'more':
      return (
        <p data-more-roles="" className={cn(BODY, 'm-0 -mt-[8px] pb-[16px]')}>
          <a href={block.href} className="text-neutral-950 underline decoration-neutral-300 underline-offset-2">
            {block.label}
          </a>
        </p>
      );
    case 'role': {
      const { role } = block;
      return (
        <article className={block.last ? 'pb-[18px]' : 'pb-[12px]'}>
          {/* One column, for ATS parsers: company, title and dates on one line, then what the company is,
              then the bullets. A rail beside the bullets let column-detecting parsers pair one role's
              dates with the next role's work. The "·" separators are real text so parsers keep fields apart. */}
          <div className="flex items-baseline justify-between gap-6">
            <div className="min-w-0">
              <h3 className={cn(TITLE, 'inline')}>{role.company}</h3>
              {role.title ? <span className={cn(TITLE, 'font-medium', GREY)}> · {role.title}</span> : null}
              <Space />
            </div>
            <p className={cn('m-0 shrink-0 text-[10.5px] leading-snug tabular-nums', GREY)}>
              {dates(role)}
              {role.location ? ` · ${role.location}` : null}
            </p>
          </div>
          {/* What the company is, in a line, set like the company name (same size, weight and face). */}
          {role.about ? (
            <p data-role-about="" className={cn(TITLE, 'pt-[2px] pb-[4px]')}>
              {role.about}
            </p>
          ) : null}
          {/* Where to see the work: one line of live links (the hosted Storybooks), as real text. */}
          {role.links?.length ? (
            <p data-role-links="" className={cn(BODY, 'm-0 pb-[4px]')}>
              {role.links.map((link, i) => (
                <span key={link.href}>
                  {i > 0 ? <Dot /> : null}
                  <a href={link.href} className="text-neutral-950 underline decoration-neutral-300 underline-offset-2">
                    {link.label}
                  </a>
                </span>
              ))}
            </p>
          ) : null}
          <ul className={cn('m-0 flex list-none flex-col gap-[1.5px] p-0', !role.about && 'pt-[4px]')}>
            {role.bullets.map((bullet) => (
              <li key={bullet} className={BULLET}>
                <Bullet text={bullet} marks={marks} terms={terms} />
              </li>
            ))}
          </ul>
        </article>
      );
    }
    case 'foot':
      // Education, then skills, each under its own rule: one column, for ATS parsers. Side by side, a
      // column-detecting parser read their lines in turn, mixing the degree into the skills.
      return (
        <div className="flex flex-col gap-y-[10px]">
          {block.education ? (
            <section className={cn(RULE, 'pt-[14px]')}>
              <h2 className={TITLE}>{block.education.title}</h2>
              <ul className="m-0 mt-[8px] flex list-none flex-col gap-[4px] p-0">
                {block.education.items.map((item) => (
                  // School, credential, then date and place, on one line (it wraps if it must).
                  <li key={item.school} className={BODY}>
                    <span className="font-semibold text-neutral-950">{item.school}</span>
                    {item.credential ? <> · {item.credential}</> : null}
                    <span className={cn('tabular-nums', GREY)}> · {[item.date, item.location].filter(Boolean).join(' · ')}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          {block.skills ? (
            <section className={cn(RULE, 'pt-[14px]')}>
              <h2 className={TITLE}>{block.skills.title}</h2>
              {/* Skills lines carry no marks: only what a bullet's own marks say is lit. */}
              <ul className="m-0 mt-[8px] flex list-none flex-col gap-[4px] p-0">
                {block.skills.lines.map((line) => (
                  // The group's name leads its line ("Design: ..."), a form parsers read as a labelled skills list.
                  <li key={line.label ?? line.items} className={BODY}>
                    {line.label ? <span className="font-semibold text-neutral-950">{line.label}: </span> : null}
                    {line.items}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      );
  }
}

function blocksOf(data: ResumeData, titles: Required<NonNullable<ResumeSheetsProps['titles']>>, skillLines: NonNullable<ResumeSheetsProps['skillLines']>, note: string | undefined, topSkills: readonly string[], more?: ResumeSheetsProps['moreRoles'], moreAfter?: string): Block[] {
  const blocks: Block[] = [{ kind: 'header' }];
  if (data.summary) blocks.push({ kind: 'summary', title: titles.summary, text: data.summary, skills: topSkills });
  blocks.push({ kind: 'experience', title: titles.experience, note });
  const want = moreAfter?.trim().toLowerCase();
  const at = want ? data.experience.findIndex((r) => r.company.toLowerCase().startsWith(want)) : -1;
  const after = at >= 0 ? at : data.experience.length - 1;
  data.experience.forEach((role, i) => {
    blocks.push({ kind: 'role', role, last: i === data.experience.length - 1 });
    if (more && i === after) blocks.push({ kind: 'more', ...more });
  });
  if (more && data.experience.length === 0) blocks.push({ kind: 'more', ...more });
  // Projects, when the data has any (tailored resumes only): a plain "Projects" heading in reading order, for ATS.
  if (data.projects?.length) {
    blocks.push({ kind: 'experience', title: titles.projects });
    data.projects.forEach((role, i) => blocks.push({ kind: 'role', role, last: i === data.projects!.length - 1 }));
  }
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
 *   ways to reach him on one line beneath;
 * - a ruled summary with a short list of top skills on a line under it;
 * - ruled sections; each role opens with one line (company · title, then dates and place on the
 *   right), then a line on what the company is, then the bullets at full width;
 * - every page after the first opens with one line (name, title, contacts);
 * - education, then skills, at the foot, and a page count on each page.
 * One column throughout, for screening software (Justin chose this on Dec 4 2026 after an ATS check:
 * side columns let parsers mix one block's lines into another's). It is all real text, top to bottom,
 * with a real "•" before each bullet. Each block is measured and the pages
 * are filled from the top; a role is never cut in two. A page prints as one sheet (`.resume-page`,
 * see index.css).
 * `marks` lights up kinds of thing in the bullets (action words, hard skills, soft skills, numbers,
 * results): each has a tint and its own style of underline. With none, it is the resume as it prints.
 */
export function ResumeSheets({ data, contacts = [], marks = [], terms, skillLines = [], mark, experienceNote, moreRoles, moreRolesAfter, topSkills = [], titles, onPages, className }: ResumeSheetsProps) {
  const names = { summary: 'Summary', experience: 'Work Experience', projects: 'Projects', education: 'Education', skills: 'Skills & Tools', ...titles };
  const blocks = blocksOf(data, names, skillLines, experienceNote, topSkills, moreRoles, moreRolesAfter);
  const measure = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<Block[][] | null>(null);
  const told = useRef(onPages);
  useEffect(() => {
    told.current = onPages;
  });
  // Laid out again when the words change, not when the marks do: a mark does not move a line.
  const key = JSON.stringify([data, contacts, names, skillLines, experienceNote, moreRoles, moreRolesAfter, topSkills, Boolean(mark)]);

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

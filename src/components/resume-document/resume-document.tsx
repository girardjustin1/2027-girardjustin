import { Fragment, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { AtSign, Calendar, Link2, MapPin, Phone } from 'lucide-react';

import type { ResumeData, ResumeEducation, ResumeRole } from '@/components/resume/resume';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/* Page geometry (US Letter at 96 CSS px per inch)                     */
/* ------------------------------------------------------------------ */

const PAGE_W = 816; // 8.5in
const PAGE_H = 1056; // 11in
const PAD_X = 56; // ~0.58in
const PAD_Y = 48; // 0.5in
const CONTENT_W = PAGE_W - PAD_X * 2;
const CONTENT_H = PAGE_H - PAD_Y * 2;
/** Bullets that always stay on the same page as their role heading. */
const KEEP_WITH_HEAD = 2;

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type DocContact = {
  kind: 'phone' | 'email' | 'link' | 'location';
  label: string;
  href?: string;
};

export type ResumeDocumentProps = {
  data: ResumeData;
  /** Contact row under the headline. Kept separate so private details stay out of shared data. */
  contacts?: DocContact[];
  /** Accent for the headline and company names. */
  accent?: string;
  /** Bold numbers in bullets ($6.5M, 95%, 13+, 175,000), like the reference PDF. */
  boldNumbers?: boolean;
  skillsTitle?: string;
  className?: string;
};

type Block =
  | { kind: 'header' }
  | { kind: 'summary'; text: string }
  | { kind: 'section'; title: string; continued?: boolean }
  /** Title, company, dates and the first bullets: always kept together. */
  | { kind: 'roleHead'; role: ResumeRole; bullets: string[]; endsRole: boolean; lastInSection: boolean }
  /** Remaining bullets: a page may break between them. */
  | { kind: 'roleBullet'; text: string; endsRole: boolean; lastInSection: boolean }
  | { kind: 'skills'; skills: string[] }
  | { kind: 'education'; item: ResumeEducation; lastInSection: boolean };

/* ------------------------------------------------------------------ */
/* Text helpers                                                        */
/* ------------------------------------------------------------------ */

const NUMBER_PATTERN = /(\$[\d.,]+[MKB]?\+?|\d[\d,.]*\s?%|\d[\d,]*\+|\d{1,3}(?:,\d{3})+)/g;

function emphasize(text: string, on: boolean): ReactNode {
  if (!on) return text;
  return text.split(NUMBER_PATTERN).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-neutral-900">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

const BULLET =
  "relative pl-3 text-[11px] leading-[1.45] text-neutral-700 before:absolute before:left-0 before:content-['•']";

/** Spacing + dashed divider after the last piece of a role. */
function roleEnd(endsRole: boolean, lastInSection: boolean) {
  if (!endsRole) return '';
  return lastInSection ? 'pb-2.5 mb-5' : 'pb-2.5 mb-2.5 border-b border-dashed border-neutral-300';
}

const CONTACT_ICON = { phone: Phone, email: AtSign, link: Link2, location: MapPin } as const;

/* ------------------------------------------------------------------ */
/* Blocks                                                              */
/* ------------------------------------------------------------------ */

function BlockView({
  block,
  data,
  contacts,
  accent,
  boldNumbers,
}: {
  block: Block;
  data: ResumeData;
  contacts: DocContact[];
  accent: string;
  boldNumbers: boolean;
}) {
  switch (block.kind) {
    case 'header':
      return (
        <header className="pb-6">
          <h1 className="font-heading text-[40px] leading-[1.05] font-bold tracking-tight text-neutral-950">
            {data.name}
          </h1>
          <p className="mt-1.5 font-heading text-[19px] font-semibold" style={{ color: accent }}>
            {data.headline}
          </p>
          {contacts.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[11.5px] font-semibold text-neutral-800">
              {contacts.map((c) => {
                const Icon = CONTACT_ICON[c.kind];
                const inner = (
                  <>
                    <Icon aria-hidden className="size-3.5 text-neutral-500" />
                    {c.label}
                  </>
                );
                return (
                  <li key={c.label} className="flex items-center gap-1.5">
                    {c.href ? (
                      <a href={c.href} className="flex items-center gap-1.5">
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </header>
      );

    case 'summary':
      return (
        <p className="pb-6 text-[12px] leading-[1.55] text-neutral-700">
          {emphasize(block.text, boldNumbers)}
        </p>
      );

    case 'section':
      return (
        <h2 className="mb-2.5 border-b-[3px] border-neutral-900 pb-1 font-heading text-[18px] font-bold tracking-tight text-neutral-950 uppercase">
          {block.title}
        </h2>
      );

    case 'roleHead': {
      const { role } = block;
      return (
        <article className={roleEnd(block.endsRole, block.lastInSection)}>
          <h3 className="font-heading text-[15.5px] leading-snug font-normal text-neutral-950">
            {role.title}
          </h3>
          <p className="mt-0.5 text-[13.5px] font-bold" style={{ color: accent }}>
            {role.company}
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-0.5 text-[11px] text-neutral-600">
            <span className="flex items-center gap-1.5">
              <Calendar aria-hidden className="size-3 text-neutral-500" />
              {role.start} – {role.end}
            </span>
            {role.location && (
              <span className="flex items-center gap-1.5">
                <MapPin aria-hidden className="size-3 text-neutral-500" />
                {role.location}
              </span>
            )}
          </p>
          <ul className="mt-1.5 flex flex-col gap-0.5">
            {block.bullets.map((b) => (
              <li key={b} className={BULLET}>
                {emphasize(b, boldNumbers)}
              </li>
            ))}
          </ul>
        </article>
      );
    }

    case 'roleBullet':
      return (
        <div className={cn('pt-0.5', roleEnd(block.endsRole, block.lastInSection))}>
          <p className={BULLET}>{emphasize(block.text, boldNumbers)}</p>
        </div>
      );

    case 'skills':
      return (
        <p className="mb-5 pt-1 text-[12px] leading-[1.55] text-neutral-700">
          {block.skills.join(', ')}.
        </p>
      );

    case 'education':
      return (
        <article
          className={cn(
            'pb-2.5',
            block.lastInSection ? 'mb-5' : 'mb-2.5 border-b border-dashed border-neutral-300',
          )}
        >
          <h3 className="font-heading text-[15.5px] leading-snug text-neutral-950">
            {block.item.credential}
          </h3>
          <p className="mt-0.5 text-[13.5px] font-bold" style={{ color: accent }}>
            {block.item.school}
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-x-4 text-[11px] text-neutral-600">
            {block.item.date && (
              <span className="flex items-center gap-1.5">
                <Calendar aria-hidden className="size-3 text-neutral-500" />
                {block.item.date}
              </span>
            )}
            {block.item.location && (
              <span className="flex items-center gap-1.5">
                <MapPin aria-hidden className="size-3 text-neutral-500" />
                {block.item.location}
              </span>
            )}
          </p>
        </article>
      );
  }
}

/* ------------------------------------------------------------------ */
/* Pagination                                                          */
/* ------------------------------------------------------------------ */

function buildBlocks(data: ResumeData, skillsTitle: string): Block[] {
  const blocks: Block[] = [{ kind: 'header' }];
  if (data.summary) {
    blocks.push({ kind: 'section', title: 'Summary' }, { kind: 'summary', text: data.summary });
  }
  blocks.push({ kind: 'section', title: 'Experience' });
  data.experience.forEach((role, i) => {
    const lastInSection = i === data.experience.length - 1;
    const head = role.bullets.slice(0, KEEP_WITH_HEAD);
    const rest = role.bullets.slice(KEEP_WITH_HEAD);
    blocks.push({ kind: 'roleHead', role, bullets: head, endsRole: rest.length === 0, lastInSection });
    rest.forEach((text, j) =>
      blocks.push({ kind: 'roleBullet', text, endsRole: j === rest.length - 1, lastInSection }),
    );
  });
  if (data.skills?.length) {
    blocks.push({ kind: 'section', title: skillsTitle }, { kind: 'skills', skills: data.skills });
  }
  if (data.education?.length) {
    blocks.push({ kind: 'section', title: 'Education' });
    data.education.forEach((item, i) =>
      blocks.push({ kind: 'education', item, lastInSection: i === data.education!.length - 1 }),
    );
  }
  return blocks;
}

/** Greedy page fill. Section headings stay with the block after them and repeat on continued pages. */
function paginate(blocks: Block[], heights: number[]): Block[][] {
  const pages: Block[][] = [];
  let page: Block[] = [];
  let used = 0;
  let section: { block: Block; height: number } | null = null;

  const newPage = () => {
    pages.push(page);
    page = [];
    used = 0;
  };

  blocks.forEach((block, i) => {
    const h = heights[i] ?? 0;
    if (block.kind === 'section') {
      section = { block, height: h };
      const withNext = h + (heights[i + 1] ?? 0);
      if (page.length && used + withNext > CONTENT_H) newPage();
      page.push(block);
      used += h;
      return;
    }
    if (page.length && used + h > CONTENT_H) {
      newPage();
      if (section && block.kind !== 'header') {
        const s = section as { block: Extract<Block, { kind: 'section' }>; height: number };
        page.push({ ...s.block, continued: true });
        used += s.height;
      }
    }
    page.push(block);
    used += h;
  });
  if (page.length) pages.push(page);
  return pages;
}

/* ------------------------------------------------------------------ */
/* Document                                                            */
/* ------------------------------------------------------------------ */

/**
 * Printable, multi-page resume on US Letter pages.
 * Measures each block, then fills pages; prints one sheet per page (see `@page` in index.css).
 */
export function ResumeDocument({
  data,
  contacts = [],
  accent = '#56637a',
  boldNumbers = true,
  skillsTitle = 'Skills & Tools',
  className,
}: ResumeDocumentProps) {
  const blocks = buildBlocks(data, skillsTitle);
  const measureRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState<Block[][] | null>(null);

  const viewProps = { data, contacts, accent, boldNumbers };
  const key = JSON.stringify([data, contacts, accent, boldNumbers, skillsTitle]);

  useLayoutEffect(() => {
    let cancelled = false;
    setPages(null);
    const measure = () => {
      const el = measureRef.current;
      if (!el || cancelled) return;
      const heights = Array.from(el.children).map((c) => {
        const style = getComputedStyle(c);
        return (c as HTMLElement).offsetHeight + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
      });
      setPages(paginate(blocks, heights));
    };
    // Measure after web fonts load so line wraps match the final render.
    document.fonts.ready.then(measure);
    return () => {
      cancelled = true;
    };
  }, [key]);

  return (
    <div className={cn('resume-document flex flex-col items-center gap-8 font-sans print:block print:gap-0', className)}>
      {/* Hidden measuring layer, same width as the page content. */}
      {!pages && (
        <div
          ref={measureRef}
          aria-hidden
          className="pointer-events-none invisible absolute top-0 left-0"
          style={{ width: CONTENT_W }}
        >
          {blocks.map((b, i) => (
            <div key={i} className="flow-root">
              <BlockView block={b} {...viewProps} />
            </div>
          ))}
        </div>
      )}

      {pages?.map((pageBlocks, p) => (
        <section
          key={p}
          aria-label={`Resume page ${p + 1} of ${pages.length}`}
          className="resume-page relative bg-white text-neutral-900 shadow-[0_1px_3px_rgba(0,0,0,0.12),0_8px_24px_rgba(0,0,0,0.08)] print:shadow-none"
          style={{ width: PAGE_W, height: PAGE_H, padding: `${PAD_Y}px ${PAD_X}px` }}
        >
          {pageBlocks.map((b, i) => (
            <div key={i} className="flow-root">
              <BlockView block={b} {...viewProps} />
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

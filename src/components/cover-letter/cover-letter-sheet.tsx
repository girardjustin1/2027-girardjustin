import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

import { SHEET_H, SHEET_W, type SheetContact } from '@/components/resume-document/resume-sheets';
import { cn } from '@/lib/utils';

import { LETTER_STYLE, type LetterPart } from './letter-check';

const PAD_X = 56;
const PAD_Y = 52;
const GREY = 'text-neutral-500';
const STATIC_FONTS = { '--app-font-heading': "'DM Sans', sans-serif", '--app-font-sans': "'DM Sans', sans-serif" } as CSSProperties;

/** Where parts overlap, the one that shows: a number inside an impact reads as a number. */
const ON_TOP: LetterPart[] = ['number', 'company', 'title', 'prevCompany', 'passion', 'skill', 'quality', 'impact', 'action', 'context', 'experience'];

export type CoverLetterSheetProps = {
  name: string;
  /** The title applied for, in grey beside the name, as the template sets it. */
  headline: string;
  /** The ways to reach him on one line under the name, as on the resume. */
  contacts?: SheetContact[];
  /** The small picture beside the name (`ResumeAvatar`), as on the resume. */
  mark?: ReactNode;
  /** The letter from the salutation to the sign-off, paragraphs split by a blank line. */
  body: string;
  /** Month and year, at the foot of the page where the template puts it. */
  date?: string;
  /** Each quality's label ("Shipping with engineering."), set in bold where a paragraph opens with it. */
  labels?: string[];
  /** Where each part of the template sits, as offsets into `body`. */
  spans?: { part: LetterPart; from: number; to: number }[];
  /** The parts lit up. None: the letter as it prints. */
  marks?: LetterPart[];
  /** The heading over the letter. `false` leaves it out. */
  heading?: { title: string; from: string } | false;
  /** Links written in the plain letter as "text (url)": printed as the link text alone, clickable, so a long URL never breaks across a line. */
  links?: LetterLink[];
  /** Told whether the letter fits on its one page, each time it is laid out. */
  onFit?: (fits: boolean) => void;
  className?: string;
};

export type LetterLink = { text: string; url: string };

/** The plain text, with each "text (url)" it holds set as a link that shows only its text. */
function Linked({ text, links = [] }: { text: string; links?: LetterLink[] }) {
  const out: ReactNode[] = [];
  let rest = text;
  for (;;) {
    let first: { at: number; link: LetterLink; written: string } | undefined;
    for (const link of links) {
      // "text (url)", or a link whose text is itself an address ("seacup2026.com"), written bare.
      const forms = [`${link.text} (${link.url})`, ...(/^[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(link.text) ? [link.text] : [])];
      for (const written of forms) {
        const at = rest.indexOf(written);
        if (at >= 0 && (!first || at < first.at || (at === first.at && written.length > first.written.length))) first = { at, link, written };
      }
    }
    if (!first) break;
    out.push(rest.slice(0, first.at));
    out.push(
      <a key={out.length} href={first.link.url} className="text-inherit underline decoration-neutral-400 underline-offset-2">
        {first.link.text}
      </a>,
    );
    rest = rest.slice(first.at + first.written.length);
  }
  out.push(rest);
  return <>{out}</>;
}

function Runs({ text, offset, spans, marks, links }: { text: string; offset: number; spans: NonNullable<CoverLetterSheetProps['spans']>; marks: LetterPart[]; links?: LetterLink[] }) {
  if (!marks.length || !spans.length) return <Linked text={text} links={links} />;
  const lit = spans.filter((span) => marks.includes(span.part) && span.to > offset && span.from < offset + text.length);
  if (!lit.length) return <>{text}</>;
  const top = (i: number) => {
    const here = lit.filter((span) => span.from <= offset + i && offset + i < span.to).map((span) => span.part);
    return ON_TOP.find((part) => here.includes(part));
  };
  const out: ReactNode[] = [];
  let start = 0;
  let current = top(0);
  for (let i = 1; i <= text.length; i++) {
    const next = i < text.length ? top(i) : undefined;
    if (i === text.length || next !== current) {
      const chunk = text.slice(start, i);
      if (current) {
        const look = LETTER_STYLE[current];
        out.push(
          <mark key={start} data-letter-mark={current} className="bg-transparent text-inherit [box-decoration-break:clone] [-webkit-box-decoration-break:clone]" style={{ backgroundColor: look.tint, textDecoration: `underline ${look.line} rgb(0 0 0 / 0.45) 1px`, textUnderlineOffset: '2px' }}>
            {chunk}
          </mark>,
        );
      } else out.push(chunk);
      start = i;
      current = next;
    }
  }
  return <>{out}</>;
}

/**
 * A cover letter as one US Letter page, set like the resume it goes out with (`ResumeSheets`): the
 * same header (the avatar, the name with the title in grey, the ways to reach him on one line), the
 * same margins and type, and the same `.resume-page` class, so it prints as one sheet. Below the
 * header, the template's heading ("Cover letter, from …"), the letter, and the date at the foot,
 * where the template puts it. A quality's label is set in bold. Given `spans` and `marks`, the
 * parts of the template light up with the resume's style of tint and underline.
 */
export function CoverLetterSheet({ name, headline, contacts = [], mark, body, date, labels = [], spans = [], marks = [], links = [], heading = { title: 'Cover letter', from: `from ${name}` }, onFit, className }: CoverLetterSheetProps) {
  const inner = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(true);
  const labelKey = labels.join('\n');
  const headingKey = heading ? `${heading.title}\n${heading.from}` : '';
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const ok = el.scrollHeight <= el.clientHeight + 1;
    setFits(ok);
    onFit?.(ok);
  }, [body, labelKey, headingKey, onFit]);

  // Paragraphs, with where each starts in `body`, so the spans line up.
  const paragraphs: { text: string; at: number }[] = [];
  const re = /\S[\s\S]*?(?=\n\s*\n|\s*$)/g;
  for (const m of body.matchAll(re)) paragraphs.push({ text: m[0], at: m.index! });

  return (
    <div data-cover-letter-sheet="" className={cn('resume-document flex justify-center font-sans print:block', className)} style={STATIC_FONTS}>
      <section
        aria-label="Cover letter"
        data-fits={fits}
        className="resume-page relative shrink-0 bg-white text-left text-neutral-900 shadow-[0_1px_3px_rgba(0,0,0,0.12),0_10px_30px_rgba(0,0,0,0.08)] print:shadow-none"
        style={{ width: SHEET_W, height: SHEET_H, padding: `${PAD_Y}px ${PAD_X}px` }}
      >
        <div ref={inner} className="h-[calc(100%-28px)] overflow-hidden">
          <header className="flex items-center gap-[14px] border-b border-neutral-950 pb-[16px]">
            {mark ? (
              <span data-letter-avatar="" className="block size-[40px] shrink-0">
                {mark}
              </span>
            ) : null}
            <div className="min-w-0">
              <div className="font-heading text-[20px] leading-[1.1] font-medium tracking-[-0.025em]">
                <p className="m-0 text-neutral-950">{name}</p>
                <p className="m-0 text-neutral-400">{headline}</p>
              </div>
              {contacts.length > 0 && (
                <p data-letter-contacts="" className="m-0 pt-[6px] text-[10.5px] leading-[1.5] font-semibold text-neutral-950">
                  {contacts.map((contact, i) => (
                    <span key={contact.label}>
                      {i > 0 ? <span className={cn('font-medium whitespace-pre', GREY)}> · </span> : null}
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
            </div>
          </header>

          {heading ? (
            <h1 className="m-0 pt-[24px] pb-[16px] font-heading text-[17px] leading-[1.15] font-semibold tracking-[-0.015em] text-neutral-950">
              {heading.title}
              <span className="block text-neutral-400">{heading.from}</span>
            </h1>
          ) : (
            <div className="pt-[28px]" />
          )}

          <div data-letter-body="" className="grid gap-[10pt] text-[11pt] leading-[1.45] text-neutral-900">
            {paragraphs.map(({ text, at }) => {
              const label = labels.find((l) => l && text.startsWith(l));
              return (
                <p key={at} className="m-0 whitespace-pre-line">
                  {label ? (
                    <>
                      <strong className="font-semibold text-neutral-950">
                        <Runs text={label} offset={at} spans={spans} marks={marks} links={links} />
                      </strong>
                      <Runs text={text.slice(label.length)} offset={at + label.length} spans={spans} marks={marks} links={links} />
                    </>
                  ) : (
                    <Runs text={text} offset={at} spans={spans} marks={marks} links={links} />
                  )}
                </p>
              );
            })}
          </div>
        </div>
        {date ? (
          <p data-letter-date="" className={cn('absolute m-0 text-[9.5px] leading-none font-semibold', GREY)} style={{ left: PAD_X, bottom: 26 }}>
            {date}
          </p>
        ) : null}
        {!fits ? (
          <p data-letter-overflow="" className="absolute m-0 rounded-full bg-amber-200 px-2 py-1 text-[10px] leading-none font-semibold text-amber-950 print:hidden" style={{ right: PAD_X, bottom: 22 }}>
            Runs past one page
          </p>
        ) : null}
      </section>
    </div>
  );
}

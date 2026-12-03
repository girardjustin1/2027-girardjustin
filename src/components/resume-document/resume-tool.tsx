import { cn } from '@/lib/utils';

import { markBullet, stripMarks, type MarkKind } from './resume-marks';
import { ResumePreview, type ResumePreviewProps } from './resume-preview';

export type ResumeToolProps = Omit<ResumePreviewProps, 'title' | 'text' | 'highlight' | 'className'> & {
  /** The switches: the row's name and a label for each kind. */
  highlight: NonNullable<ResumePreviewProps['highlight']>;
  /** Bullets of the cut that are kept off the page, and why. */
  held?: { company: string; text: string }[];
  heldNote?: string;
  /** The files the resume's words come from, to say where a change is made. */
  sources?: { label: string; path: string }[];
  className?: string;
};

/** The kinds a bullet is checked for: a result and a number are what a result-first bullet is built on. */
const CHECKED: MarkKind[] = ['win', 'metric'];

/**
 * Justin's working view of the resume, for tuning it with the Resume and Copywriter agents: the
 * pages with the five highlight switches (`ResumePreview`), and under them what the highlights
 * leave bare: bullets with no result or no number, bullets held off the page, and where the words
 * are kept. Not part of the site a visitor sees.
 */
export function ResumeTool({ highlight, held = [], heldNote, sources = [], className, ...preview }: ResumeToolProps) {
  const bullets = preview.data.experience.flatMap((role) => role.bullets.map((bullet) => ({ company: role.company, bullet })));
  const gaps = bullets
    .map(({ company, bullet }) => {
      const kinds = new Set(markBullet(bullet, preview.terms).flatMap((run) => run.kinds));
      return { company, text: stripMarks(bullet), missing: CHECKED.filter((kind) => !kinds.has(kind)), soft: kinds.has('soft') };
    })
    .filter((row) => row.missing.length > 0);
  const withSoft = bullets.filter(({ bullet }) => markBullet(bullet, preview.terms).some((run) => run.kinds.includes('soft'))).length;
  const label = 'm-0 text-[13px] font-medium tracking-[0.06em] text-muted-foreground uppercase';

  return (
    <div data-resume-tool="" className={cn('font-sans text-foreground', className)}>
      <ResumePreview
        {...preview}
        title="Resume tool"
        text={`${bullets.length} bullets on the page, ${held.length} held back. ${withSoft} show a soft skill. Switch on a highlight to see what each bullet is made of.`}
        highlight={highlight}
      />

      <section aria-labelledby="resume-tool-gaps" className="mt-12">
        <h2 id="resume-tool-gaps" className={label}>
          Bullets with no {highlight.kinds.win.toLowerCase()} or no {highlight.kinds.metric.toLowerCase()} marked ({gaps.length})
        </h2>
        <ul className="m-0 mt-3 grid list-none gap-2 p-0">
          {gaps.map((row) => (
            <li key={row.company + row.text} data-gap="" className="grid gap-x-6 gap-y-1 rounded-2xl border border-foreground/15 px-4 py-3 text-[14px] leading-snug md:grid-cols-[180px_1fr_auto]">
              <span className="font-medium">{row.company}</span>
              <span className="text-foreground/80">{row.text}</span>
              <span className="flex flex-wrap items-start gap-1.5">
                {row.missing.map((kind) => (
                  <span key={kind} className="rounded-full border border-foreground/20 px-2.5 py-1 text-[12px] leading-none whitespace-nowrap">
                    No {highlight.kinds[kind].toLowerCase()}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {held.length > 0 && (
        <section aria-labelledby="resume-tool-held" className="mt-12">
          <h2 id="resume-tool-held" className={label}>
            Held back from the page ({held.length})
          </h2>
          {heldNote ? <p className="m-0 mt-2 max-w-[80ch] text-[14px] leading-snug text-muted-foreground">{heldNote}</p> : null}
          <ul className="m-0 mt-3 grid list-none gap-2 p-0">
            {held.map((row) => (
              <li key={row.company + row.text} data-held="" className="grid gap-x-6 gap-y-1 rounded-2xl border border-dashed border-foreground/25 px-4 py-3 text-[14px] leading-snug md:grid-cols-[180px_1fr]">
                <span className="font-medium">{row.company}</span>
                <span className="text-foreground/80">{row.text}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {sources.length > 0 && (
        <section aria-labelledby="resume-tool-sources" className="mt-12">
          <h2 id="resume-tool-sources" className={label}>
            Where the words are kept
          </h2>
          <dl className="m-0 mt-3 grid gap-x-6 gap-y-2 text-[14px] leading-snug md:grid-cols-[180px_1fr]">
            {sources.map((source) => (
              <div key={source.path} className="contents">
                <dt className="font-medium">{source.label}</dt>
                <dd className="m-0 font-mono text-[13px] break-all text-foreground/80">{source.path}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  );
}

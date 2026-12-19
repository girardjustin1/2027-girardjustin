import { useMemo, useState, type ReactNode } from 'react';
import { CircleCheck, CircleX, TriangleAlert } from 'lucide-react';

import type { SheetContact } from '@/components/resume-document/resume-sheets';
import { cn } from '@/lib/utils';

import { CoverLetterSheet } from './cover-letter-sheet';
import { checkLetter, ideaStates, LETTER_PARTS, LETTER_STYLE, letterDate, PART_LABELS, QUALITY_STEPS, type Check, type Claim, type LetterPart, type LetterPlan, type ResumeLike } from './letter-check';

export type LetterToolProps = {
  /** The whole letter as plain text: the header lines, the date, then the salutation to the sign-off. */
  letter: string;
  /** The letter's plan (cover-letter-plan.json): which words fill which slot of the template, and why. */
  plan?: LetterPlan | null;
  /** Why the plan could not be read, if it could not. */
  planError?: string;
  /** The resume the letter goes out with, to check its figures and names against. */
  resume?: ResumeLike | null;
  /** The posting's text, for the names a letter may take from it and the template ideas it asks for. */
  posting?: string | null;
  /** Whose letter, and the header as the resume sets it. `headline` is used when the plan names no title. */
  sheet: { name: string; headline?: string; contacts?: SheetContact[]; mark?: ReactNode };
  className?: string;
};

const LABEL = 'm-0 text-[13px] font-medium tracking-[0.06em] text-muted-foreground uppercase';
const CARD = 'rounded-2xl border border-foreground/15 px-5 py-4';

function Swatch({ part }: { part: LetterPart }) {
  const look = LETTER_STYLE[part];
  return (
    <span aria-hidden="true" className="grid h-4 w-5 shrink-0 place-items-center rounded-[3px] text-[11px] leading-none font-semibold text-neutral-900" style={{ backgroundColor: look.tint, textDecoration: `underline ${look.line} rgb(0 0 0 / 0.6) 1px`, textUnderlineOffset: '2px' }}>
      Aa
    </span>
  );
}

const STATE_ICON = {
  pass: <CircleCheck aria-label="Passes" className="size-4 shrink-0 text-emerald-700" />,
  warn: <TriangleAlert aria-label="Check this" className="size-4 shrink-0 text-amber-600" />,
  fail: <CircleX aria-label="Fails" className="size-4 shrink-0 text-red-700" />,
};

/** One slot of the template: its name in the template's angle brackets, and what fills it here. */
function Slot({ part, name, value }: { part: LetterPart; name: string; value?: string }) {
  return (
    <li data-slot={part} data-filled={!!value} className="grid gap-x-4 gap-y-1 py-1.5 text-[14px] leading-snug md:grid-cols-[200px_1fr]">
      <span className="inline-flex items-center gap-2 font-mono text-[12.5px] text-foreground/80">
        <Swatch part={part} />
        {`<${name}>`}
      </span>
      {value ? <span>{value}</span> : <span className="justify-self-start rounded-full bg-amber-100 px-2.5 py-1 text-[12px] leading-none text-amber-900">Empty</span>}
    </li>
  );
}

const list = (value: string | string[] | undefined) => (value == null ? [] : Array.isArray(value) ? value : [value]);

/**
 * Justin's working view of one cover letter, set beside the resume tool: the letter on its page,
 * laid out as the resume is (`CoverLetterSheet`), with switches that light up each part of the
 * template he bought (company, title, passions, previous companies, skills, and each quality's
 * skill, experience, context, action and impact). Under it, the template's structure slot by slot
 * with what fills each one, the checks (length, contact details, the parts, every figure and name
 * against the resume, banned words, one speed claim), and what the template recommends beside what
 * this letter chose and why. It reads nothing itself: the archive passes the files in.
 */
export function LetterTool({ letter, plan, planError, resume, posting, sheet, className }: LetterToolProps) {
  const [marks, setMarks] = useState<LetterPart[]>([]);
  const result = useMemo(() => checkLetter(letter, plan, resume, posting), [letter, plan, resume, posting]);
  const ideas = useMemo(() => ideaStates(plan, posting), [plan, posting]);
  const date = letterDate(letter);
  const counts = Object.fromEntries(LETTER_PARTS.map((part) => [part, result.spans.filter((span) => span.part === part).length])) as Record<LetterPart, number>;
  const parts = plan?.parts;
  const labels = (parts?.qualities ?? []).map((quality) => quality.skill);
  const toggle = (part: LetterPart) => setMarks((on) => (on.includes(part) ? on.filter((p) => p !== part) : [...on, part]));
  const failing = result.checks.filter((check) => check.state !== 'pass').length;

  return (
    <div data-letter-tool="" className={cn('grid gap-12 font-sans text-foreground', className)}>
      <section aria-label="The letter">
        <div role="group" aria-label="Highlight" className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[13px] font-medium tracking-[0.06em] text-muted-foreground uppercase">Highlight</span>
          {LETTER_PARTS.map((part) => {
            const on = marks.includes(part);
            return (
              <button
                key={part}
                type="button"
                aria-pressed={on}
                data-letter-switch={part}
                onClick={() => toggle(part)}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-[14px] leading-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                  on ? 'border-foreground bg-foreground text-background' : 'border-foreground/20 bg-transparent text-foreground hover:border-foreground/50',
                )}
              >
                <Swatch part={part} />
                {PART_LABELS[part]}
                <span data-letter-count="" className={cn('tabular-nums', on ? 'text-background/60' : 'text-muted-foreground')}>
                  {counts[part]}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-6 overflow-x-auto pb-2">
          <CoverLetterSheet
            name={sheet.name}
            headline={plan?.headerTitle ?? plan?.title ?? sheet.headline ?? ''}
            heading={plan?.hideHeading ? false : undefined}
            contacts={sheet.contacts}
            mark={sheet.mark}
            body={result.body}
            date={date}
            labels={labels}
            spans={result.spans}
            marks={marks}
          />
        </div>
      </section>

      {plan?.decisions?.length ? (
        <section aria-labelledby="letter-decisions">
          <h2 id="letter-decisions" className={LABEL}>
            Why it's written this way
          </h2>
          <p className="m-0 mt-2 max-w-[80ch] text-[14px] leading-snug text-muted-foreground">Each section in letter order: what was decided, why, what it answers in the posting, where the facts come from, and what was weighed and left out.</p>
          <ol className="m-0 mt-3 grid list-none gap-3 p-0">
            {plan.decisions.map((d, i) => (
              <li key={d.section + i} data-decision={i + 1} className={cn(CARD, 'grid gap-x-6 gap-y-2 text-[14px] leading-snug md:grid-cols-[220px_1fr]')}>
                <div className="grid content-start gap-1">
                  <span className="text-[12px] text-muted-foreground tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-medium">{d.section}</span>
                  {d.by ? <span className={cn('justify-self-start rounded-full px-2 py-0.5 text-[11px] leading-none', d.by === 'Justin' ? 'bg-violet-100 text-violet-900' : 'bg-foreground/5 text-foreground/70')}>{d.by === 'Justin' ? "Justin's call" : `Drafted by ${d.by}`}</span> : null}
                </div>
                <div className="grid gap-2">
                  {d.anchor ? <p className="m-0 border-l-2 border-foreground/20 pl-3 text-foreground/70 italic">“{d.anchor}”</p> : null}
                  <p className="m-0">
                    <span className="font-medium">Decision. </span>
                    {d.decision}
                  </p>
                  <p className="m-0">
                    <span className="font-medium">Why. </span>
                    {d.why}
                  </p>
                  {d.answers?.length ? (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[12px] text-muted-foreground">Answers the posting:</span>
                      {d.answers.map((line) => (
                        <span key={line} className="rounded-full bg-sky-50 px-2.5 py-1 text-[12px] leading-none text-sky-950">
                          {line}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  {d.considered ? (
                    <p className="m-0 text-foreground/75">
                      <span className="font-medium text-foreground">Considered. </span>
                      {d.considered}
                    </p>
                  ) : null}
                  {d.source ? <p className="m-0 text-[12.5px] text-muted-foreground">Source: {d.source}</p> : null}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <section aria-labelledby="letter-checks">
        <h2 id="letter-checks" className={LABEL}>
          Checks {failing ? `(${failing} to look at)` : '(all pass)'}
        </h2>
        {planError ? <p className="m-0 mt-2 text-[14px] text-red-700">cover-letter-plan.json: {planError}</p> : null}
        <ul className="m-0 mt-3 grid list-none gap-2 p-0">
          {result.checks.map((check: Check) => (
            <li key={check.id} data-check={check.id} data-state={check.state} className="grid grid-cols-[auto_1fr] items-start gap-x-3 gap-y-0.5 rounded-2xl border border-foreground/15 px-4 py-3 text-[14px] leading-snug">
              {STATE_ICON[check.state]}
              <span className="font-medium">{check.label}</span>
              {check.detail ? <span className="col-start-2 text-foreground/75">{check.detail}</span> : null}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="letter-claims">
        <h2 id="letter-claims" className={LABEL}>
          Figures and names against the resume ({result.claims.length})
        </h2>
        <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
          {result.claims.map((claim: Claim) => (
            <li
              key={claim.kind + claim.text}
              data-claim={claim.found ?? 'missing'}
              title={claim.found === 'allowed' ? `Checked: ${claim.source ?? 'listed in the plan'}` : claim.found ? `Found in the ${claim.found}` : resume ? 'Not on the resume, the posting or the checked list' : 'No resume to check against'}
              className={cn(
                'rounded-full border px-3 py-1.5 text-[13px] leading-none',
                claim.found === 'resume' && 'border-emerald-300 bg-emerald-50 text-emerald-950',
                (claim.found === 'posting' || claim.found === 'allowed') && 'border-sky-300 bg-sky-50 text-sky-950',
                !claim.found && 'border-red-300 bg-red-50 text-red-950',
              )}
            >
              {claim.text}
              <span className="ml-1.5 text-[11px] opacity-70">{claim.found === 'allowed' ? 'checked' : (claim.found ?? 'not found')}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="letter-structure">
        <h2 id="letter-structure" className={LABEL}>
          The template, slot by slot
        </h2>
        <p className="m-0 mt-2 max-w-[80ch] text-[14px] leading-snug text-muted-foreground">{plan?.template ?? 'The template Justin bought: a header, the company, the title and two passions, two previous companies and two skills, two or three qualities, the close, the sign-off and the date.'}</p>
        <div className={cn(CARD, 'mt-3 max-w-[900px]')}>
          <ul className="m-0 grid list-none p-0">
            <Slot part="company" name="COMPANY NAME" value={plan?.company} />
            <Slot part="title" name="JOB TITLE" value={plan?.title} />
            {[0, 1].map((i) => (
              <Slot key={`p${i}`} part="passion" name={`PASSION ${i + 1}`} value={parts?.passions?.[i]} />
            ))}
            {[0, 1].map((i) => (
              <Slot key={`c${i}`} part="prevCompany" name={`PREV COMPANY ${i + 1}`} value={parts?.prevCompanies?.[i]} />
            ))}
            {[0, 1].map((i) => (
              <Slot key={`s${i}`} part="skill" name={`SKILL ${i + 1}`} value={parts?.skills?.[i]} />
            ))}
          </ul>
          {(parts?.qualities?.length ? parts.qualities : [undefined, undefined]).map((quality, i) => (
            <div key={i} data-quality={i + 1} className="mt-4 border-t border-foreground/10 pt-3">
              <p className="m-0 text-[13px] font-medium">Quality {i + 1}</p>
              <ul className="m-0 mt-1 grid list-none p-0">
                {QUALITY_STEPS.map((step) => (
                  <Slot key={step.part} part={step.part} name={step.label.toUpperCase()} value={quality ? (step.part === 'quality' ? quality.skill : list(quality[step.part]).join(' … ')) || undefined : undefined} />
                ))}
              </ul>
            </div>
          ))}
          <p className="m-0 mt-4 border-t border-foreground/10 pt-3 text-[13px] text-muted-foreground">
            Then the close, the sign-off with the full name, and the date{date ? `: ${date}` : ''}.
          </p>
        </div>
      </section>

      <section aria-labelledby="letter-recommends">
        <h2 id="letter-recommends" className={LABEL}>
          What the template recommends
        </h2>
        <div className="mt-3 grid gap-4 lg:grid-cols-3">
          {ideas.map((group) => (
            <div key={group.slot} className={CARD}>
              <p className="m-0 text-[15px] font-medium">{group.slot} ideas</p>
              <p className="m-0 mt-1 text-[13px] leading-snug text-muted-foreground">{group.tip}</p>
              <ul className="m-0 mt-3 grid list-none gap-1.5 p-0">
                {group.ideas.map((idea) => (
                  <li key={idea.text} data-idea={idea.inLetter ? 'used' : idea.asked ? 'asked' : 'idle'} className="flex flex-wrap items-center gap-2 text-[14px] leading-snug">
                    <span className={cn(idea.rule && 'text-muted-foreground line-through')}>{idea.text}</span>
                    {idea.inLetter ? <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] leading-none text-emerald-900">In this letter</span> : null}
                    {idea.asked && !idea.inLetter && !idea.rule ? <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[11px] leading-none text-sky-900">Posting asks</span> : null}
                    {idea.rule ? <span className="text-[12px] text-muted-foreground">{idea.rule}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className={CARD}>
            <p className="m-0 text-[15px] font-medium">Quality ideas</p>
            <p className="m-0 mt-1 text-[13px] leading-snug text-muted-foreground">Qualities are skills with proof a recruiter can find in a case study. Each one runs in five steps.</p>
            <ol className="m-0 mt-3 grid gap-1.5 pl-5 text-[14px] leading-snug">
              {QUALITY_STEPS.map((step) => (
                <li key={step.part}>
                  <span className="font-medium">{step.label}.</span> <span className="text-foreground/75">{step.hint}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {plan?.strategy?.length || plan?.recommendations?.length || plan?.gaps?.length ? (
          <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1fr]">
            {plan.strategy?.length || plan.recommendations?.length ? (
              <div className={CARD}>
                <p className="m-0 text-[15px] font-medium">This letter's strategy</p>
                {plan.strategy?.length ? (
                  <ul className="m-0 mt-2 grid gap-1 pl-5 text-[14px] leading-snug">
                    {plan.strategy.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ) : null}
                {plan.recommendations?.length ? (
                  <dl className="m-0 mt-3 grid gap-x-4 gap-y-2 text-[14px] leading-snug md:grid-cols-[160px_1fr]">
                    {plan.recommendations.map((row) => (
                      <div key={row.area + row.pick} className="contents">
                        <dt className="font-medium">{row.area}</dt>
                        <dd className="m-0">
                          {row.pick}
                          {row.why ? <span className="block text-foreground/70">{row.why}</span> : null}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
            ) : null}
            {plan.gaps?.length ? (
              <div className={cn(CARD, 'border-amber-300')}>
                <p className="m-0 text-[15px] font-medium">What the posting asks that the letter can't claim yet</p>
                <ul className="m-0 mt-2 grid gap-1 pl-5 text-[14px] leading-snug">
                  {plan.gaps.map((gap) => (
                    <li key={gap}>{gap}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}
      </section>
    </div>
  );
}

import { cn } from '@/lib/utils';

import { COVERAGE_BAND, type KeywordCoverage } from './keyword-coverage';

const label = 'm-0 text-[12px] font-medium tracking-[0.08em] text-muted-foreground uppercase';

const BAND = {
  low: { text: 'Low', note: `under ${COVERAGE_BAND.low}%`, className: 'bg-amber-100 text-amber-950' },
  'in band': { text: 'In band', note: `${COVERAGE_BAND.low}–${COVERAGE_BAND.high}%`, className: 'bg-emerald-100 text-emerald-900' },
  high: { text: 'High, check for stuffing', note: `over ${COVERAGE_BAND.high}%`, className: 'bg-rose-100 text-rose-900' },
} as const;

/**
 * Keyword coverage for one tailored resume (Justin, Dec 18 2026): the share of the posting's own terms the resume
 * carries, against his 45–59% band (the highest-coverage resumes got fewer interviews than moderate ones), with the
 * terms found and missing. Missing terms are not a to-do list: some stay out on purpose.
 */
export function KeywordCoveragePanel({ coverage, className }: { coverage: KeywordCoverage; className?: string }) {
  const band = BAND[coverage.band];
  const total = coverage.found.length + coverage.missing.length;
  return (
    <section aria-labelledby="keyword-coverage" className={cn('grid gap-4 rounded-2xl border border-foreground/15 px-5 py-4', className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="keyword-coverage" className={label}>
          Keyword coverage
        </h2>
        <span className="text-[13px] text-muted-foreground">
          Target {COVERAGE_BAND.low}–{COVERAGE_BAND.high}%
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-heading text-[32px] leading-none font-medium tabular-nums">{coverage.percent}%</span>
        <span className={cn('rounded-full px-2.5 py-1 text-[13px] leading-none font-medium', band.className)}>
          {band.text}
          <span className="sr-only"> ({band.note})</span>
        </span>
        <span className="text-[14px] text-muted-foreground">
          found {coverage.found.length} of {total} posting terms
        </span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <h3 className="m-0 text-[13px] font-medium text-emerald-800">Found ({coverage.found.length})</h3>
          <ul className="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0">
            {coverage.found.map((term) => (
              <li key={term} className="rounded-full bg-emerald-50 px-2.5 py-1 text-[13px] leading-none text-emerald-950">
                {term}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="m-0 text-[13px] font-medium text-muted-foreground">Missing ({coverage.missing.length})</h3>
          <ul className="m-0 mt-2 flex list-none flex-wrap gap-1.5 p-0">
            {coverage.missing.map((term) => (
              <li key={term} className="rounded-full bg-foreground/5 px-2.5 py-1 text-[13px] leading-none">
                {term}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="m-0 text-[13px] text-muted-foreground">
        Missing terms aren't a to-do list. Some stay out on purpose because your record doesn't back them or you said no. Coverage only goes up with true terms that are on record.
      </p>
    </section>
  );
}

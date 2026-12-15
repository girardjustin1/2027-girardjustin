import { cn } from '@/lib/utils';

import { SCORE_KEYS, type AiResult, type ScoreKey, type Take } from './rehearsal';

const NAMES: Record<ScoreKey, string> = { clarity: 'Clarity', specificity: 'Specificity', structure: 'Structure', seniority: 'Seniority', length: 'Length' };
const tone = (n: number) => (n >= 8 ? 'bg-emerald-100 text-emerald-900' : n >= 6 ? 'bg-amber-100 text-amber-950' : 'bg-rose-100 text-rose-900');
const head = 'm-0 text-[12px] font-medium tracking-[0.08em] text-muted-foreground uppercase';

/**
 * The AI scorer's verdict on one take: the overall score and the five, what to keep, cut and add, the fact risks in
 * red, a tightened rewrite in his own words, the one thing to fix next and the trend. `children` sits under the
 * rewrite (Justin's tool puts "Use as my answer" there).
 */
export function AiResultView({ ai, children }: { ai: AiResult; children?: React.ReactNode }) {
  const list = (title: string, items: string[] | undefined, className?: string) =>
    items?.length ? (
      <div>
        <p className={head}>{title}</p>
        <ul className={cn('m-0 mt-1 grid gap-1 pl-5 text-[14px] leading-snug', className)}>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
      </div>
    ) : null;
  return (
    <div data-ai-score="" className="grid gap-4 rounded-xl border border-foreground/15 px-4 py-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className={cn('grid size-14 place-items-center rounded-2xl font-heading text-[28px] leading-none font-medium tabular-nums', tone(ai.overall))} aria-label={`Overall ${ai.overall} out of 10`}>
          {ai.overall}
        </span>
        <span className="flex flex-wrap gap-1.5">
          {SCORE_KEYS.map((key) => (
            <span key={key} className={cn('rounded-full px-2.5 py-1 text-[12px] leading-none tabular-nums', tone(ai.scores[key]))}>
              {NAMES[key]} {ai.scores[key]}
            </span>
          ))}
        </span>
      </div>
      {ai.factRisks?.length ? (
        <div data-fact-risks="" className="rounded-xl bg-rose-50 px-4 py-3 text-rose-900">
          <p className="m-0 text-[12px] font-medium tracking-[0.08em] uppercase">Fact risks</p>
          <ul className="m-0 mt-1 grid gap-1 pl-5 text-[14px] leading-snug">{ai.factRisks.map((item, i) => <li key={i}>{item}</li>)}</ul>
        </div>
      ) : null}
      <div className="grid gap-3 md:grid-cols-3">
        {list('Keep', ai.strengths)}
        {list('Cut', ai.cut)}
        {list('Missing', ai.missing)}
      </div>
      {ai.rewrite ? (
        <div>
          <p className={head}>Rewrite, in your words</p>
          <p className="m-0 mt-1 rounded-xl bg-foreground/[0.04] px-4 py-3 text-[15px] leading-relaxed whitespace-pre-wrap">{ai.rewrite}</p>
          {children ? <div className="mt-2">{children}</div> : null}
        </div>
      ) : null}
      {ai.nextFocus ? (
        <p className="m-0 text-[14px]">
          <span className="font-medium">Next take:</span> {ai.nextFocus}
        </p>
      ) : null}
      {ai.trend ? <p className="m-0 text-[13px] text-muted-foreground">Trend: {ai.trend}</p> : null}
    </div>
  );
}

/** How a card has gone, from the AI scores of every take of it: count, last, best, a sparkline and each dimension. */
export function CardTrack({ takes }: { takes: Take[] }) {
  const scored = takes.filter((take) => take.ai);
  if (!scored.length) return <p className="m-0 text-[13px] text-muted-foreground">{takes.length ? `${takes.length} ${takes.length === 1 ? 'take' : 'takes'}, none scored yet.` : 'Not practised yet. Each take is scored as soon as it is written out.'}</p>;
  const overall = scored.map((take) => take.ai!.overall);
  const last = overall.at(-1)!;
  const best = Math.max(...overall);
  const W = 240;
  const H = 48;
  const x = (i: number) => (scored.length === 1 ? W / 2 : 6 + (i * (W - 12)) / (scored.length - 1));
  const y = (n: number) => H - 6 - ((n - 1) / 9) * (H - 12);
  return (
    <div data-card-track="" className="grid gap-3 text-[14px]">
      <p className="m-0 flex flex-wrap gap-x-4 gap-y-1">
        <span>
          Practised <span className="font-medium tabular-nums">{takes.length}</span>
        </span>
        <span>
          Last <span className="font-medium tabular-nums">{last}</span>
        </span>
        <span>
          Best <span className="font-medium tabular-nums">{best}</span>
        </span>
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={`Overall score by take: ${overall.join(', ')}`} className="overflow-visible">
        <line x1={0} x2={W} y1={y(8)} y2={y(8)} className="stroke-emerald-300" strokeDasharray="3 3" />
        {scored.length > 1 ? <polyline fill="none" className="stroke-foreground" strokeWidth={1.5} points={scored.map((take, i) => `${x(i)},${y(take.ai!.overall)}`).join(' ')} /> : null}
        {scored.map((take, i) => (
          <circle key={i} cx={x(i)} cy={y(take.ai!.overall)} r={3.5} className="fill-foreground">
            <title>{`${take.date.replace('T', ' ')} · ${take.interview === 'General' ? 'General' : take.interview.split(' - ')[0]} · ${take.ai!.overall}`}</title>
          </circle>
        ))}
      </svg>
      <table className="w-full border-collapse text-[12px] tabular-nums">
        <thead>
          <tr className="text-muted-foreground">
            <th className="py-1 pr-2 text-left font-normal">Take</th>
            {SCORE_KEYS.map((key) => (
              <th key={key} className="py-1 pr-1 text-right font-normal">{NAMES[key].slice(0, 4)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {scored.slice(-5).map((take, i) => (
            <tr key={i} className="border-t border-foreground/10">
              <td className="py-1 pr-2 whitespace-nowrap">{take.date.slice(5).replace('T', ' ')}</td>
              {SCORE_KEYS.map((key) => (
                <td key={key} className="py-1 pr-1 text-right">{take.ai!.scores[key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

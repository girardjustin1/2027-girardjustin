import { useId, useState } from 'react';
import { Minus, Plus } from 'lucide-react';

import { cn } from '@/lib/utils';

import { bandAt, figureIn, fileUrl, fillTemplate, formatMoney, snapSalary, type SalaryData } from './archive-data';

/**
 * A pay question's answer (Justin, Dec 15 2026: "a slider or stepper ... and the confidence you have to get me to a
 * certain salary range"): a slider with − and + by the question's step, the figure with the agent's confidence there
 * (the chance an offer's base reaches it) and that band's note, markers for the posted floor, his board minimum and
 * the recommendation, and the answer's wording, filled in from the figure and editable. Private: local tool only.
 */

/** Each zone's colour, for the track and the readout. */
const ZONE: Record<string, { track: string; chip: string }> = {
  'below floor': { track: '#e5e5e5', chip: 'bg-neutral-200 text-neutral-800' },
  floor: { track: '#d4e9dc', chip: 'bg-emerald-50 text-emerald-900' },
  safe: { track: '#a7dcbc', chip: 'bg-emerald-100 text-emerald-900' },
  strong: { track: '#8fd3c7', chip: 'bg-teal-100 text-teal-900' },
  recommended: { track: '#9cc3f5', chip: 'bg-blue-100 text-blue-900' },
  stretch: { track: '#f6d58a', chip: 'bg-amber-100 text-amber-950' },
  risky: { track: '#f4a7a7', chip: 'bg-rose-100 text-rose-900' },
};
const zoneOf = (zone: string) => ZONE[zone.toLowerCase()] ?? { track: '#e5e5e5', chip: 'bg-neutral-200 text-neutral-800' };

export function SalaryInput({ salary, folder, text, setText, label }: { salary: SalaryData; folder: string; text: string; setText: (text: string) => void; label: string }) {
  const id = useId();
  const [value, setValue] = useState(() => figureIn(text, salary) ?? salary.recommended);
  const money = (n: number) => formatMoney(n, salary.currency);
  const { band, confidence } = bandAt(salary, value);
  const pct = (n: number) => ((n - salary.min) / (salary.max - salary.min)) * 100;

  // Moving the figure rewrites the wording: from the template while he hasn't touched it, or by swapping the figure in his own.
  const move = (next: number) => {
    const to = snapSalary(next, salary);
    if (to === value) return;
    if (text === fillTemplate(salary, value) || !text.trim()) setText(fillTemplate(salary, to));
    else setText(text.replaceAll(money(value), money(to)));
    setValue(to);
  };

  // The track, tinted by zone from each band to the next.
  const stops = salary.bands.flatMap((b, i) => {
    const from = Math.max(0, pct(i === 0 ? salary.min : b.at));
    const to = Math.min(100, pct(salary.bands[i + 1]?.at ?? salary.max));
    return [`${zoneOf(b.zone).track} ${from}%`, `${zoneOf(b.zone).track} ${i === salary.bands.length - 1 ? 100 : to}%`];
  });
  const markers = [
    salary.postedFloor != null ? { at: salary.postedFloor, name: 'Posted floor' } : null,
    salary.boardMinimum != null ? { at: salary.boardMinimum, name: 'Your board minimum' } : null,
    { at: salary.recommended, name: 'Recommended' },
  ]
    .filter((m): m is { at: number; name: string } => m != null && m.at >= salary.min && m.at <= salary.max)
    .sort((a, b) => a.at - b.at);
  // Labels that would run into each other go on the next line down.
  const rowEnds: number[] = [];
  const placed = markers.map((m) => {
    const at = pct(m.at);
    let row = rowEnds.findIndex((end) => at - end > 22);
    if (row === -1) row = rowEnds.length;
    rowEnds[row] = at;
    return { ...m, row };
  });
  const rows = Math.max(1, rowEnds.length);
  const stepper = 'grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-foreground/20 bg-transparent text-foreground hover:border-foreground/50 disabled:cursor-default disabled:opacity-30';

  return (
    <div data-salary="" className="grid gap-5">
      {/* The readout. */}
      <div className="flex flex-wrap items-end gap-x-8 gap-y-3">
        <div>
          <p className="m-0 text-[13px] text-muted-foreground">Base salary</p>
          <p data-salary-figure="" className="m-0 font-heading text-[clamp(36px,4vw,52px)] leading-none font-medium tracking-[-0.02em] tabular-nums">{money(value)}</p>
        </div>
        <div className="min-w-[240px] flex-1">
          <p className="m-0 flex flex-wrap items-center gap-2 text-[15px]">
            <span data-salary-confidence="" className="font-medium tabular-nums">Confidence: {confidence}%</span>
            <span className={cn('rounded-full px-2.5 py-1 text-[12px] leading-none font-medium', zoneOf(band.zone).chip)}>{band.zone}</span>
          </p>
          <div aria-hidden="true" className="mt-2 h-2 w-full max-w-[360px] overflow-hidden rounded-full bg-foreground/10">
            <div className="h-full rounded-full bg-foreground transition-[width] duration-200" style={{ width: `${confidence}%` }} />
          </div>
          {band.note ? <p className="m-0 mt-2 text-[14px] leading-snug text-foreground/80">{band.note}</p> : null}
        </div>
      </div>

      {/* The slider, with − and + either side. */}
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`Lower by ${money(salary.step)}`} onClick={() => move(value - salary.step)} disabled={value <= salary.min} className={stepper}>
          <Minus aria-hidden="true" className="size-4" />
        </button>
        <div className="relative min-w-0 flex-1 pt-1" style={{ paddingBottom: 18 + rows * 16 }}>
          {/* Inset by the thumb's radius, so a marker sits where the thumb's centre does at that figure. */}
          <div aria-hidden="true" className="absolute inset-x-3 top-0 bottom-0">
            <div className="absolute inset-x-0 top-[13px] h-2.5 rounded-full" style={{ background: `linear-gradient(to right, ${stops.join(', ')})` }} />
            {placed.map((m) => (
              <div key={m.name} className="absolute top-[6px] flex -translate-x-1/2 flex-col items-center" style={{ left: `${pct(m.at)}%` }}>
                <span className={cn('w-0.5 rounded-full', m.name === 'Recommended' ? 'bg-blue-700' : 'bg-foreground/60')} style={{ height: 24 + m.row * 16 }} />
                <span className="mt-0.5 text-[11px] leading-tight whitespace-nowrap text-muted-foreground">
                  {m.name} <span className="tabular-nums">{money(m.at)}</span>
                </span>
              </div>
            ))}
          </div>
          <label htmlFor={id} className="sr-only">
            {label}
          </label>
          <input
            id={id}
            type="range"
            min={salary.min}
            max={salary.max}
            step={salary.step}
            value={value}
            onChange={(e) => move(Number(e.target.value))}
            aria-valuetext={`${money(value)}, confidence ${confidence}%, ${band.zone}`}
            className="relative z-10 h-7 w-full cursor-pointer appearance-none bg-transparent [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-background [&::-moz-range-thumb]:bg-foreground [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-background [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:shadow-[0_1px_4px_rgba(0,0,0,0.35)] focus-visible:outline-none [&:focus-visible::-webkit-slider-thumb]:ring-2 [&:focus-visible::-webkit-slider-thumb]:ring-ring [&:focus-visible::-webkit-slider-thumb]:ring-offset-2"
          />
          <div aria-hidden="true" className="absolute inset-x-0 -bottom-1 flex justify-between px-1 text-[11px] text-muted-foreground tabular-nums">
            <span>{money(salary.min)}</span>
            <span>{money(salary.max)}</span>
          </div>
        </div>
        <button type="button" aria-label={`Raise by ${money(salary.step)}`} onClick={() => move(value + salary.step)} disabled={value >= salary.max} className={stepper}>
          <Plus aria-hidden="true" className="size-4" />
        </button>
      </div>

      {/* The answer as it will be saved, editable. */}
      <label className="grid gap-1.5">
        <span className="text-[13px] text-muted-foreground">The answer, as it will be saved</span>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} className="block w-full resize-y rounded-xl border border-foreground/20 bg-transparent px-3 py-2.5 text-[15px] leading-relaxed outline-none focus:border-foreground/60" />
      </label>

      {salary.sources?.length || salary.brief ? (
        <details className="rounded-xl border border-foreground/15 px-4 py-3 text-[14px]">
          <summary className="cursor-pointer font-medium">Sources{salary.sources?.length ? ` (${salary.sources.length})` : ''} and the full brief</summary>
          {salary.sources?.length ? (
            <ul className="m-0 mt-3 grid gap-1 pl-5 leading-snug">
              {salary.sources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          ) : null}
          {salary.brief ? (
            <a href={fileUrl(folder, salary.brief)} target="_blank" rel="noreferrer" className="mt-3 inline-block underline underline-offset-2">
              Open {salary.brief}
            </a>
          ) : null}
        </details>
      ) : null}
    </div>
  );
}

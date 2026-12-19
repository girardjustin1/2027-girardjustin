import { cn } from '@/lib/utils';

/** One review line, word for word as the customer wrote it. */
export type SentimentQuote = {
  text: string;
  sentiment: 'positive' | 'negative';
  /** Where it was posted: "App Store", "Trustpilot", "Reddit"… */
  source: string;
  /** Stars, when the source has them. */
  rating?: number;
  /** As the source dates it: "2026-11", "Aug 2026"… */
  date?: string;
  url?: string;
};

/** A share out of 100, and what it was counted from. */
export type SentimentSplit = {
  positive: number;
  negative: number;
  basis?: string;
  /** `false` when too few accounts stand behind it: the bar greys out and says so instead of giving a share. */
  scoreable?: boolean;
};

/** One part of the product people talk about: user experience, product experience, billing, support… */
export type SentimentArea = SentimentSplit & {
  area: string;
  summary?: string;
  quotes?: SentimentQuote[];
};

/** An angle he could pitch, from what customers like or what hurts them, and the work of his that backs it. */
export type SentimentPitch = { side: 'positive' | 'negative'; angle: string; proof?: string };

/** What the company-research agent found people say about a company's product, saved as `sentiment.json`. */
export type CustomerSentimentData = {
  company: string;
  asOf?: string;
  overall: SentimentSplit;
  /** The same split over the last 12 months, when it differs from all time. */
  recent?: SentimentSplit;
  /** By who is talking: fans and creators, buyers and sellers… */
  segments?: (SentimentSplit & { name: string })[];
  areas: SentimentArea[];
  pitches?: SentimentPitch[];
  sources?: { name: string; detail?: string; url?: string }[];
  /** Anything the reader should keep out of what goes to the company. */
  caution?: string;
};

const label = 'm-0 text-[12px] font-medium tracking-[0.08em] text-muted-foreground uppercase';
const POSITIVE = 'bg-emerald-500';
const NEGATIVE = 'bg-rose-500';

function clamp(n: number) {
  return Math.max(0, Math.min(100, Math.round(n)));
}

/** Positive and negative as one bar, with both numbers spelled out for anyone who can't see the colours. */
function SplitBar({ split, name, size = 'md' }: { split: SentimentSplit; name: string; size?: 'md' | 'lg' }) {
  const positive = clamp(split.positive);
  const negative = clamp(split.negative);
  const rest = Math.max(0, 100 - positive - negative);
  if (split.scoreable === false)
    return (
      <div className="grid gap-1.5">
        <div className="flex items-baseline justify-between gap-4 text-[14px]">
          <span className="font-medium text-foreground">{name}</span>
          <span className="text-muted-foreground">Not scoreable</span>
        </div>
        <div role="img" aria-label={`${name}: not scoreable`} className={cn('w-full rounded-full bg-muted', size === 'lg' ? 'h-3' : 'h-2')} />
        {split.basis ? <p className="m-0 text-[13px] text-muted-foreground">{split.basis}</p> : null}
      </div>
    );
  return (
    <div className="grid gap-1.5">
      <div className="flex items-baseline justify-between gap-4 text-[14px]">
        <span className="font-medium text-foreground">{name}</span>
        <span className="tabular-nums text-muted-foreground">
          <span className="font-medium text-emerald-700 dark:text-emerald-400">{positive}% positive</span>
          {' · '}
          <span className="font-medium text-rose-700 dark:text-rose-400">{negative}% negative</span>
        </span>
      </div>
      <div role="img" aria-label={`${name}: ${positive}% positive, ${negative}% negative`} className={cn('flex w-full overflow-hidden rounded-full bg-muted', size === 'lg' ? 'h-3' : 'h-2')}>
        <span className={POSITIVE} style={{ width: `${positive}%` }} />
        {rest ? <span className="bg-muted" style={{ width: `${rest}%` }} /> : null}
        <span className={NEGATIVE} style={{ width: `${negative}%` }} />
      </div>
      {split.basis ? <p className="m-0 text-[13px] text-muted-foreground">{split.basis}</p> : null}
    </div>
  );
}

function Quote({ quote }: { quote: SentimentQuote }) {
  const stars = quote.rating ? `${quote.rating}★` : undefined;
  const meta = [quote.source, stars, quote.date].filter(Boolean).join(' · ');
  return (
    <figure data-sentiment={quote.sentiment} className={cn('m-0 border-l-2 py-0.5 pl-3', quote.sentiment === 'positive' ? 'border-emerald-500' : 'border-rose-500')}>
      <blockquote className="m-0 text-[15px] leading-[1.5] text-foreground">“{quote.text}”</blockquote>
      <figcaption className="mt-1 text-[13px] text-muted-foreground">
        {quote.url ? (
          <a href={quote.url} target="_blank" rel="noreferrer" className="text-inherit underline decoration-muted-foreground/40 underline-offset-2">
            {meta}
          </a>
        ) : (
          meta
        )}
      </figcaption>
    </figure>
  );
}

/**
 * What customers say about a company's product, for a job application: the overall split of positive and
 * negative, the same over the last year, who is talking, then each part of the product (user experience,
 * product experience, billing, support…) with its own split and the reviews behind it, word for word, and
 * the angles he could pitch from either side.
 */
export function CustomerSentiment({ data, className }: { data: CustomerSentimentData; className?: string }) {
  const pitches = data.pitches ?? [];
  return (
    <div className={cn('grid max-w-[880px] gap-10', className)}>
      <section aria-labelledby="sentiment-overall" className="grid gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="sentiment-overall" className={label}>
            What customers say about {data.company}
          </h2>
          {data.asOf ? <span className="text-[13px] text-muted-foreground">Read {data.asOf}</span> : null}
        </div>
        <SplitBar split={data.overall} name="All time" size="lg" />
        {data.recent ? <SplitBar split={data.recent} name="Last 12 months" size="lg" /> : null}
        {data.segments?.length ? (
          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            {data.segments.map((segment) => (
              <SplitBar key={segment.name} split={segment} name={segment.name} />
            ))}
          </div>
        ) : null}
        {data.caution ? <p className="m-0 rounded-md bg-amber-100 px-3 py-2 text-[14px] text-amber-950 dark:bg-amber-950/40 dark:text-amber-200">{data.caution}</p> : null}
      </section>

      <section aria-labelledby="sentiment-areas" className="grid gap-6">
        <h2 id="sentiment-areas" className={label}>
          By part of the product
        </h2>
        {data.areas.map((area) => {
          const quotes = area.quotes ?? [];
          const good = quotes.filter((q) => q.sentiment === 'positive');
          const bad = quotes.filter((q) => q.sentiment === 'negative');
          return (
            <article key={area.area} aria-label={area.area} className="grid gap-3 rounded-lg border border-border p-5">
              <SplitBar split={area} name={area.area} />
              {area.summary ? <p className="m-0 text-[15px] leading-[1.5] text-foreground">{area.summary}</p> : null}
              {quotes.length ? (
                <div className="grid gap-5 pt-1 md:grid-cols-2">
                  <div className="grid content-start gap-3">
                    <h3 className="m-0 text-[13px] font-medium text-emerald-700 dark:text-emerald-400">What they like</h3>
                    {good.length ? good.map((q, i) => <Quote key={i} quote={q} />) : <p className="m-0 text-[14px] text-muted-foreground">No praise found for this.</p>}
                  </div>
                  <div className="grid content-start gap-3">
                    <h3 className="m-0 text-[13px] font-medium text-rose-700 dark:text-rose-400">What hurts</h3>
                    {bad.length ? bad.map((q, i) => <Quote key={i} quote={q} />) : <p className="m-0 text-[14px] text-muted-foreground">No complaints found for this.</p>}
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </section>

      {pitches.length ? (
        <section aria-labelledby="sentiment-pitches" className="grid gap-4">
          <h2 id="sentiment-pitches" className={label}>
            Angles you could pitch
          </h2>
          <ul className="m-0 grid list-none gap-3 p-0">
            {pitches.map((pitch, i) => (
              <li key={i} className="grid gap-1 rounded-lg border border-border p-4">
                <span className={cn('text-[12px] font-medium tracking-[0.06em] uppercase', pitch.side === 'positive' ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400')}>
                  {pitch.side === 'positive' ? 'Build on what they love' : 'Fix what hurts trust'}
                </span>
                <span className="text-[15px] font-medium text-foreground">{pitch.angle}</span>
                {pitch.proof ? <span className="text-[14px] text-muted-foreground">Your proof: {pitch.proof}</span> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {data.sources?.length ? (
        <section aria-labelledby="sentiment-sources" className="grid gap-2">
          <h2 id="sentiment-sources" className={label}>
            Sources
          </h2>
          <ul className="m-0 grid list-disc gap-1 pl-5 text-[14px] text-muted-foreground">
            {data.sources.map((source) => (
              <li key={source.name}>
                {source.url ? (
                  <a href={source.url} target="_blank" rel="noreferrer" className="text-inherit underline underline-offset-2">
                    {source.name}
                  </a>
                ) : (
                  source.name
                )}
                {source.detail ? `: ${source.detail}` : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

/** Reads `sentiment.json`. Anything that isn't the expected shape gives `undefined`, and the tab says so. */
export function readSentiment(text: string | null | undefined): CustomerSentimentData | undefined {
  if (!text) return undefined;
  try {
    const data = JSON.parse(text) as Partial<CustomerSentimentData>;
    if (!data || typeof data.company !== 'string' || !data.overall || !Array.isArray(data.areas)) return undefined;
    return data as CustomerSentimentData;
  } catch {
    return undefined;
  }
}

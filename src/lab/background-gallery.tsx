import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

import { LAB_BACKGROUNDS, type LabBackground, type LabBackgroundId } from './backgrounds';

/** Storybook link to the background composed on the real home page. */
const homeStoryHref = (id: LabBackgroundId) => `/?path=/story/scrolling-site-first-build-home-backgrounds--${id}`;

type PanelProps = {
  background: LabBackground;
  headline: string;
  live: boolean;
  onActivate: () => void;
};

function GalleryPanel({ background, headline, live, onActivate }: PanelProps) {
  const { Component } = background;
  const hoverTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  return (
    <article
      aria-label={background.name}
      className="overflow-hidden rounded-lg border border-border bg-background"
      onMouseEnter={() => {
        if (live) return;
        // Small delay so sweeping the pointer across the grid does not thrash WebGL contexts.
        hoverTimer.current = window.setTimeout(onActivate, 180);
      }}
      onMouseLeave={() => window.clearTimeout(hoverTimer.current)}
    >
      <div className="relative h-[360px] overflow-hidden">
        {live ? (
          <div aria-hidden className="absolute inset-0">
            <Component />
          </div>
        ) : (
          <button
            type="button"
            onClick={onActivate}
            aria-label={`Preview ${background.name}`}
            className="group absolute inset-0 flex items-start justify-end bg-[radial-gradient(circle,var(--color-border)_1px,transparent_1px)] [background-size:16px_16px] p-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand"
          >
            <span className="rounded-full border border-border bg-background px-3 py-1 font-mono text-[11px] tracking-wide text-muted-foreground uppercase group-hover:text-foreground">
              Hover or click to preview
            </span>
          </button>
        )}
        <div className="pointer-events-none relative flex h-full flex-col justify-end px-7 pb-8">
          <p className="max-w-[16ch] font-heading text-3xl leading-[1.14] tracking-tight text-foreground/90">
            {headline}
          </p>
        </div>
        {live && (
          <span className="pointer-events-none absolute top-3 right-3 flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
            <span aria-hidden className="size-1.5 rounded-full bg-brand" />
            Live
          </span>
        )}
      </div>
      <footer className="flex flex-col gap-1 border-t border-border px-4 py-3">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-sm font-medium text-foreground">{background.name}</h3>
          <a
            href={homeStoryHref(background.id)}
            target="_top"
            className="shrink-0 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            See on the home page
          </a>
        </div>
        <p className="text-xs text-muted-foreground">{background.blurb}</p>
        <p className="font-mono text-[11px] text-muted-foreground/80">
          {background.kind} · {background.weight}
        </p>
      </footer>
    </article>
  );
}

export type BackgroundGalleryProps = {
  /** Text set over every preview, to judge readability. */
  headline: string;
  /** How many WebGL previews may run at once. Browsers cap WebGL contexts, so keep this at 2–3. */
  maxLive?: number;
  backgrounds?: LabBackground[];
  className?: string;
};

/**
 * Grid of live background previews. Only `maxLive` panels hold a WebGL canvas at a time: hovering
 * or clicking another panel mounts it and unmounts the one that has been live the longest.
 */
export function BackgroundGallery({
  headline,
  maxLive = 2,
  backgrounds = LAB_BACKGROUNDS,
  className,
}: BackgroundGalleryProps) {
  const cap = Math.max(1, Math.min(3, Math.round(maxLive)));
  const [live, setLive] = useState<LabBackgroundId[]>(() => backgrounds.slice(0, cap).map((b) => b.id));
  const shown = live.slice(-cap);

  const activate = (id: LabBackgroundId) =>
    setLive((current) => (current.slice(-cap).includes(id) ? current : [...current, id].slice(-cap)));

  return (
    <div className={cn('mx-auto w-full max-w-[1400px] px-6 py-8', className)}>
      <header className="mb-6 max-w-2xl">
        <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">Lab · Home backgrounds</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Ten React Bits backgrounds tuned for the white home page. {cap} run at a time (browsers limit
          WebGL canvases): hover or click a panel to start it.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {backgrounds.map((b) => (
          <GalleryPanel
            key={b.id}
            background={b}
            headline={headline}
            live={shown.includes(b.id)}
            onActivate={() => activate(b.id)}
          />
        ))}
      </div>
    </div>
  );
}

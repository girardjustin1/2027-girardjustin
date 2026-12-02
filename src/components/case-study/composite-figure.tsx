import { cn } from '@/lib/utils';

/** One transparent device cut-out placed on the backdrop. Shares are 0–1 of the figure box. */
export type CsLayer = {
  src: string;
  alt: string;
  /** Width as a share of the figure. */
  width: number;
  /** Horizontal centre of the layer (0.5 = middle). */
  x?: number;
  /** Top edge of the layer; values near 1 push it off the bottom so it bleeds. */
  y?: number;
  rotate?: number;
  /** Soft drop shadow under the device (on by default). */
  shadow?: boolean;
};

export type CsComposite = {
  /** Photo or texture behind the devices (AI-generated backdrops hold no UI and no text). */
  backdrop?: string;
  /** CSS background used with or instead of the backdrop image. */
  background?: string;
  aspect?: string;
  layers?: CsLayer[];
  caption?: string;
  /** Darkens the backdrop, 0–1, so light devices stand out. */
  scrim?: number;
};

/**
 * Backdrop + real screens in device cut-outs, layered in code. The screens stay pixel-accurate
 * because the devices are ls.graphics renders of the live UI; only the backdrop is generated.
 */
export function CompositeFigure({
  composite,
  className,
  rounded = false,
}: {
  composite: CsComposite;
  className?: string;
  rounded?: boolean;
}) {
  const { backdrop, background, aspect = '16 / 10', layers = [], caption, scrim = 0 } = composite;
  return (
    <figure className={cn('flex flex-col gap-2.5', className)}>
      <div
        className={cn('group relative w-full overflow-hidden bg-muted', rounded && 'rounded-2xl')}
        style={{ aspectRatio: aspect, background }}
      >
        {backdrop && (
          <img
            src={backdrop}
            alt=""
            aria-hidden
            className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        )}
        {scrim > 0 && <div aria-hidden className="absolute inset-0 bg-black" style={{ opacity: scrim }} />}
        {layers.map((l) => (
          <img
            key={l.src + (l.x ?? '') + (l.y ?? '')}
            src={l.src}
            alt={l.alt}
            className={cn(
              'absolute max-w-none transition-transform duration-700 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none',
              l.shadow !== false && 'drop-shadow-[0_28px_48px_rgba(0,0,0,0.32)]',
            )}
            style={{
              width: `${l.width * 100}%`,
              left: `${((l.x ?? 0.5) - l.width / 2) * 100}%`,
              top: `${(l.y ?? 0.1) * 100}%`,
              rotate: l.rotate ? `${l.rotate}deg` : undefined,
            }}
          />
        ))}
      </div>
      {caption && <figcaption className="text-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

import { cn } from '@/lib/utils';

/**
 * Fantasy-style (fantasy.co/work) image tile: square, rounded, edge to edge.
 *
 * - `scene`: a finished ls.graphics render (device + background) fills the tile.
 * - `bleed`: a transparent device cut-out sits on a gradient, oversized and running off the bottom
 *   edge, like a phone shot from close up.
 */
export type DeviceTileProps = {
  variant: 'scene' | 'bleed';
  /** Image URL: a full render (scene) or a transparent cut-out PNG (bleed). */
  src: string;
  alt: string;
  /** Background for `bleed` (any CSS background). */
  background?: string;
  /** Device width as a share of the tile for `bleed` (0.5 = half). */
  scale?: number;
  /** How far the device starts from the top for `bleed`, as a share of the tile. */
  top?: number;
  aspect?: string;
  className?: string;
};

export function DeviceTile({
  variant,
  src,
  alt,
  background = 'linear-gradient(160deg, #cfe3f7 0%, #8fbbe8 55%, #6d9fdb 100%)',
  scale = 0.62,
  top = 0.12,
  aspect = '1 / 1',
  className,
}: DeviceTileProps) {
  return (
    <div
      className={cn('group relative w-full overflow-hidden rounded-2xl bg-muted', className)}
      style={{ aspectRatio: aspect, background: variant === 'bleed' ? background : undefined }}
    >
      {variant === 'scene' ? (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <img
          src={src}
          alt={alt}
          className="absolute left-1/2 -translate-x-1/2 drop-shadow-[0_30px_60px_rgba(0,0,0,0.25)] transition-transform duration-700 ease-out group-hover:-translate-y-2"
          style={{ width: `${scale * 100}%`, top: `${top * 100}%` }}
        />
      )}
    </div>
  );
}

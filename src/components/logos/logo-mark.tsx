import type { CSSProperties } from 'react';

import { cn } from '@/lib/utils';
import { logoUrl } from '@/content/logos';

/**
 * One logo drawn in `currentColor` with a CSS mask, so any SVG (even a full-color one)
 * takes the surrounding text color. Fits inside its box, centered.
 */
export function LogoMark({
  id,
  name,
  className,
  style,
}: {
  id: string;
  name: string;
  className?: string;
  style?: CSSProperties;
}) {
  const url = `url("${logoUrl(id)}")`;
  return (
    <span
      role="img"
      aria-label={name}
      className={cn('block h-8 w-full bg-current', className)}
      style={{
        maskImage: url,
        WebkitMaskImage: url,
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        ...style,
      }}
    />
  );
}

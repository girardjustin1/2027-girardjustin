import type { ReactNode } from 'react';

import { TideBackdrop, type TideBackdropProps } from '@/components/home/home-page';
import { cn } from '@/lib/utils';

/**
 * Bottom padding for the About page `<main>`: keeps the copy above the water line
 * (wave crests reach ~235px above the bottom of the wrapper).
 */
export const ABOUT_BACKDROP_CLEARANCE = 'pb-64 sm:pb-72';

/**
 * Contour Tide for the About page. Wrap the page `<main>` with it: the waves sit low, pinned to the
 * bottom of the wrapper (above the footer), in the paler `soft` tone. The top half of the backdrop
 * is empty sky plus a fade, so body copy never has particles behind it.
 *
 *   <SiteNav … />
 *   <AboutPageBackdrop>
 *     <main className={`${pageContainer} flex-1 pt-16 sm:pt-20 ${ABOUT_BACKDROP_CLEARANCE}`}>
 *       <AboutSection content={…} />
 *     </main>
 *   </AboutPageBackdrop>
 *   <SiteFooter … />
 */
export function AboutPageBackdrop({
  children,
  className,
  height = 480,
  horizon = 0.62,
  ...tide
}: { children?: ReactNode } & Omit<TideBackdropProps, 'anchor' | 'fade'>) {
  return (
    <div className={cn('relative isolate flex flex-1 flex-col', className)}>
      <TideBackdrop
        className="-z-10"
        anchor="bottom"
        fade="top"
        fadeSize="50%"
        tone="soft"
        density={1}
        height={height}
        horizon={horizon}
        {...tide}
      />
      {children}
    </div>
  );
}

import { LogoMark } from '@/components/logos/logo-mark';
import type { LogoEntry } from '@/content/logos';
import { cn } from '@/lib/utils';

import { BODY_LARGE, CONTAINER, SECTION } from './tokens';

export type LogoGridProps = { title: string; titleId?: string; logos: LogoEntry[]; className?: string };

/**
 * Logos in a grid of four across (three rows for twelve), drawn in the text colour and held back
 * until hovered. Layout reference: the client logos on cuberto.com (seen Dec 3 2026).
 */
export function LogoGrid({ title, titleId, logos, className }: LogoGridProps) {
  return (
    <section aria-labelledby={titleId} className={cn(CONTAINER, SECTION, className)}>
      <h2 id={titleId} className={cn(BODY_LARGE, 'm-0 text-center font-medium')}>
        {title}
      </h2>
      <ul className="m-0 mt-[clamp(32px,5vw,72px)] grid list-none grid-cols-2 gap-x-[clamp(24px,4vw,64px)] gap-y-[clamp(36px,5.5vw,88px)] p-0 sm:grid-cols-3 lg:grid-cols-4">
        {logos.map((logo) => (
          <li key={logo.id} className="flex items-center justify-center text-foreground/35 transition-colors duration-300 hover:text-foreground">
            <LogoMark id={logo.id} name={logo.name} className="h-[clamp(26px,2.6vw,40px)] w-full max-w-[200px]" style={logo.scale ? { transform: `scale(${logo.scale})` } : undefined} />
          </li>
        ))}
      </ul>
    </section>
  );
}

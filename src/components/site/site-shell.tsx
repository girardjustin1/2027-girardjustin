import type { ReactNode } from 'react';
import { SunMoon } from 'lucide-react';

import { cn } from '@/lib/utils';

export type NavLink = { label: string; href: string; active?: boolean };
export type FooterLink = { label: string; href: string; icon?: ReactNode };

/** Shared page width for nav, content and footer. */
export const pageContainer = 'mx-auto w-full max-w-5xl px-6 sm:px-10';

const navText = 'font-mono text-[11px] uppercase tracking-[0.08em] sm:text-xs sm:tracking-[0.12em]';

export function SiteNav({
  brand,
  links,
  onToggleTheme,
}: {
  brand: ReactNode;
  links: NavLink[];
  onToggleTheme?: () => void;
}) {
  return (
    <nav className={cn(pageContainer, 'flex h-16 items-center justify-between gap-4')}>
      <a href="/" className="font-mono text-sm tracking-wide text-foreground">
        {brand}
      </a>
      <div className="flex min-w-0 items-center gap-4 sm:gap-8">
        <ul className="flex items-center gap-4 sm:gap-7">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={link.active ? 'page' : undefined}
                className={cn(
                  navText,
                  'border-b border-transparent pb-1 text-muted-foreground transition-colors hover:text-foreground',
                  link.active && 'border-foreground text-foreground',
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        {onToggleTheme && (
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <SunMoon className="size-4" />
          </button>
        )}
      </div>
    </nav>
  );
}

export function SiteFooter({ note, links = [] }: { note: ReactNode; links?: FooterLink[] }) {
  return (
    <footer className="border-t border-border">
      <div className={cn(pageContainer, 'flex h-20 items-center justify-between gap-4')}>
        <p className="font-mono text-xs tracking-wide text-muted-foreground">{note}</p>
        <ul className="flex items-center gap-4">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-label={link.icon ? link.label : undefined}
                className="font-mono text-xs tracking-wide text-muted-foreground transition-colors hover:text-foreground [&_svg]:size-4"
              >
                {link.icon ?? link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

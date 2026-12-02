import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';
import {
  pageContainer,
  SiteFooter,
  SiteNav,
  type FooterLink,
  type NavLink,
} from '@/components/site/site-shell';

import { ResumeBody, type ResumeData } from './resume';

export type ResumePageProps = {
  data: ResumeData;
  /** Optional Tools block shown between Experience and Skills (e.g. the App Dock). */
  tools?: ReactNode;
  brand?: ReactNode;
  nav?: NavLink[];
  footerNote?: ReactNode;
  footerLinks?: FooterLink[];
  onToggleTheme?: () => void;
};

/** Base template: site nav, resume content and footer. */
export function ResumePage({
  data,
  tools,
  brand = 'JG',
  nav = [],
  footerNote,
  footerLinks,
  onToggleTheme,
}: ResumePageProps) {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <SiteNav brand={brand} links={nav} onToggleTheme={onToggleTheme} />
      <main className={cn(pageContainer, 'flex-1 pt-16 pb-24 sm:pt-20')}>
        <ResumeBody data={data} tools={tools} />
      </main>
      <SiteFooter
        note={footerNote ?? `© ${new Date().getFullYear()} ${data.name}`}
        links={footerLinks}
      />
    </div>
  );
}

import { cn } from '@/lib/utils';

import { PillButton } from './pill-button';
import { BODY, LABEL } from './tokens';

export type ExperienceRole = {
  company: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  bullets: string[];
  /** One line on what the company is, shown under the dates (the About page shows this in place of bullets). */
  about?: string;
  /** Places to see the work from this role (a hosted Storybook, say). They open in a new tab. */
  links?: { label: string; href: string }[];
};

/** The word a role has in an address and in its entry's id (`role-<slug>`): its company, in lower case with dashes. */
export const roleSlug = (company: string) =>
  company
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export type ExperienceTimelineProps = {
  roles: ExperienceRole[];
  className?: string;
};

/**
 * A work history as a timeline: a line down the left with a ring at each role, and beside it where,
 * as what and when, then a line on the company or what was done there, as the resume has it, and links to see the work where
 * a role has them. Everything is in view; nothing opens or closes. Each entry has an id (`role-<slug>`), so an address can lead to one. Takes
 * whatever palette surrounds it.
 * Layout reference: the Experience list on carlthomasiv.com (seen Dec 3 2026). Nothing of theirs is used.
 */
export function ExperienceTimeline({ roles, className }: ExperienceTimelineProps) {
  return (
    <ol data-experience-timeline="" className={cn('m-0 list-none p-0', className)}>
      {roles.map((role, i) => (
        <li
          key={`${role.company} ${role.start}`}
          id={`role-${roleSlug(role.company)}`}
          className="relative scroll-mt-28 pb-[clamp(40px,5vw,80px)] pl-[clamp(40px,5vw,80px)] last:pb-0"
        >
          {/* The line runs from this ring to the next one; the last entry has none below it. */}
          {i < roles.length - 1 && <span aria-hidden="true" className="absolute top-[clamp(22px,2.2vw,30px)] bottom-0 left-[clamp(9px,0.95vw,12px)] w-px bg-foreground/15" />}
          <span aria-hidden="true" className="absolute top-[clamp(3px,0.5vw,8px)] left-0 size-[clamp(19px,1.9vw,25px)] rounded-full border border-foreground/25 bg-background" />
          <h3 className="m-0 flex flex-wrap items-baseline gap-x-[clamp(10px,1.2vw,18px)] gap-y-1 font-normal">
            <span className="font-heading text-[clamp(24px,2.5vw,36px)] leading-[1.05] font-medium tracking-[-0.02em]">{role.company}</span>
            <span className="text-[clamp(16px,1.35vw,20px)] text-muted-foreground">
              {role.title}
              {role.location ? `, ${role.location}` : ''}
            </span>
          </h3>
          <p className={cn(LABEL, 'm-0 mt-3 leading-[1.3] tracking-[0.06em]')}>
            {role.start} to {role.end}
          </p>
          {role.about ? <p className={cn(BODY, 'm-0 mt-[clamp(14px,1.6vw,22px)] max-w-[72ch] text-foreground/75')}>{role.about}</p> : null}
          {role.bullets.length > 0 && (
            <ul className={cn(BODY, 'm-0 mt-[clamp(14px,1.6vw,22px)] grid list-none gap-2.5 p-0 text-foreground/75')}>
              {role.bullets.map((bullet) => (
                <li key={bullet} className="max-w-[72ch]">
                  {bullet}
                </li>
              ))}
            </ul>
          )}
          {role.links && role.links.length > 0 && (
            <ul className="m-0 mt-[clamp(16px,1.8vw,24px)] flex list-none flex-wrap gap-3 p-0">
              {role.links.map((link) => (
                <li key={link.href}>
                  <PillButton href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </PillButton>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

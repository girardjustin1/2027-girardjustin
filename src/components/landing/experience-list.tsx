import { Plus } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/lib/utils';

import { PillButton } from './pill-button';
import { BODY, LABEL } from './tokens';

export type ExperienceRole = { company: string; title: string; start: string; end: string; location?: string; bullets: string[] };

export type ExperienceListProps = {
  roles: ExperienceRole[];
  /** Roles open from the start, by place (from 0). Default: none. */
  open?: number[];
  expandLabel?: string;
  collapseLabel?: string;
  className?: string;
};

/**
 * A work history as ruled rows: when, where and as what. A row opens to show what was done there,
 * as the resume has it; one button opens or closes them all. More than one can be open. A row with
 * nothing to show under it is a plain line. Takes whatever palette surrounds it.
 * The rows follow the page's questions and answers (`FaqList`), so the two read as one family.
 */
export function ExperienceList({ roles, open: openAtStart = [], expandLabel = 'Expand all', collapseLabel = 'Collapse all', className }: ExperienceListProps) {
  const [open, setOpen] = useState<number[]>(openAtStart);
  const openable = roles.map((role, i) => (role.bullets.length > 0 ? i : -1)).filter((i) => i >= 0);
  const allOpen = openable.length > 0 && openable.every((i) => open.includes(i));
  return (
    <div className={className}>
      {openable.length > 1 && (
        <p className="m-0 text-center">
          <PillButton onClick={() => setOpen(allOpen ? [] : openable)}>{allOpen ? collapseLabel : expandLabel}</PillButton>
        </p>
      )}
      <ul className={cn('m-0 list-none p-0', openable.length > 1 && 'mt-[clamp(28px,3.6vw,56px)]')}>
        {roles.map((role, i) => {
          const on = open.includes(i);
          const head = (
            <span className="grid w-full items-baseline gap-x-[clamp(16px,3vw,48px)] gap-y-1 md:grid-cols-[minmax(0,13em)_minmax(0,1fr)]">
              <span className={cn(LABEL, 'leading-[1.3] tracking-[0.06em] whitespace-nowrap')}>
                {role.start} to {role.end}
              </span>
              <span className="block">
                <span className="block font-heading text-[clamp(22px,2.3vw,34px)] leading-[1.1] font-medium tracking-[-0.02em]">{role.company}</span>
                <span className="mt-1.5 block text-[clamp(16px,1.3vw,19px)] text-foreground/70">
                  {role.title}
                  {role.location ? `, ${role.location}` : ''}
                </span>
              </span>
            </span>
          );
          return (
            <li key={`${role.company} ${role.start}`} className="border-t border-foreground/15 transition-colors duration-300 last:border-b hover:bg-foreground/[0.04]">
              <h3 className="m-0 text-base font-normal">
                {role.bullets.length > 0 ? (
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setOpen((now) => (on ? now.filter((k) => k !== i) : [...now, i]))}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 px-[clamp(14px,1.8vw,28px)] py-[clamp(20px,2.4vw,34px)] text-left outline-offset-4"
                  >
                    {head}
                    <Plus aria-hidden="true" className={cn('size-[clamp(24px,2.1vw,32px)] shrink-0 transition-transform duration-300 motion-reduce:transition-none', on && 'rotate-45')} strokeWidth={1.5} />
                  </button>
                ) : (
                  <span className="flex px-[clamp(14px,1.8vw,28px)] py-[clamp(20px,2.4vw,34px)]">{head}</span>
                )}
              </h3>
              {role.bullets.length > 0 && (
                <div className={cn('grid transition-[grid-template-rows,opacity] duration-400 ease-out motion-reduce:transition-none', on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                  <div className="min-h-0 overflow-hidden" inert={!on}>
                    <ul className={cn(BODY, 'm-0 grid list-none gap-3 px-[clamp(14px,1.8vw,28px)] pb-[clamp(24px,2.8vw,40px)] text-foreground/75 md:pl-[calc(clamp(14px,1.8vw,28px)+13em*0.9+clamp(16px,3vw,48px))]')}>
                      {role.bullets.map((bullet) => (
                        <li key={bullet} className="relative max-w-[70ch] pl-5 before:absolute before:top-[0.7em] before:left-0 before:size-1.5 before:rounded-full before:bg-foreground/40">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

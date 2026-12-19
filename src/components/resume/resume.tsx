import type { ReactNode } from 'react';
import { Download } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/* Data shapes                                                         */
/* ------------------------------------------------------------------ */

export type ResumeRole = {
  company: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  /** One line on what the company is, for layouts that show it (the two-page resume sheets). */
  about?: string;
  /** Live links to the work (hosted Storybooks), shown as one line under the company line. */
  links?: { label: string; href: string }[];
  bullets: string[];
};

export type ResumeEducation = {
  school: string;
  credential: string;
  location?: string;
  date?: string;
};

export type ResumeData = {
  name: string;
  headline: string;
  /** Short items joined with " · " under the headline (email, city, etc.). */
  contact: string[];
  pdfHref?: string;
  /** Optional summary paragraph (used by the printable resume). */
  summary?: string;
  experience: ResumeRole[];
  /**
   * Projects, in the same shape as a role (the company is the project's name; the title may be empty), shown as their
   * own "Projects" section after the experience. Only tailored resumes use it (Dec 15 2026); the live resume has none.
   */
  projects?: ResumeRole[];
  skills?: string[];
  education?: ResumeEducation[];
};

/* ------------------------------------------------------------------ */
/* Shared type styles                                                  */
/* ------------------------------------------------------------------ */

/** Small mono meta text: dates, roles, contact line, tags. */
export const monoMeta = 'font-mono text-xs tracking-wide text-muted-foreground';

/** Uppercase mono eyebrow / section label. */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        'font-mono text-xs font-normal uppercase tracking-[0.14em] text-muted-foreground',
        className,
      )}
    >
      {children}
    </h2>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

export type ResumeHeaderProps = {
  eyebrow?: string;
  name: string;
  headline: string;
  contact: string[];
  pdfHref?: string;
  pdfLabel?: string;
};

export function ResumeHeader({
  eyebrow = 'Resume',
  name,
  headline,
  contact,
  pdfHref,
  pdfLabel = 'Download PDF',
}: ResumeHeaderProps) {
  return (
    <header className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex flex-col gap-3">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          {eyebrow}
        </p>
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {name}
        </h1>
        <p className="text-base text-muted-foreground">{headline}</p>
        {contact.length > 0 && <p className={monoMeta}>{contact.join(' · ')}</p>}
      </div>

      {pdfHref && (
        <Button
          asChild
          variant="outline"
          className="h-9 shrink-0 self-start px-4 font-mono text-xs uppercase tracking-[0.1em] sm:mt-9"
        >
          <a href={pdfHref} download>
            <Download data-icon="inline-start" />
            {pdfLabel}
          </a>
        </Button>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Experience timeline                                                 */
/* ------------------------------------------------------------------ */

export function ExperienceItem({ role, last = false }: { role: ResumeRole; last?: boolean }) {
  const meta = [`${role.start} – ${role.end}`, role.location].filter(Boolean).join(' · ');

  return (
    <li className="relative pl-9 sm:pl-11">
      {/* rail */}
      {!last && (
        <span
          aria-hidden
          className="absolute top-5 bottom-[-3rem] left-[7px] w-px bg-border"
        />
      )}
      {/* marker */}
      <span
        aria-hidden
        className="absolute top-1 left-0 size-[15px] rounded-full border border-border bg-background"
      />

      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <h3 className="font-sans text-base font-medium text-foreground">{role.company}</h3>
        <span className={monoMeta}>{role.title}</span>
      </div>
      <p className={cn(monoMeta, 'mt-1')}>{meta}</p>

      <ul className="mt-4 flex flex-col gap-2.5">
        {role.bullets.map((bullet) => (
          <li
            key={bullet}
            className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:top-[0.6em] before:left-0 before:size-1 before:rounded-full before:bg-muted-foreground/60 before:content-['']"
          >
            {bullet}
          </li>
        ))}
      </ul>
    </li>
  );
}

export function ExperienceTimeline({ roles }: { roles: ResumeRole[] }) {
  return (
    <ol className="flex flex-col gap-12">
      {roles.map((role, i) => (
        <ExperienceItem
          key={`${role.company}-${role.start}`}
          role={role}
          last={i === roles.length - 1}
        />
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export function SkillTags({ skills }: { skills: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <li
          key={skill}
          className="rounded-sm border border-border px-2.5 py-1.5 font-mono text-xs tracking-wide text-muted-foreground"
        >
          {skill}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Body (everything between nav and footer)                            */
/* ------------------------------------------------------------------ */

export function ResumeBody({ data, tools }: { data: ResumeData; /** Optional Tools block (e.g. the App Dock). */ tools?: ReactNode }) {
  return (
    <div className="flex flex-col gap-16">
      <ResumeHeader
        name={data.name}
        headline={data.headline}
        contact={data.contact}
        pdfHref={data.pdfHref}
      />

      <section className="flex flex-col gap-10">
        <SectionLabel>Experience</SectionLabel>
        <ExperienceTimeline roles={data.experience} />
      </section>

      {tools && (
        <section className="flex flex-col gap-6">
          <SectionLabel>Tools</SectionLabel>
          {tools}
        </section>
      )}

      {data.skills && data.skills.length > 0 && (
        <section className="flex flex-col gap-6">
          <SectionLabel>Skills</SectionLabel>
          <SkillTags skills={data.skills} />
        </section>
      )}
    </div>
  );
}

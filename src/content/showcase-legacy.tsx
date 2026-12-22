import { LogoMark } from '@/components/logos/logo-mark';
import { ResumePreview } from '@/components/resume-document/resume-preview';
import { ResumeAvatar } from '@/components/resume-document/resume-sheets';
import type { ShowcaseAboutBlock, ShowcaseProject, ShowcaseProps } from '@/components/showcase/showcase';

import { ABOUT_OPTIONS } from './about-options';
import { JUSTIN_EXPERIENCE_NOTE, JUSTIN_MORE_ROLES, JUSTIN_MORE_ROLES_AFTER, JUSTIN_TOP_SKILLS, JUSTIN_RESUME_FILE, JUSTIN_RESUME_PAGE, JUSTIN_RESUME_SHEETS, JUSTIN_SHEET_CONTACTS, JUSTIN_SHEET_TITLES, JUSTIN_SKILL_LINES } from './justin-resume-sheets';
import { LEGACY_COPY, LEGACY_PROJECTS, OFF_SITE } from './legacy-site';
import { ROLL_LOGOS } from './logos';
import { WORK_DEC_2026 } from './work-dec-2026';

/**
 * The Showcase filled with the work from the old girardjustin.com.
 * Pictures: old-site slides. Panel copy: the GJ Copywriter Agent's final text (see legacy-site.ts).
 * About copy: Option A from the GJ Copywriter Agent (Dec 1 2026), already checked.
 */
export const LEGACY_SHOWCASE_PROJECTS: ShowcaseProject[] = LEGACY_PROJECTS.map((p) => ({
  id: p.slug,
  name: p.name,
  category: p.category,
  years: p.years || undefined,
  cover: {
    src: p.shots[p.cover].src,
    alt: p.shots[p.cover].alt,
    position: p.coverPosition,
    shot: p.cover,
  },
  shots: p.shots.map((s) => ({ id: s.id, kind: s.kind, src: s.src, thumb: s.thumb, w: s.w, h: s.h, alt: s.alt })),
  middle: p.middle ? p.shots.findIndex((s) => s.n === p.middle) : undefined,
  links: p.links,
  sections: [
    { label: 'Outcomes', kind: 'list', items: p.outcomes },
    { label: 'Services', kind: 'pills', items: p.services },
    { label: 'Engagement', kind: 'text', items: [p.engagement] },
    ...(p.role ? [{ label: 'Role', kind: 'text' as const, items: [p.role] }] : []),
  ],
}));

/** The six principle titles from the old About page, verbatim. */
const APPROACH = LEGACY_COPY.about.blocks
  .map((b) => b.text)
  .filter((t) =>
    ['One Team', 'Proactive by Nature', 'Progress Over Perfection', 'Hands-On Prototyping', 'Scaling to Fit', 'Long-Term Value'].includes(t),
  );

export const LEGACY_SHOWCASE_ABOUT: ShowcaseAboutBlock[] = [
  { kind: 'text', paragraphs: [...ABOUT_OPTIONS.A.paragraphs] },
  {
    kind: 'node',
    label: 'Worked with',
    node: (
      <ul className="grid grid-cols-4 gap-x-5 gap-y-4 text-foreground/45">
        {ROLL_LOGOS.map((logo) => (
          <li key={logo.id}>
            <LogoMark id={logo.id} name={logo.name} className="h-5" />
          </li>
        ))}
      </ul>
    ),
  },
  {
    kind: 'columns',
    columns: [
      { label: 'Approach', items: APPROACH },
      { label: 'Industries', items: ['Sports', 'Insurance', 'Event booking', 'Advertising', 'E-commerce'] },
    ],
  },
  { kind: 'pills', label: 'Services', items: ['Product design', 'Design systems', 'Advertising', 'Motion graphics', 'Visual branding'] },
  {
    kind: 'links',
    label: 'Contact',
    lines: [
      { text: 'Based in Everett, MA' },
      { text: 'Find me on', links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/girardjustin/' }] },
    ],
  },
];

/**
 * The Resume overlay: the resume as two Letter pages, 90% of the window wide, and a link that
 * downloads the file (Justin, Dec 3 2026: "break out pages ... two pages max ... a download link on this
 * page", then "just the two resume pages to show full width 90% of the viewport for end user"; later
 * the same evening: no top bar, "make the download pdf button at the very bottom fixed and big", "i
 * dont want to show the pages side by side", so `stacked` and `dock`). The
 * switches that light up what each bullet is made of are his own tool (#/resume/tool). Pages, words
 * and file: see justin-resume-sheets.ts.
 */
export const SHOWCASE_RESUME: ShowcaseAboutBlock[] = [
  {
    kind: 'node',
    wide: true,
    node: <ResumePreview data={JUSTIN_RESUME_SHEETS} moreRoles={JUSTIN_MORE_ROLES} moreRolesAfter={JUSTIN_MORE_ROLES_AFTER} contacts={JUSTIN_SHEET_CONTACTS} skillLines={JUSTIN_SKILL_LINES} titles={JUSTIN_SHEET_TITLES} mark={<ResumeAvatar />} experienceNote={JUSTIN_EXPERIENCE_NOTE} topSkills={JUSTIN_TOP_SKILLS} download={{ label: JUSTIN_RESUME_PAGE.download, ...JUSTIN_RESUME_FILE }} stacked dock />,
  },
];

/**
 * PLACEHOLDER, to be removed. Justin asked (Dec 3 2026) for a seventh card so the grid can be judged
 * as 4 + 3 before the next case study exists. It is a copy of TowerIQ's pictures under a name that
 * says so; its panel says the same. Replace it with the real seventh project.
 */
export const SHOWCASE_PLACEHOLDER: ShowcaseProject = {
  ...LEGACY_SHOWCASE_PROJECTS[3],
  id: 'placeholder',
  name: 'Placeholder',
  category: 'Copy of TowerIQ',
  years: undefined,
  sections: [
    {
      label: 'Note',
      kind: 'text',
      items: ['A placeholder card: a copy of TowerIQ, here only to preview a grid of seven. A real case study takes its place.'],
    },
  ],
};

/** The six projects plus the placeholder: what the Showcase and the home page show today. */
export const SHOWCASE_PROJECTS: ShowcaseProject[] = [...LEGACY_SHOWCASE_PROJECTS, SHOWCASE_PLACEHOLDER];

export const LEGACY_SHOWCASE: ShowcaseProps = {
  brand: LEGACY_COPY.home.hero[0].text,
  tagline: LEGACY_COPY.home.hero[1].text,
  resume: SHOWCASE_RESUME,
  projects: SHOWCASE_PROJECTS,
  about: LEGACY_SHOWCASE_ABOUT,
};

/**
 * What the site itself shows: the four projects of Dec 7 2026 (work-dec-2026.ts), then the six case
 * studies of the launch, without the placeholder (Justin, Dec 3 2026: "i want to do 6 case studies to
 * start for this launch").
 */
export const SITE_SHOWCASE: ShowcaseProps = {
  ...LEGACY_SHOWCASE,
  projects: [...WORK_DEC_2026, ...LEGACY_SHOWCASE_PROJECTS.filter((p) => !OFF_SITE.has(p.id))],
};

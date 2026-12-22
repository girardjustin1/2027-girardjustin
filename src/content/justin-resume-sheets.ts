import type { ResumeData } from '@/components/resume/resume';
import { stripMarks, type MarkKind } from '@/components/resume-document/resume-marks';
import type { SheetContact } from '@/components/resume-document/resume-sheets';

import { RESUME_TWO_PAGE } from './justin-resume-two-page';

/**
 * Bullets of the two-page cut kept off the public page for now, by a few words each contains: they
 * name people, investors or all of an agency's clients. The site's rule so far is no such names (the
 * About page hides the same lines). The Resume Agent has site-safe wording ready for each and asks
 * Justin which to use; until he says, they are hidden here, not reworded.
 */
const HELD_BACK = ['Erika Nardini', 'investors including', '10 enterprise and agency clients'];

/**
 * The resume as two Letter pages (Justin, Dec 3 2026: "lets make it two pages max"), for the Resume
 * overlay and the file it downloads: the GJ Resume Agent's cut (see justin-resume-two-page.ts), each
 * bullet with its marks.
 */
/**
 * Roles left off the resume at Justin's word (Dec 3 2026: "can you remove Tenfore Golf from my resume").
 * The Resume Agent's file may still carry them until it is revised; they are dropped here either way.
 */
// Tablelist too (Justin, chat Dec 4 2026, "Drop Tablelist"), so Revision 25 fits on two pages.
const OFF_THE_RESUME = ['TenFore Golf', 'Tablelist'];
const ROLES = RESUME_TWO_PAGE.experience.filter((role) => !OFF_THE_RESUME.includes(role.company));

/** The held-back bullets, for Justin's tool. */
export const JUSTIN_HELD_BULLETS = ROLES.flatMap((role) =>
  role.bullets.filter((bullet) => HELD_BACK.some((words) => stripMarks(bullet).includes(words))).map((bullet) => ({ company: role.company, text: stripMarks(bullet) })),
);

export const JUSTIN_RESUME_SHEETS: ResumeData = {
  name: 'Justin Girard',
  headline: 'Product Designer',
  contact: [],
  summary: RESUME_TWO_PAGE.summary,
  experience: ROLES.map((role) => {
    const [start, end = ''] = role.dates.split(' \u2013 ');
    return {
      company: role.company,
      title: role.title,
      start,
      end,
      location: role.location || undefined,
      about: role.about || undefined,
      links: 'links' in role && role.links ? role.links.map((link) => ({ label: link.label, href: link.url })) : undefined,
      bullets: role.bullets.filter((bullet) => !HELD_BACK.some((words) => stripMarks(bullet).includes(words))),
    };
  }),
  education: [{ school: RESUME_TWO_PAGE.education.school, credential: RESUME_TWO_PAGE.education.degree, location: RESUME_TWO_PAGE.education.location, date: RESUME_TWO_PAGE.education.dates }],
};

/**
 * The same cut as plain text, for the stories that show the resume outside the sheets (Experience
 * Timeline, the first-build Resume page, the Letter PDF). Held-back bullets stay hidden there too and
 * the marks are read off. Justin, Dec 5 2026 ("Fix data"): nothing held back renders in the public
 * Storybook, and the location matches the resume header.
 */
export const JUSTIN_RESUME_PLAIN: ResumeData = {
  ...JUSTIN_RESUME_SHEETS,
  contact: ['Everett, MA'],
  experience: JUSTIN_RESUME_SHEETS.experience.map((role) => ({ ...role, bullets: role.bullets.map(stripMarks) })),
  skills: RESUME_TWO_PAGE.skills.flatMap((line) => line.items.split(', ')),
};

/** The sections' names, in the Resume Agent's order (the pages follow that order). */
const [summary, experience, education, skills] = RESUME_TWO_PAGE.sections;
export const JUSTIN_SHEET_TITLES = { summary, experience, education, skills };

/** In grey beside the experience heading. His figure is always "in technology", never years of product design. */
/** Off since Dec 4 2026 (Resume Agent, ATS pass): beside the heading, parsers read it as part of
 *  "Work Experience". The summary already opens with "over a decade in design and technology". */
export const JUSTIN_EXPERIENCE_NOTE: string | undefined = undefined;

/** After the last role, a link to the rest of his history (Justin, Dec 14 2026, from the hiring-auditor's note that the
 *  roles start in 2017 while the summary says "over a decade in design and technology"). */
export const JUSTIN_MORE_ROLES = { label: 'Earlier roles on LinkedIn →', href: 'https://www.linkedin.com/in/girardjustin/' };
/** The role the more-roles link follows, so it sits where the left-out roles fall in date order (Dec 22 2026). */
export const JUSTIN_MORE_ROLES_AFTER: string | undefined = 'moreRolesAfter' in RESUME_TWO_PAGE ? RESUME_TWO_PAGE.moreRolesAfter : undefined;

/** His strongest skills, for beside the summary. */
export const JUSTIN_TOP_SKILLS = RESUME_TWO_PAGE.topSkills;

/** Skills, as three labelled lines. */
export const JUSTIN_SKILL_LINES = RESUME_TWO_PAGE.skills.map((line) => ({ label: line.label, items: line.items }));

/**
 * The line under the name: where he is, his phone, his site, LinkedIn and the address he gave for the
 * site's contact spot. Everett, MA and the phone number went public at his request on Dec 4 2026;
 * "· Remote" was added on Dec 5 2026 (Resume Revision 30).
 */
export const JUSTIN_SHEET_CONTACTS: SheetContact[] = [
  // The line heading page 2 keeps the name, title, phone and email only, so it fits on one line (Justin, Dec 9 2026,
  // on the Resume Agent's advice: page 1 already carries everything).
  { label: 'Everett, MA · Remote', runner: false },
  { label: '617-470-7879', href: 'tel:+16174707879' },
  { label: 'girardjustin.com', href: 'https://www.girardjustin.com/', runner: false },
  { label: 'linkedin.com/in/girardjustin', href: 'https://www.linkedin.com/in/girardjustin/', runner: false },
  { label: 'hello@girardjustin.com', href: 'mailto:hello@girardjustin.com' },
];

/**
 * The same line for the PDF only (#/resume/print): its site link is tagged, so Analytics can tell a visit
 * that came from the resume (Justin, Dec 11 2026). The words stay "girardjustin.com". The site's own
 * resume page keeps the plain link, because a tag on a link inside the site would mislabel its visitors.
 */
export const JUSTIN_PDF_CONTACTS: SheetContact[] = JUSTIN_SHEET_CONTACTS.map((contact) =>
  contact.href === 'https://www.girardjustin.com/' ? { ...contact, href: 'https://www.girardjustin.com/?utm_source=resume&utm_medium=pdf' } : contact,
);

/**
 * The words round the resume: the GJ Copywriter Agent's (Profile and Team/portfolio-resume-page-copy-2026-12-03.md),
 * as written. A visitor sees only the pages and the download link (Justin, Dec 3 2026: "just the two
 * resume pages ... for end user"); the heading, the line and the switches' labels are for his own tool.
 */
export const JUSTIN_RESUME_PAGE = {
  title: "Resume",
  text: "The same pages as the PDF. Switch on a highlight to see what each bullet is made of.",
  download: "Download PDF",
  highlight: {
    label: "Highlight",
    kinds: { action: "Actions", tool: "Hard skills", soft: "Soft skills", metric: "Numbers", win: "Results" } satisfies Record<MarkKind, string>,
  },
};

/** The file the page downloads: printed from these same pages (the address #/resume/print). */
export const JUSTIN_RESUME_FILE = { href: `${import.meta.env.BASE_URL}Justin-Girard-Resume.pdf`, fileName: 'Justin-Girard-Resume.pdf' };

/**
 * For the PDF only (#/resume/print): every straight apostrophe becomes a typographic one (’).
 * Audit F-32 (Dec 5 2026): in the PDF, the static DM Sans straight apostrophe made macOS PDFKit
 * (Preview, Spotlight, copy and paste) break the text around it ("team / ' / s need"). The ’ glyph
 * reads as one word in PDFKit and pdfminer alike. The data, and the #/resume page, keep the
 * master's straight apostrophe, so the Resume Agent's word-for-word checks still match.
 * Links (href) are left alone.
 */
export function withTypographicApostrophes<T>(value: T): T {
  if (typeof value === 'string') return value.replace(/'/g, '’') as T;
  if (Array.isArray(value)) return value.map((item) => withTypographicApostrophes(item)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, key === 'href' ? item : withTypographicApostrophes(item)])) as T;
  }
  return value;
}

import { expect, fn, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { SAMPLE_RESUME } from '@/components/resume/sample-resume';
import { JUSTIN_EXPERIENCE_NOTE, JUSTIN_MORE_ROLES, JUSTIN_TOP_SKILLS, JUSTIN_RESUME_SHEETS, JUSTIN_SHEET_CONTACTS, JUSTIN_SHEET_TITLES, JUSTIN_SKILL_LINES } from '@/content/justin-resume-sheets';

import { MARK_KINDS } from './resume-marks';
import { ResumeAvatar, ResumeSheets, SHEET_H, SHEET_W } from './resume-sheets';

/**
 * The resume as US Letter pages, laid out as a designer would and set in the site's type: the name
 * with the title in grey under it and the avatar beside them, ruled sections, one column throughout
 * for ATS parsers (each role opens with company · title and its dates on one line, then its bullets),
 * a one-line header on the second page, education then skills at the foot, and a page count. The layout
 * follows the two-page template in the guide Justin gave (references/ines-mir). The words are the GJ
 * Resume Agent's two-page cut. `marks` lights up what each bullet is made of; with none it is the
 * resume as it prints (the address #/resume/print, which the downloadable PDF is printed from).
 */
const meta = preview.meta({
  title: 'Shared Parts/Resume Sheets (two pages)',
  component: ResumeSheets,
  parameters: { layout: 'fullscreen' },
  args: { data: JUSTIN_RESUME_SHEETS, contacts: JUSTIN_SHEET_CONTACTS, skillLines: JUSTIN_SKILL_LINES, titles: JUSTIN_SHEET_TITLES, mark: <ResumeAvatar />, experienceNote: JUSTIN_EXPERIENCE_NOTE, moreRoles: JUSTIN_MORE_ROLES, topSkills: JUSTIN_TOP_SKILLS, onPages: fn() },
  decorators: [
    (Story) => (
      <div className="min-h-svh bg-neutral-200 p-8 print:bg-white print:p-0">
        <Story />
      </div>
    ),
  ],
});

const pagesOf = (root: HTMLElement) => waitFor(() => expect(root.querySelectorAll('.resume-page').length).toBeGreaterThan(0), { timeout: 5000 }).then(() => [...root.querySelectorAll<HTMLElement>('.resume-page')]);

/** Justin's resume: two Letter pages and no more, nothing lit. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement, args }) => {
    const pages = await pagesOf(canvasElement);
    await expect(pages).toHaveLength(2);
    await expect(args.onPages).toHaveBeenLastCalledWith(2);
    for (const page of pages) {
      await expect(page.getBoundingClientRect().width).toBe(SHEET_W);
      await expect(page.getBoundingClientRect().height).toBe(SHEET_H);
      // Nothing runs off the foot of a page, and each page says which it is.
      const words = [...page.children].filter((child) => !child.hasAttribute('data-resume-foot'));
      await expect(words[words.length - 1].getBoundingClientRect().bottom).toBeLessThanOrEqual(page.getBoundingClientRect().bottom - 50);
      await expect(page.querySelector('[data-resume-foot]')).toHaveTextContent(`Page ${pages.indexOf(page) + 1} / 2`);
    }
    // The name with the title under it, and the avatar beside them (a drawing, hidden from screen readers).
    await expect(canvas.getByRole('heading', { level: 1, name: 'Justin Girard' })).toBeVisible();
    await expect(canvasElement.querySelector('[data-resume-mark] svg')).toHaveAttribute('aria-hidden', 'true');
    // It is round, as the site's avatar is at rest.
    const face = canvasElement.querySelector('[data-resume-mark]')!.getBoundingClientRect();
    await expect(Math.abs(face.width - face.height)).toBeLessThan(0.5);
    await expect(canvas.getAllByRole('heading', { level: 2 }).map((title) => title.firstChild?.textContent)).toEqual(['Summary', 'Work Experience', 'Education', 'Skills']);
    // ATS: the heading reads as itself, with no note beside it (the summary carries "over a decade in design and technology").
    await expect(canvas.getByRole('heading', { level: 2, name: /Work Experience/ })).toHaveTextContent(/^Work Experience$/);
    // ATS: bullets are plain list items, not positioned boxes (Chrome prints positioned boxes last, which
    // moved every bullet away from its role in the PDF's text), and the sheets use static DM Sans, which
    // prints as TrueType rather than Type 3 glyphs.
    const bullet = canvasElement.querySelector<HTMLElement>('.resume-page article li')!;
    await expect(getComputedStyle(bullet).position).toBe('static');
    await expect(getComputedStyle(bullet).display).toBe('list-item');
    await expect(getComputedStyle(bullet).fontFamily).toMatch(/^"?DM Sans"?,/);
    // ATS: each bullet starts with a real "•" in the text, not a list marker parsers never see.
    await expect(getComputedStyle(bullet, '::before').content).toBe('"• "');
    // ATS: fields that layout keeps apart still have real spaces between them in the text, so a parser
    // reading the PDF's text layer never runs them together ("Inc.· Senior", "(Contract)Jul 2026").
    await expect(canvasElement.querySelector('.resume-page article')!.firstElementChild!.textContent).toMatch(/^\S.* · .*\S (\w{3} )?(19|20)\d\d/);
    await expect(canvasElement.querySelector('[data-resume-contacts]')!.textContent).toMatch(/\S · \S/);
    // ATS: one column. A role's company, title and dates share its first line, and its bullets run
    // underneath at full width, never in a column beside them; no role is cut in two by a page.
    const roles = [...canvasElement.querySelectorAll<HTMLElement>('.resume-page article')];
    await expect(roles).toHaveLength(args.data.experience.length);
    for (const role of roles) {
      await expect(role.firstElementChild).toHaveTextContent(/·.*\b(19|20)\d\d\b/);
      // A role with no bullets yet (the freelance role at the top) is its head and company line alone.
      const ul = role.querySelector('ul');
      if (!ul || !ul.querySelector('li')) continue;
      const head = role.querySelector('h3')!.getBoundingClientRect();
      const list = ul.getBoundingClientRect();
      await expect(list.top).toBeGreaterThanOrEqual(head.bottom - 1);
      await expect(Math.abs(list.left - head.left)).toBeLessThan(1);
    }
    await expect(roles.filter((role) => !role.querySelector('li'))).toHaveLength(args.data.experience.filter((role) => role.bullets.length === 0).length);
    // ATS: the ways to reach him sit on one line under his name, with no column of their own.
    const reach = canvasElement.querySelector<HTMLElement>('[data-resume-contacts]')!;
    await expect(reach.getBoundingClientRect().top).toBeGreaterThan(canvas.getByRole('heading', { level: 1 }).getBoundingClientRect().bottom - 1);
    // Each role says in a line what the company is, before its bullets; a short list of top skills stands beside the summary.
    for (const role of roles) {
      const first = role.querySelector('li');
      if (first) await expect(role.querySelector('[data-role-about]')!.getBoundingClientRect().bottom).toBeLessThanOrEqual(first.getBoundingClientRect().top + 1);
    }
    await expect(canvasElement.querySelectorAll('[data-resume-top-skills] li')).toHaveLength(args.topSkills!.length);
    // The second page opens with one line: the name, the title and the ways to reach him.
    await expect(pages[0].querySelector('[data-resume-runner]')).toBeNull();
    // Since Dec 9 2026 only the phone and email follow the name and title there, so the line never wraps.
    const runner = pages[1].querySelector<HTMLElement>('[data-resume-runner]')!;
    await expect(runner).toHaveTextContent(/Justin Girard · Product Designer.*617-470-7879.*hello@girardjustin\.com/);
    await expect(runner).not.toHaveTextContent(/linkedin|Everett/);
    // Each side of it (name and title; phone and email) sits on a single line.
    for (const side of runner.children) {
      const lines = document.createRange();
      lines.selectNodeContents(side);
      await expect(new Set([...lines.getClientRects()].filter((rect) => rect.width > 0).map((rect) => Math.round(rect.top))).size).toBe(1);
    }
    // As it prints: no marks, and no mark's markup left in the words.
    await expect(canvasElement.querySelectorAll('mark')).toHaveLength(0);
    await expect(canvasElement.textContent).not.toContain('[[');
    // Nimbus links to its two hosted design systems, as live text links under its company line. Found by its role:
    // since Rev 35 the first role is Self-employed, with its own client links.
    const nimbus = [...canvasElement.querySelectorAll<HTMLElement>('article')].find((role) => role.querySelector('h3')?.textContent?.includes('Nimbus'))!;
    const links = [...nimbus.querySelectorAll<HTMLAnchorElement>('[data-role-links] a')];
    await expect(links.map((link) => link.textContent)).toEqual(['Product design system', 'Blog design system']);
    for (const link of links) await expect(link.href).toMatch(/^https:\/\/girardjustin1\.github\.io\//);
    // His phone number is on the public pages at his request (Dec 4 2026), with "Everett, MA · Remote" (Dec 5 2026).
    await expect(reach).toHaveTextContent(/Everett, MA · Remote.*617-470-7879/);
  },
});

/** Every kind lit: each has a tint and its own style of underline, so they can be told apart without colour. */
export const EveryKindLit = meta.story({
  args: { marks: MARK_KINDS },
  play: async ({ canvasElement }) => {
    await pagesOf(canvasElement);
    const lines = new Set<string>();
    for (const kind of MARK_KINDS) {
      const mark = canvasElement.querySelector<HTMLElement>(`mark[data-mark="${kind}"]`)!;
      await expect(mark).not.toBeNull();
      lines.add(getComputedStyle(mark).textDecorationStyle);
    }
    await expect(lines.size).toBe(5);
    // The marks do not move a line: still two pages.
    await expect(canvasElement.querySelectorAll('.resume-page')).toHaveLength(2);
  },
});

/** Only the numbers. */
export const NumbersOnly = meta.story({
  args: { marks: ['metric'] },
  play: async ({ canvasElement }) => {
    await pagesOf(canvasElement);
    const marks = [...canvasElement.querySelectorAll<HTMLElement>('mark')];
    await expect(marks.length).toBeGreaterThan(10);
    await expect(marks.every((mark) => mark.dataset.mark === 'metric')).toBe(true);
    // Many are figures; small counts are written as words ("three booking flows"), which is the house style.
    await expect(marks.filter((mark) => /\d/.test(mark.textContent ?? '')).length).toBeGreaterThanOrEqual(10);
  },
});

/**
 * Bullets with no marks of their own (placeholder words) are marked by rule: the first word is the
 * action, counts and shares are numbers, the given terms are skills, and what stands before " by "
 * is the result.
 */
export const MarkedByRule = meta.story({
  args: {
    data: { ...SAMPLE_RESUME, experience: [{ company: 'Company Name', title: 'Job Title', start: 'Jan 2020', end: 'Present', location: 'City, ST', bullets: ['Cut onboarding time 30% by redesigning the training plan with project managers in Figma and React 19.'] }] },
    contacts: [{ label: 'City, ST' }, { label: 'example.com' }],
    skillLines: [],
    titles: undefined,
    marks: MARK_KINDS,
    terms: { tools: ['Figma', 'React 19', 'React'], soft: ['with project managers'] },
  },
  play: async ({ canvasElement }) => {
    await pagesOf(canvasElement);
    const of = (kind: string) => [...canvasElement.querySelectorAll(`mark[data-mark="${kind}"]`)].map((mark) => mark.textContent);
    await expect(of('action')).toEqual(['Cut']);
    await expect(of('metric')).toEqual(['30%']);
    await expect(of('tool')).toEqual(['Figma', 'React 19']);
    await expect(of('soft')).toEqual(['with project managers']);
    await expect(of('win').join('')).toBe(' onboarding time ');
  },
});

/**
 * A tailored resume can carry projects: a plain "Projects" heading after the experience (in reading order, for
 * screening software), each project set like a role, with no title needed. The live resume has none, so it never
 * shows this section. Placeholder content only.
 */
export const WithProjects = meta.story({
  args: {
    data: {
      ...SAMPLE_RESUME,
      experience: [{ company: 'Company Name', title: 'Job Title', start: 'Jan 2020', end: 'Present', location: 'City, ST', bullets: ['Placeholder bullet for a role.'] }],
      projects: [{ company: 'Project Name', title: '', start: '2025', end: '', about: 'Placeholder line on what the project is.', bullets: ['Placeholder bullet for a project.'] }],
    },
    contacts: [{ label: 'City, ST' }],
    skillLines: [],
    titles: undefined,
  },
  play: async ({ canvasElement }) => {
    await pagesOf(canvasElement);
    const headings = [...canvasElement.querySelectorAll('h2')].map((h) => h.textContent?.trim());
    await expect(headings.indexOf('Projects')).toBeGreaterThan(headings.indexOf('Work Experience'));
    await expect([...canvasElement.querySelectorAll('h3')].map((h) => h.textContent)).toContain('Project Name');
  },
});

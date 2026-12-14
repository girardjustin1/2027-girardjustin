import { expect, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { JUSTIN_EXPERIENCE_NOTE, JUSTIN_MORE_ROLES, JUSTIN_TOP_SKILLS, JUSTIN_HELD_BULLETS, JUSTIN_RESUME_FILE, JUSTIN_RESUME_PAGE, JUSTIN_RESUME_SHEETS, JUSTIN_SHEET_CONTACTS, JUSTIN_SHEET_TITLES, JUSTIN_SKILL_LINES } from '@/content/justin-resume-sheets';

import { ResumeAvatar } from './resume-sheets';
import { ResumeTool } from './resume-tool';

/**
 * Justin's own working view of the resume, for tuning it with the Resume and Copywriter agents (at
 * `#/resume/tool`, an address nothing on the site links to). The pages
 * with five switches that light up what each bullet is made of, then what the highlights leave bare:
 * bullets with no result or no number, bullets held off the page, and where the words are kept.
 */
const meta = preview.meta({
  title: 'Tools/Resume Tool',
  component: ResumeTool,
  parameters: { layout: 'fullscreen' },
  args: {
    data: JUSTIN_RESUME_SHEETS,
    contacts: JUSTIN_SHEET_CONTACTS,
    skillLines: JUSTIN_SKILL_LINES,
    titles: JUSTIN_SHEET_TITLES,
    mark: <ResumeAvatar />,
    experienceNote: JUSTIN_EXPERIENCE_NOTE, moreRoles: JUSTIN_MORE_ROLES, topSkills: JUSTIN_TOP_SKILLS,
    download: { label: JUSTIN_RESUME_PAGE.download, ...JUSTIN_RESUME_FILE },
    highlight: JUSTIN_RESUME_PAGE.highlight,
    held: JUSTIN_HELD_BULLETS,
    heldNote: "These name people, investors or all of an agency's clients.",
    sources: [{ label: 'Two-page cut and marks', path: 'Resume-Master/resume-two-page-2026-12-03.md' }],
  },
  decorators: [
    (Story) => (
      <div className="bg-background px-[5vw] py-10">
        <Story />
      </div>
    ),
  ],
});

/** The tool as Justin opens it: nothing lit, counts on the switches, and the lists underneath. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement, args, userEvent }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('.resume-page')).toHaveLength(2), { timeout: 5000 });
    await expect(canvas.getByRole('heading', { level: 2, name: 'Resume tool' })).toBeVisible();
    const switches = within(canvas.getByRole('group', { name: 'Highlight' })).getAllByRole('button');
    await expect(switches).toHaveLength(5);
    for (const button of switches) await expect(Number(button.querySelector('[data-mark-count]')!.textContent)).toBeGreaterThan(0);
    // Every bullet listed as bare is on the pages, and says what it lacks.
    const gaps = [...canvasElement.querySelectorAll<HTMLElement>('[data-gap]')];
    await expect(gaps.length).toBeGreaterThan(0);
    const onThePages = args.data.experience.flatMap((role) => role.bullets).length;
    await expect(gaps.length).toBeLessThan(onThePages);
    for (const gap of gaps) await expect(gap.textContent).toMatch(/No (results|numbers)/);
    // Bullets held off the page are listed, and are not on the pages.
    const held = [...canvasElement.querySelectorAll<HTMLElement>('[data-held]')];
    await expect(held).toHaveLength(args.held!.length);
    const pages = [...canvasElement.querySelectorAll('.resume-page')].map((page) => page.textContent).join(' ');
    for (const row of args.held!) await expect(pages).not.toContain(row.text.slice(0, 60));
    // A switch works here as on the preview.
    await userEvent.click(switches[4]);
    await expect(canvasElement.querySelectorAll('mark[data-mark="win"]').length).toBeGreaterThan(10);
  },
});

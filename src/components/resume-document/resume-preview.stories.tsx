import { expect, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { JUSTIN_EXPERIENCE_NOTE, JUSTIN_MORE_ROLES, JUSTIN_TOP_SKILLS, JUSTIN_RESUME_FILE, JUSTIN_RESUME_PAGE, JUSTIN_RESUME_SHEETS, JUSTIN_SHEET_CONTACTS, JUSTIN_SHEET_TITLES, JUSTIN_SKILL_LINES } from '@/content/justin-resume-sheets';

import { ResumePreview } from './resume-preview';
import { ResumeAvatar } from './resume-sheets';

/**
 * The resume's pages filling the width they are given, with a link that downloads the file: what a
 * visitor sees in the site's Resume overlay (`#/showcase/resume`), where it is 90% of the window
 * wide. Given `highlight` it also has the five switches of Justin's own tool (see Resume Tool).
 */
const meta = preview.meta({
  title: 'Shared Parts/Resume Preview',
  component: ResumePreview,
  parameters: { layout: 'fullscreen' },
  args: {
    data: JUSTIN_RESUME_SHEETS,
    contacts: JUSTIN_SHEET_CONTACTS,
    skillLines: JUSTIN_SKILL_LINES,
    titles: JUSTIN_SHEET_TITLES,
    mark: <ResumeAvatar />,
    experienceNote: JUSTIN_EXPERIENCE_NOTE, moreRoles: JUSTIN_MORE_ROLES, topSkills: JUSTIN_TOP_SKILLS,
    download: { label: JUSTIN_RESUME_PAGE.download, ...JUSTIN_RESUME_FILE },
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-[90vw] bg-background py-10">
        <Story />
      </div>
    ),
  ],
});

const pagesIn = async (root: HTMLElement) => {
  await waitFor(() => expect(root.querySelectorAll('.resume-page').length).toBeGreaterThan(0), { timeout: 5000 });
  return [...root.querySelectorAll<HTMLElement>('.resume-page')];
};

/** For a visitor: the two pages across the width, and the download link. No heading, no switches. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const pages = await pagesIn(canvasElement);
    await expect(pages).toHaveLength(2);
    await expect(canvasElement.querySelector('[data-resume-preview]')).not.toHaveAttribute('data-over');
    await expect(canvas.queryAllByRole('button')).toHaveLength(0);
    await expect(canvas.queryByRole('heading', { level: 2, name: 'Resume' })).toBeNull();
    const link = canvas.getByRole('link', { name: 'Download PDF' });
    await expect(link).toHaveAttribute('href', expect.stringContaining('Justin-Girard-Resume.pdf'));
    await expect(link).toHaveAttribute('download', 'Justin-Girard-Resume.pdf');
    // Side by side where there is room, and together they fill the width.
    const room = canvasElement.querySelector<HTMLElement>('[data-resume-preview]')!.getBoundingClientRect();
    if (room.width >= 1040) {
      await waitFor(() => expect(Math.abs(pages[0].getBoundingClientRect().top - pages[1].getBoundingClientRect().top)).toBeLessThan(1));
      await expect(Math.abs(pages[1].getBoundingClientRect().right - room.right)).toBeLessThan(2);
      await expect(Math.abs(pages[0].getBoundingClientRect().left - room.left)).toBeLessThan(2);
    }
  },
});

/** In a narrow place the pages stand one under the other, each the full width. */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const pages = await pagesIn(canvasElement);
    await expect(pages).toHaveLength(2);
    await waitFor(() => expect(pages[1].getBoundingClientRect().top).toBeGreaterThan(pages[0].getBoundingClientRect().bottom));
    await expect(pages[0].getBoundingClientRect().width).toBeLessThan(400);
  },
});

/**
 * As the site's Resume overlay shows it (Justin, Dec 3 2026): one page under the other at any width,
 * no larger than 1.25 times life, and "Download PDF" as a large button pinned to the bottom of the
 * screen while the pages scroll under it. Scroll the frame to see it stay put.
 */
export const Stacked = meta.story({
  args: { stacked: true, dock: true },
  decorators: [
    (Story) => (
      <div className="h-svh overflow-y-auto">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, canvasElement }) => {
    const pages = await pagesIn(canvasElement);
    await expect(pages).toHaveLength(2);
    await waitFor(() => expect(pages[1].getBoundingClientRect().top).toBeGreaterThan(pages[0].getBoundingClientRect().bottom));
    await expect(pages[0].getBoundingClientRect().width).toBeLessThanOrEqual(816 * 1.25 + 1);
    // One link only, in the dock, pinned to the bottom of the scrolling frame.
    const link = canvas.getByRole('link', { name: 'Download PDF' });
    await expect(link).toHaveAttribute('download', 'Justin-Girard-Resume.pdf');
    const dock = canvasElement.querySelector<HTMLElement>('[data-resume-dock]')!;
    await expect(dock).toContainElement(link);
    await expect(getComputedStyle(dock).position).toBe('sticky');
    const frame = canvasElement.querySelector<HTMLElement>('.overflow-y-auto')!.getBoundingClientRect();
    await waitFor(() => expect(Math.abs(dock.getBoundingClientRect().bottom - frame.bottom)).toBeLessThan(2));
  },
});

/**
 * With a heading and the switches (as in Justin's tool): a switch lights up its kind on the pages
 * and says how many stretches of it there are; switching it off puts the pages back as they print.
 */
export const WithSwitches = meta.story({
  args: { title: JUSTIN_RESUME_PAGE.title, text: JUSTIN_RESUME_PAGE.text, highlight: JUSTIN_RESUME_PAGE.highlight },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await pagesIn(canvasElement);
    await expect(canvas.getByRole('heading', { level: 2, name: 'Resume' })).toBeVisible();
    const row = within(canvas.getByRole('group', { name: 'Highlight' }));
    const switches = row.getAllByRole('button');
    await expect(switches.map((button) => button.textContent?.replace(/^Aa|\d+$/g, ''))).toEqual(['Actions', 'Hard skills', 'Soft skills', 'Numbers', 'Results']);
    for (const button of switches) await expect(button).toHaveAttribute('aria-pressed', 'false');
    await expect(canvasElement.querySelectorAll('mark')).toHaveLength(0);
    const numbers = row.getByRole('button', { name: /Numbers/ });
    await userEvent.click(numbers);
    await expect(numbers).toHaveAttribute('aria-pressed', 'true');
    const lit = canvasElement.querySelectorAll('mark[data-mark="metric"]');
    await expect(lit.length).toBeGreaterThan(10);
    await expect(numbers.querySelector('[data-mark-count]')).toHaveTextContent(String(lit.length));
    await userEvent.click(numbers);
    await expect(canvasElement.querySelectorAll('mark')).toHaveLength(0);
  },
});

/** A resume that takes more pages than it may is flagged (`data-over`), for whoever is tuning it. */
export const TooLong = meta.story({
  args: { maxPages: 1 },
  play: async ({ canvasElement }) => {
    await pagesIn(canvasElement);
    await waitFor(() => expect(canvasElement.querySelector('[data-resume-preview]')).toHaveAttribute('data-over'));
  },
});

/** Draft for Justin (Dec 14 2026): Revision 44 with the shorter summary ending, option B. The site shows option A. */
export const Revision44SummaryB = meta.story({
  name: 'Revision 44, summary option B',
  args: {
    data: {
      ...JUSTIN_RESUME_SHEETS,
      summary: JUSTIN_RESUME_SHEETS.summary?.replace(
        'Runs usability testing and works with AI agents in Claude Code, pairing building agents with review agents that check each other, and reviews every screen himself before anyone sees it.',
        'Runs usability testing and pairs building agents with review agents in Claude Code, reviewing every screen himself before anyone sees it.',
      ),
    },
  },
});

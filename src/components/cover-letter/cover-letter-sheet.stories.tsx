import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { ResumeAvatar } from '@/components/resume-document/resume-sheets';

import { CoverLetterSheet } from './cover-letter-sheet';
import { checkLetter, letterDate } from './letter-check';
import { DEMO_CONTACTS, DEMO_LETTER, DEMO_PLAN, DEMO_RESUME } from './letter-fixtures';

const demo = checkLetter(DEMO_LETTER, DEMO_PLAN, DEMO_RESUME);

/**
 * A cover letter as one US Letter page, set like the resume it goes out with: the same header (the
 * avatar, the name with the title in grey, the ways to reach him on one line), margins and type,
 * the template's heading, the letter, and the date at the foot. It prints as one sheet
 * (`.resume-page`). The letter here is made up: the Storybook is public.
 */
const meta = preview.meta({
  component: CoverLetterSheet,
  parameters: { layout: 'fullscreen' },
  args: {
    name: 'Jane Doe',
    headline: 'Product Designer, Bookings',
    contacts: DEMO_CONTACTS,
    mark: <ResumeAvatar />,
    body: demo.body,
    date: letterDate(DEMO_LETTER),
    labels: DEMO_PLAN.parts!.qualities!.map((quality) => quality.skill),
  },
  decorators: [
    (Story) => (
      <div className="bg-neutral-200 py-10">
        <Story />
      </div>
    ),
  ],
});

/** The letter as it prints: no highlights, the qualities' labels in bold, the date at the foot. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('region', { name: 'Cover letter' })).toHaveAttribute('data-fits', 'true');
    await expect(canvas.getByText('Shipping with engineering.')).toBeVisible();
    await expect(canvasElement.querySelector('[data-letter-date]')).toHaveTextContent('March 2027');
    await expect(canvasElement.querySelectorAll('mark').length).toBe(0);
  },
});

/** Every part of the template lit, each with its own tint and underline. */
export const EveryPartLit = meta.story({
  args: { spans: demo.spans, marks: ['company', 'title', 'passion', 'prevCompany', 'skill', 'quality', 'experience', 'context', 'action', 'impact', 'number'] },
  play: async ({ canvasElement }) => {
    for (const part of ['company', 'passion', 'prevCompany', 'skill', 'quality', 'impact', 'number']) await expect(canvasElement.querySelector(`mark[data-letter-mark="${part}"]`)).not.toBeNull();
  },
});

/** A letter too long for its page: the sheet says so (the note never prints). */
export const RunsPastOnePage = meta.story({
  args: { body: `${demo.body}\n\n${demo.body}` },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Cover letter' })).toHaveAttribute('data-fits', 'false');
    await expect(canvas.getByText('Runs past one page')).toBeVisible();
  },
});

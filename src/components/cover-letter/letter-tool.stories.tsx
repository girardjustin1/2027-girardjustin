import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { ResumeAvatar } from '@/components/resume-document/resume-sheets';

import { DEMO_CONTACTS, DEMO_LETTER, DEMO_PLAN, DEMO_POSTING, DEMO_RESUME } from './letter-fixtures';
import { LetterTool } from './letter-tool';

/**
 * Justin's working view of one cover letter, beside the resume tool in his application archive: the
 * letter on its page, set as the resume is, with switches that light up each part of the template
 * he bought; the template slot by slot; the checks (length, contact details, the parts, every figure
 * and name against the resume, banned words, one speed claim); and what the template recommends
 * beside what the letter chose. Every letter here is made up: the Storybook is public.
 */
const meta = preview.meta({
  component: LetterTool,
  parameters: { layout: 'fullscreen' },
  args: {
    letter: DEMO_LETTER,
    plan: DEMO_PLAN,
    resume: DEMO_RESUME,
    posting: DEMO_POSTING,
    sheet: { name: 'Jane Doe', contacts: DEMO_CONTACTS, mark: <ResumeAvatar /> },
  },
  decorators: [
    (Story) => (
      <div className="bg-background px-[5vw] py-10">
        <Story />
      </div>
    ),
  ],
});

/** A letter that meets the template and agrees with its resume: every check passes. Lighting a part shows where it sits. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(canvas.getByRole('heading', { name: /Checks \(all pass\)/ })).toBeVisible();
    await expect(canvasElement.querySelectorAll('mark[data-letter-mark]').length).toBe(0);
    const impact = canvas.getByRole('button', { name: /Impact/ });
    await userEvent.click(impact);
    await expect(impact).toHaveAttribute('aria-pressed', 'true');
    await expect(canvasElement.querySelectorAll('mark[data-letter-mark="impact"]').length).toBeGreaterThan(0);
    await expect(canvasElement.querySelectorAll('[data-slot][data-filled="false"]').length).toBe(0);
    await expect(canvas.getByRole('heading', { name: "Why it's written this way" })).toBeVisible();
    await expect(canvasElement.querySelectorAll('[data-decision]').length).toBe(2);
  },
});

/** A figure the resume doesn't hold, a company it doesn't list, and a banned word: the checks say which. */
export const OffTheResume = meta.story({
  args: {
    letter: DEMO_LETTER.replace('twelve engineers', 'twenty engineers').replace('I prototype them in code', 'I prototype them seamlessly in code').replace('Acme Ticketing and Globex', 'Initech, Acme Ticketing and Globex'),
  },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-check="numbers"]')).toHaveAttribute('data-state', 'fail');
    await expect(canvasElement.querySelector('[data-check="banned"]')).toHaveAttribute('data-state', 'fail');
    await expect(canvasElement.querySelector('[data-check="names"]')).toHaveAttribute('data-state', 'warn');
    await expect(canvasElement.querySelector('[data-check="stale"]')).toHaveAttribute('data-state', 'warn');
    await expect(canvasElement.querySelector('[data-claim="missing"]')).toHaveTextContent(/twenty|Initech/);
  },
});

/** No plan yet: the template's slots stand empty, and the figures, names and rules are still checked. */
export const NoPlan = meta.story({
  args: { plan: null },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvasElement.querySelector('[data-check="plan"]')).toHaveAttribute('data-state', 'warn');
    await expect(canvas.getAllByText('Empty').length).toBeGreaterThan(5);
    await expect(canvasElement.querySelector('[data-check="numbers"]')).toHaveAttribute('data-state', 'pass');
  },
});

/** No resume to check against: figures and names are listed but not judged. */
export const NoResume = meta.story({
  args: { resume: null },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-check="resume"]')).toHaveAttribute('data-state', 'warn');
    await expect(canvasElement.querySelector('[data-check="numbers"]')).toBeNull();
  },
});

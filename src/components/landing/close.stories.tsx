import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING } from '@/content/landing';

import { FaqList } from './faq-list';

/** Questions recruiters and design managers ask, with answers from the GJ Resume Agent (layout reference: cuberto.com). */
const meta = preview.meta({
  title: 'Landing Page/FAQ',
  component: FaqList,
  parameters: { layout: 'fullscreen' },
  args: LANDING.faq,
  decorators: [
    (Story) => (
      <div className="dark min-h-svh bg-background font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** Eight questions, all closed, under a centred title, in a column in the middle of the page. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getAllByRole('button', { expanded: false })).toHaveLength(8);
    const title = canvas.getByRole('heading', { level: 2, name: 'Questions and Answers' });
    await expect(getComputedStyle(title).textAlign).toBe('center');
    // The list is as far from the left edge as from the right.
    const list = canvasElement.querySelector('ul')!.getBoundingClientRect();
    await expect(Math.abs(list.left - (canvasElement.getBoundingClientRect().right - list.right))).toBeLessThan(2);
    await expect(title.getBoundingClientRect().bottom).toBeLessThanOrEqual(list.top);
  },
});

/**
 * The row under the pointer takes a faint grey wash (the grey of the round buttons at the foot of
 * the page). A test cannot put a real pointer on the row, so this checks only that the row carries
 * the rule for it and is clear at rest; move the pointer over a row here to see it.
 */
export const RowUnderThePointer = meta.story({
  play: async ({ canvas }) => {
    const row = canvas.getByRole('button', { name: 'Do you design in code?' }).closest('li')!;
    await expect(row).toHaveClass('hover:bg-foreground/10');
    await expect(getComputedStyle(row).backgroundColor).toBe('rgba(0, 0, 0, 0)');
  },
});

/** One button under the title opens every answer; once all are open it reads "Collapse all" and closes them. */
export const ExpandAndCollapseAll = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('The questions I get asked most. Sadly, none of them are about my golf game.')).toBeVisible();
    const all = canvas.getByRole('button', { name: 'Expand all' });
    await userEvent.click(all);
    await expect(canvas.getAllByRole('button', { expanded: true })).toHaveLength(8);
    await expect(all).toHaveTextContent('Collapse all');
    // Closing one answer by hand turns the button back into "Expand all".
    await userEvent.click(canvas.getByRole('button', { name: 'Do you design in code?' }));
    await expect(all).toHaveTextContent('Expand all');
    await userEvent.click(all);
    await expect(all).toHaveTextContent('Collapse all');
    await userEvent.click(all);
    await expect(canvas.getAllByRole('button', { expanded: false })).toHaveLength(8);
  },
});

/** A question opens its answer; opening another leaves the first open. */
export const OpenAnAnswer = meta.story({
  play: async ({ canvas, userEvent }) => {
    const role = canvas.getByRole('button', { name: 'What kind of role are you looking for?' });
    await userEvent.click(role);
    await expect(role).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(canvas.getByText(/A full-time product design or design systems role, remote/)).toBeVisible());
    await userEvent.click(canvas.getByRole('button', { name: 'Do you design in code?' }));
    await expect(canvas.getAllByRole('button', { expanded: true })).toHaveLength(2);
  },
});

/** On the light page, for comparison. */
export const OnLight = meta.story({
  decorators: [
    (Story) => (
      <div className="bg-background font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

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

/** Eight questions, all closed. */
export const Default = meta.story({
  play: async ({ canvas }) => {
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

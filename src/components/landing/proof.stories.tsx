import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING } from '@/content/landing';

import { LogoGrid } from './logo-grid';

/** Twelve logos, four across in three rows, held back until hovered (layout reference: cuberto.com). */
const meta = preview.meta({
  title: 'Landing Page/Logo Grid',
  component: LogoGrid,
  parameters: { layout: 'fullscreen' },
  args: LANDING.logos,
  decorators: [
    (Story) => (
      <div className="bg-background font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** Justin's twelve: nine companies he worked for directly, then Korn Ferry, WebMD and Scholastic. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    const logos = canvas.getAllByRole('img');
    await expect(logos).toHaveLength(12);
    await waitFor(() => expect(logos[0].getBoundingClientRect().width).toBeGreaterThan(0));
    // Four across: the fifth logo starts the second row.
    await expect(logos[3].getBoundingClientRect().top).toBe(logos[0].getBoundingClientRect().top);
    await expect(logos[4].getBoundingClientRect().top).toBeGreaterThan(logos[0].getBoundingClientRect().bottom);
  },
});

/** Dark theme. */
export const Dark = meta.story({ globals: { theme: 'dark' } });

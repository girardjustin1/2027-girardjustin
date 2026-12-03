import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING } from '@/content/landing';

import { WhyGrid } from './why-grid';

/** "Why Justin": a label and a paragraph, then one figure card and four statements (layout reference: cuberto.com). */
const meta = preview.meta({
  title: 'Landing Page/Why Grid',
  component: WhyGrid,
  parameters: { layout: 'fullscreen' },
  args: LANDING.why,
  decorators: [
    (Story) => (
      <div className="bg-background font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** Three cards, then two. The only number on the page is "20 years in technology". */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Why Justin' })).toBeVisible();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(5);
    await expect(canvas.getByText('20')).toBeVisible();
    await expect(canvas.getByText('I prototype in code, with AI assistance')).toBeVisible();
  },
});

/** Dark theme. */
export const Dark = meta.story({ globals: { theme: 'dark' } });

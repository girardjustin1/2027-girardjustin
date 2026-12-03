import { expect, waitFor } from 'storybook/test';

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

/** Three cards, then two. On screen from the start, so it arrives at once. The only number on the page is "20 years in technology". */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('heading', { name: 'Why Justin' })).toBeInTheDocument();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(5);
    await waitFor(() => expect(canvasElement.querySelector('section')).toHaveAttribute('data-in'));
    // The figure counts up to its value; the paragraph keeps its words and spaces.
    const figure = canvasElement.querySelector('[aria-hidden="true"].tabular-nums')!;
    await waitFor(() => expect(figure).toHaveTextContent(/^20$/), { timeout: 4000 });
    await expect(canvasElement.querySelector('section p')).toHaveTextContent(LANDING.why.text);
    await waitFor(() => expect(canvas.getByText('I prototype in code, with AI assistance')).toBeVisible(), { timeout: 4000 });
  },
});

/**
 * Below the fold it waits: the cards are unseen and the figure reads 0. Scrolled into view, the rule
 * draws, the words and cards rise in turn and the figure counts up to 20.
 */
export const ArrivesOnScroll = meta.story({
  decorators: [
    (Story) => (
      <>
        <p className="m-0 flex h-[130svh] items-end justify-center pb-10 text-sm text-muted-foreground">Scroll down</p>
        <Story />
        <div className="h-[40svh]" />
      </>
    ),
  ],
  play: async ({ canvas, canvasElement }) => {
    const section = canvasElement.querySelector('section')!;
    const cards = canvas.getAllByRole('listitem');
    const figure = canvasElement.querySelector('[aria-hidden="true"].tabular-nums')!;
    await expect(section).not.toHaveAttribute('data-in');
    await expect(getComputedStyle(cards[0]).opacity).toBe('0');
    await expect(figure).toHaveTextContent(/^0$/);
    section.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(section).toHaveAttribute('data-in'));
    await waitFor(() => expect(getComputedStyle(cards[4]).opacity).toBe('1'), { timeout: 4000 });
    await waitFor(() => expect(figure).toHaveTextContent(/^20$/), { timeout: 4000 });
  },
});

/** Dark theme. */
export const Dark = meta.story({ globals: { theme: 'dark' } });

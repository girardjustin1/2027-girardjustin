import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING_QUOTES } from '@/content/landing';

import { QuotePile } from './quote-pile';

const turn = (card: Element) => {
  const m = new DOMMatrixReadOnly(getComputedStyle(card).transform);
  return Math.abs(Math.atan2(m.b, m.a));
};

/**
 * Client quotes (layout reference: cuberto.com). The cards arrive as a loose, tilted pile and slide
 * apart into rows as the page scrolls. The quotes here are PLACEHOLDERS: Justin has real ones to
 * send, and none may be written for him.
 */
const meta = preview.meta({
  title: 'Landing Page/Quote Pile',
  component: QuotePile,
  parameters: { layout: 'fullscreen' },
  args: LANDING_QUOTES,
  decorators: [
    (Story) => (
      <div className="bg-background font-sans text-foreground">
        <p className="m-0 flex h-[110svh] items-end justify-center pb-10 text-sm text-muted-foreground">Scroll down</p>
        <Story />
        <div className="h-[80svh]" />
      </div>
    ),
  ],
});

/** Just entering the window, the cards are piled and tilted. */
export const Piled = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Placeholders: real client quotes to come')).toBeInTheDocument();
    const cards = canvas.getAllByRole('listitem');
    await expect(cards).toHaveLength(5);
    cards[0].closest('ul')!.scrollIntoView({ block: 'end' });
    window.scrollBy(0, -cards[0].closest('ul')!.clientHeight + 40);
    await waitFor(() => expect(turn(cards[0])).toBeGreaterThan(0.05));
  },
});

/** Scrolled up the window, they have slid apart and straightened into rows of three. */
export const Spread = meta.story({
  play: async ({ canvas }) => {
    const cards = canvas.getAllByRole('listitem');
    cards[0].closest('ul')!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(turn(cards[0])).toBeLessThan(0.001));
    await expect(cards[2].getBoundingClientRect().top).toBe(cards[0].getBoundingClientRect().top);
    await expect(cards[3].getBoundingClientRect().top).toBeGreaterThan(cards[0].getBoundingClientRect().top);
  },
});

import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { HOME_DRAFT } from '@/content/home-draft';

import { CoverRow } from './cover-row';

const ITEMS = HOME_DRAFT.work!.items;

/**
 * Tall round project cards in rows of four, each a link. The hovered card grows wide while the others
 * in its row narrow; its name sits on a pill. The same cards as the Showcase covers, for use in a normal page.
 */
const meta = preview.meta({
  title: 'Shared Parts/Cover Row',
  component: CoverRow,
  parameters: { layout: 'fullscreen' },
  args: { label: 'Selected work', items: ITEMS, perRow: 4 },
  decorators: [
    (Story) => (
      <div className="bg-background px-[clamp(20px,5vw,80px)] py-16 text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** Seven cards sit as four and three; the short row is centred under the full one. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    const cards = canvas.getAllByRole('link');
    await expect(cards).toHaveLength(7);
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    const box = (i: number) => cards[i].getBoundingClientRect();
    await expect(box(3).top).toBe(box(0).top);
    await expect(box(4).top).toBeGreaterThan(box(0).bottom);
    // The short row is centred under the full one.
    await expect(Math.abs((box(4).left + box(6).right) / 2 - (box(0).left + box(3).right) / 2)).toBeLessThan(1);
    await expect(box(4).left).toBeGreaterThan(box(0).left + 20);
  },
});

/** A card in the short row grows too, and only its own row makes room. */
export const ShortRowGrows = meta.story({
  play: async ({ canvas, userEvent }) => {
    const cards = canvas.getAllByRole('link');
    await waitFor(() => expect(cards[5].getBoundingClientRect().width).toBeGreaterThan(0));
    const before = cards.map((card) => card.getBoundingClientRect().width);
    await userEvent.hover(cards[5]);
    await waitFor(() => expect(cards[5].getBoundingClientRect().width).toBeGreaterThan(before[5] * 1.4), { timeout: 3000 });
    await expect(cards[4].getBoundingClientRect().width).toBeLessThan(before[4] * 0.9);
    await expect(Math.abs(cards[0].getBoundingClientRect().width - before[0])).toBeLessThan(1);
  },
});

/** Four projects fill one row exactly. */
export const FourProjects = meta.story({
  args: { items: ITEMS.slice(0, 4) },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('link')).toHaveLength(4);
  },
});

/** Reached with the keyboard, a card grows the same way and shows its pill. */
export const KeyboardFocus = meta.story({
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getAllByRole('link')[0];
    await waitFor(() => expect(first.getBoundingClientRect().width).toBeGreaterThan(0));
    const before = first.getBoundingClientRect().width;
    await userEvent.tab();
    await expect(first).toHaveFocus();
    await waitFor(() => expect(first.getBoundingClientRect().width).toBeGreaterThan(before * 2), { timeout: 3000 });
  },
});

/** Three per row, for a narrower column. */
export const ThreePerRow = meta.story({ args: { perRow: 3 } });

/** Phone width (390px): two per row; no growing, the pill shows on touch. */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
});

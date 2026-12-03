import { expect, fireEvent, waitFor } from 'storybook/test';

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
    // The row reads where the pointer is, so the pointer goes to the middle of the card.
    const box = cards[5].getBoundingClientRect();
    await userEvent.pointer({ target: cards[5], coords: { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 } });
    await waitFor(() => expect(cards[5].getBoundingClientRect().width).toBeGreaterThan(before[5] * 1.4), { timeout: 3000 });
    await expect(cards[4].getBoundingClientRect().width).toBeLessThan(before[4] * 0.9);
    await expect(Math.abs(cards[0].getBoundingClientRect().width - before[0])).toBeLessThan(1);
  },
});

/**
 * The gaps between the cards belong to the nearest card: the list itself asks the cursor follower
 * for its arrow (so the arrow keeps one size across the row), the pointer resting in a gap holds
 * that card wide, and a click there opens it.
 */
export const GapsBelongToTheNearestCard = meta.story({
  play: async ({ canvas, userEvent }) => {
    const list = canvas.getByRole('list', { name: 'Selected work' });
    const cards = canvas.getAllByRole('link');
    await waitFor(() => expect(cards[1].getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(list).toHaveAttribute('data-cursor', 'arrow');
    const before = cards[1].getBoundingClientRect().width;
    // A point in the gap between the second and third cards, nearer the second.
    const gapAt = () => {
      const second = cards[1].getBoundingClientRect();
      const third = cards[2].getBoundingClientRect();
      return { clientX: second.right + (third.left - second.right) * 0.25, clientY: second.top + second.height / 2 };
    };
    await expect(document.elementFromPoint(gapAt().clientX, gapAt().clientY)).toBe(list);
    await userEvent.pointer({ target: list, coords: gapAt() });
    await waitFor(() => expect(cards[1].getBoundingClientRect().width).toBeGreaterThan(before * 1.4), { timeout: 3000 });
    // A click in the gap goes to the nearest card's link. The story only notes it, and stays put.
    let opened: string | null = null;
    const note = (event: MouseEvent) => {
      opened = (event.currentTarget as HTMLAnchorElement).getAttribute('href');
      event.preventDefault();
    };
    cards.forEach((card) => card.addEventListener('click', note));
    await userEvent.pointer({ keys: '[MouseLeft]', target: list, coords: gapAt() });
    cards.forEach((card) => card.removeEventListener('click', note));
    await expect(opened).toBe(cards[1].getAttribute('href'));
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
    // A window that is not the focused one (a test run in a background tab) gets no focus event from
    // the browser: send the one it left out.
    if (!document.hasFocus()) await fireEvent.focusIn(first);
    await waitFor(() => expect(first.getBoundingClientRect().width).toBeGreaterThan(before * 2), { timeout: 3000 });
    await waitFor(() => expect(canvas.getByText(ITEMS[0].name).parentElement).toHaveStyle({ opacity: '1' }));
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

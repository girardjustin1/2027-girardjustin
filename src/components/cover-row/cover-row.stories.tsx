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

/**
 * With `grownOnArrival`, that card is shown grown the first time the row comes into view, to show
 * that the cards answer the pointer; a pointer on the row then takes over.
 */
export const GrownOnArrival = meta.story({
  args: { grownOnArrival: 0 },
  decorators: [
    (Story) => (
      <div>
        <div className="h-[120vh]" />
        <Story />
        <div className="h-[40vh]" />
      </div>
    ),
  ],
  play: async ({ canvas, userEvent }) => {
    const list = canvas.getByRole('list', { name: 'Selected work' });
    const cards = canvas.getAllByRole('link');
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    const before = cards.map((card) => card.getBoundingClientRect().width);
    list.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(before[0] * 2), { timeout: 4000 });
    await expect(cards[1].getBoundingClientRect().width).toBeLessThan(before[1] * 0.9);
    // A pointer on another card takes over.
    const box = cards[2].getBoundingClientRect();
    await userEvent.pointer({ target: cards[2], coords: { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 } });
    await waitFor(() => expect(cards[2].getBoundingClientRect().width).toBeGreaterThan(before[2] * 1.4), { timeout: 4000 });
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
    await waitFor(() => expect(canvas.getByText(ITEMS[0].name).parentElement).toHaveStyle({ opacity: '1' }));
  },
});

/** With `action`, the grown card's pill carries a small dark button beside the name; the other cards do not. */
export const WithViewProject = meta.story({
  args: { action: 'View Project' },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const cards = canvas.getAllByRole('link');
    await waitFor(() => expect(cards[1].getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(canvasElement.querySelector('[data-cover-action]')).toBeNull();
    const box = cards[1].getBoundingClientRect();
    await userEvent.pointer({ target: cards[1], coords: { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 } });
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-cover-action]')).toHaveLength(1), { timeout: 3000 });
    const button = canvasElement.querySelector<HTMLElement>('[data-cover-action]')!;
    await expect(button).toHaveTextContent('View Project');
    await expect(cards[1]).toContainElement(button);
    // It sits inside the pill, to the right of the name, once the card has grown.
    await waitFor(() => expect(cards[1].getBoundingClientRect().width).toBeGreaterThan(box.width * 1.4), { timeout: 3000 });
    const pill = button.parentElement!.getBoundingClientRect();
    await expect(button.getBoundingClientRect().right).toBeLessThanOrEqual(pill.right);
    await expect(button.getBoundingClientRect().left).toBeGreaterThan(pill.left + 40);
  },
});

/**
 * In a window narrower than `growFrom` (993px on the site) the cards are a fixed grid: nothing grows
 * under the pointer, and every card shows its name. (Here `growFrom` is set high, to show it at any width.)
 */
export const FixedGridWithNames = meta.story({
  args: { growFrom: 100000 },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const list = canvasElement.querySelector<HTMLElement>('ul')!;
    await expect(list).toHaveAttribute('data-layout', 'grid');
    const cards = canvas.getAllByRole('link');
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    // Every card shows its name.
    for (const card of cards) {
      const pill = card.querySelector<HTMLElement>('span')!;
      await waitFor(() => expect(getComputedStyle(pill).opacity).toBe('1'));
      await expect(pill.textContent!.length).toBeGreaterThan(2);
    }
    // A pointer on a card changes no widths.
    const before = cards.map((card) => Math.round(card.getBoundingClientRect().width));
    await userEvent.hover(cards[1]);
    await new Promise((done) => setTimeout(done, 900));
    await expect(cards.map((card) => Math.round(card.getBoundingClientRect().width))).toEqual(before);
    await expect(new Set(before).size).toBe(1);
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

/** A card can carry a small tag in its top corner that always shows, e.g. "Personal project" (the landing page tags ROAR). */
export const WithABadge = meta.story({
  args: { items: ITEMS.map((item, i) => (i === 1 ? { ...item, badge: 'Personal project' } : item)) },
  play: async ({ canvas, canvasElement }) => {
    const cards = canvas.getAllByRole('link');
    const tags = canvasElement.querySelectorAll<HTMLElement>('[data-cover-badge]');
    await expect(tags).toHaveLength(1);
    await expect(tags[0]).toHaveTextContent('Personal project');
    await expect(cards[1]).toContainElement(tags[0]);
    // At rest, not only on hover.
    await expect(getComputedStyle(tags[0]).opacity).toBe('1');
  },
});

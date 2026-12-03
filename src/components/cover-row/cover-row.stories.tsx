import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { HOME_DRAFT } from '@/content/home-draft';

import { CoverRow } from './cover-row';

const ITEMS = HOME_DRAFT.work!.items;

/**
 * A row of tall round project cards, each a link. The hovered card grows wide while the others
 * narrow; its name sits on a pill. The same cards as the Showcase covers, for use in a normal page.
 */
const meta = preview.meta({
  title: 'Shared Parts/Cover Row',
  component: CoverRow,
  parameters: { layout: 'fullscreen' },
  args: { label: 'Selected work', items: ITEMS, inView: 4 },
  decorators: [
    (Story) => (
      <div className="bg-background px-[clamp(20px,5vw,80px)] py-16 text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** Six projects, four in view: the fifth peeks in and the arrows move the row. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('link')).toHaveLength(6);
    await expect(canvas.getByRole('button', { name: 'Next' })).toBeEnabled();
  },
});

/** Four projects fill the row exactly: no peek, no arrows. */
export const FourProjects = meta.story({
  args: { items: ITEMS.slice(0, 4) },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button', { name: 'Next' })).toBeNull();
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

/** Three in view, for a narrower column. */
export const ThreeInView = meta.story({ args: { inView: 3 } });

/** Phone width (390px): one card with the next peeking in; no growing, the pill shows on touch. */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
});

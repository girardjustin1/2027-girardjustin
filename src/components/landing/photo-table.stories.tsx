import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { JUSTIN_FAMILY_PHOTOS, JUSTIN_TABLE_OBJECTS } from '@/content/justin-about';

import { PhotoTable } from './photo-table';

/**
 * A table seen from above, with no table drawn: a fan of prints across the middle and, scattered
 * round them on the white of the page, small cut-out things that say who the photos' owner is (made
 * with Higgsfield). The prints can be dragged into another order and each thing can be picked up
 * and moved. The things keep their true proportions to one another. Used at the top of the About page.
 */
const meta = preview.meta({
  title: 'Landing Page/Photo Table',
  component: PhotoTable,
  parameters: { layout: 'padded' },
  args: { photos: JUSTIN_FAMILY_PHOTOS, objects: JUSTIN_TABLE_OBJECTS },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[1300px] bg-background py-6 font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

const things = (canvasElement: HTMLElement) => [...canvasElement.querySelectorAll<HTMLElement>('[data-table-object]')];

/** The prints with the things round them. The things are decoration; the photos are what a screen reader gets. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getAllByRole('img')).toHaveLength(JUSTIN_FAMILY_PHOTOS.length);
    const all = things(canvasElement);
    await expect(all).toHaveLength(JUSTIN_TABLE_OBJECTS.length);
    for (const thing of all) await expect(thing).toHaveAttribute('aria-hidden', 'true');
    if (window.innerWidth < 768) return;
    // They arrive one after another.
    await waitFor(() => expect(all.every((thing) => getComputedStyle(thing).opacity === '1')).toBe(true), { timeout: 5000 });
    // True proportions: the golf ball is far smaller than the keyboard.
    const width = (name: string) => canvasElement.querySelector<HTMLElement>(`[data-table-object="${name}"]`)!.offsetWidth;
    await expect(width('keyboard') / width('ball')).toBeGreaterThan(5);
    await expect(width('keyboard') / width('ball')).toBeLessThan(9);
  },
});

/** With three prints the fan is kept to the middle of the table, and things lie down both sides as well. */
export const ThreePrints = meta.story({
  args: { photos: JUSTIN_FAMILY_PHOTOS.slice(0, 3), fan: 58 },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getAllByRole('img')).toHaveLength(Math.min(3, JUSTIN_FAMILY_PHOTOS.length));
    if (window.innerWidth < 768) return;
    const table = canvasElement.querySelector<HTMLElement>('[data-photo-table]')!.getBoundingClientRect();
    const fan = canvasElement.querySelector<HTMLElement>('[data-photo-fan]')!.getBoundingClientRect();
    await expect(fan.width).toBeLessThan(table.width * 0.65);
    await expect(Math.abs(fan.left + fan.width / 2 - (table.left + table.width / 2))).toBeLessThan(4);
  },
});

/** A thing can be picked up and moved. */
export const DragAThing = meta.story({
  play: async ({ canvasElement }) => {
    if (window.innerWidth < 768) return;
    const cap = canvasElement.querySelector<HTMLElement>('[data-table-object="cap"]')!;
    await waitFor(() => expect(getComputedStyle(cap).opacity).toBe('1'), { timeout: 5000 });
    const from = cap.getBoundingClientRect();
    const at = (x: number, y: number, buttons = 1) => ({ clientX: x, clientY: y, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons, bubbles: true });
    const x = from.left + from.width / 2;
    const y = from.top + from.height / 2;
    cap.dispatchEvent(new PointerEvent('pointerdown', at(x, y)));
    for (let i = 1; i <= 12; i++) {
      window.dispatchEvent(new PointerEvent('pointermove', at(x - i * 12, y - i * 8)));
      await new Promise((done) => setTimeout(done, 25));
    }
    window.dispatchEvent(new PointerEvent('pointerup', at(x - 144, y - 96, 0)));
    await waitFor(() => expect(cap.getBoundingClientRect().left).toBeLessThan(from.left - 60), { timeout: 3000 });
  },
});

/** Phone width (390px): the prints are a row to swipe, with the things in a strip under it. */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border px-5">
        <Story />
      </div>
    ),
  ],
});

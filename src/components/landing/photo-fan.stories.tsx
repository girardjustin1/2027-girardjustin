import { expect, userEvent, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { JUSTIN_FAMILY_PHOTOS } from '@/content/justin-about';

import { PhotoFan } from './photo-fan';

/**
 * Photos laid out like prints dealt on a table, each leaning a little and overlapping the next.
 * They are black and white until the pointer is on one: that one straightens, comes to the front
 * and shows its colour. On a phone they become a row to swipe through. Used under the landing
 * page's headline for the photos Justin gave of himself and his family.
 */
const meta = preview.meta({
  title: 'Landing Page/Photo Fan',
  component: PhotoFan,
  parameters: { layout: 'padded' },
  args: { photos: JUSTIN_FAMILY_PHOTOS },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[760px] bg-background py-10 font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

const prints = (canvasElement: HTMLElement) => [...canvasElement.querySelectorAll<HTMLElement>('[data-photo-fan] li')];

/** The prints across, overlapping, every one described for a screen reader. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const images = canvas.getAllByRole('img');
    // Five where the family photos are present (they are kept out of the public repository for now), two without.
    await expect(images).toHaveLength(JUSTIN_FAMILY_PHOTOS.length);
    for (const image of images) await expect(image.getAttribute('alt')!.length).toBeGreaterThan(20);
    const [first, second] = prints(canvasElement).map((print) => print.getBoundingClientRect());
    // On a wide screen each print lies over the edge of the one before, and each leans.
    if (window.innerWidth >= 768) {
      await expect(second.left).toBeLessThan(first.right);
      await expect(getComputedStyle(prints(canvasElement)[0]).rotate).not.toBe('none');
    }
    await expect(getComputedStyle(images[0]).filter).toContain('grayscale');
  },
});

/** Under the pointer a print straightens, grows a little and shows its colour. */
export const PrintUnderThePointer = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const print = prints(canvasElement)[1];
    await userEvent.hover(print);
    // Hover styles cannot be set off from a test, so this checks what the print is given to do under a pointer.
    await expect(print.className).toContain('md:hover:[rotate:0deg]');
    await expect(canvas.getAllByRole('img')[1].className).toContain('group-hover/print:grayscale-0');
  },
});

/**
 * With `sortable`, a print can be picked up and dragged along the row into another place; the
 * others make room as it passes. With more overlap (`lap`) the prints are larger.
 */
export const DragToReorder = meta.story({
  args: { sortable: true, lap: 0.3 },
  play: async ({ canvas, canvasElement }) => {
    const fan = canvasElement.querySelector<HTMLElement>('[data-photo-fan]')!;
    await expect(fan).toHaveAttribute('data-sortable');
    const order = () => canvas.getAllByRole('img').map((image) => image.getAttribute('alt'));
    const before = order();
    if (window.innerWidth < 768 || before.length < 3) return;
    // Pick the first print up and carry it past the next two.
    const prints = [...fan.querySelectorAll<HTMLElement>('li')];
    const from = prints[0].getBoundingClientRect();
    const to = prints[2].getBoundingClientRect();
    const at = (x: number) => ({ clientX: x, clientY: from.top + from.height / 2, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 1, bubbles: true });
    const start = from.left + from.width / 2;
    const end = to.left + to.width * 0.8;
    prints[0].dispatchEvent(new PointerEvent('pointerdown', at(start)));
    for (let i = 1; i <= 20; i++) {
      window.dispatchEvent(new PointerEvent('pointermove', at(start + ((end - start) * i) / 20)));
      await new Promise((done) => setTimeout(done, 30));
    }
    window.dispatchEvent(new PointerEvent('pointerup', { ...at(end), buttons: 0 }));
    await waitFor(() => expect(order()).not.toEqual(before), { timeout: 3000 });
    // The same photos, in another order.
    await expect([...order()].sort()).toEqual([...before].sort());
    await expect(order().indexOf(before[0])).toBeGreaterThan(0);
  },
});

/** Fewer photos share the width in the same way. */
export const ThreePhotos = meta.story({
  args: { photos: JUSTIN_FAMILY_PHOTOS.slice(0, 3) },
  play: async ({ canvas, canvasElement, args }) => {
    await expect(canvas.getAllByRole('img')).toHaveLength(args.photos.length);
    const fan = canvasElement.querySelector<HTMLElement>('[data-photo-fan]')!;
    // They fill the width and no more (a leaning print's corner may poke a few pixels past the edge).
    await waitFor(() => expect(fan.scrollWidth).toBeLessThanOrEqual(fan.clientWidth + 24));
  },
});

/** Phone width (390px): upright, side by side, a row to swipe through. */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border px-5">
        <Story />
      </div>
    ),
  ],
});

import { expect, fn, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LEGACY_SHOWCASE } from '@/content/showcase-legacy';

import { Showcase } from './showcase';

/** The Showcase at phone width (390px): a two-column grid of covers, and a project opens straight into the filmstrip. */
const meta = preview.meta({
  title: 'Showcase (new base)/Phone',
  component: Showcase,
  parameters: { layout: 'fullscreen' },
  args: LEGACY_SHOWCASE,
});

const phone = (Story: () => React.ReactNode) => (
  <div className="relative mx-auto h-[844px] w-[390px] max-w-full overflow-hidden border-x border-border">
    <Story />
  </div>
);

/** Phone width (390px): covers become a two-column grid that scrolls. */
export const HomeOnPhone = meta.story({ args: { fill: 'container' }, decorators: [phone] });

/** On a phone a cover opens straight into the filmstrip; swipe to move, "Close" to leave. */
export const ProjectOnPhone = meta.story({
  args: { fill: 'container', initial: { project: 4, shot: 0 } },
  decorators: [phone],
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Close' })).toBeVisible();
  },
});

/** The resume at phone width. */
export const ResumeOnPhone = meta.story({ args: { fill: 'container', initial: { resume: true } }, decorators: [phone] });

/** A link to a project, opened on a phone, lands on its first picture: there is no mosaic at this width. */
export const DeepLinkOnPhone = meta.story({
  args: { fill: 'container', location: { project: 'tablelist', shot: null, overlay: null }, onLocationChange: fn() },
  decorators: [phone],
  play: async ({ canvas, args }) => {
    await waitFor(() => expect(canvas.getByRole('button', { name: /^Tablelist, picture 1 of 12/ })).toHaveAttribute('aria-current', 'true'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'tablelist', shot: 1, overlay: null, details: false }, 'replace');
  },
});

/** One finger's touch on an element, as a browser would send it. */
const finger = (type: string, target: Element, x: number, y: number) => {
  const touch = new Touch({ identifier: 1, target, clientX: x, clientY: y });
  const lifted = type === 'touchend';
  target.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true, touches: lifted ? [] : [touch], targetTouches: lifted ? [] : [touch], changedTouches: [touch] }));
};
const drag = async (target: Element, from: number, to: number, y: number) => {
  finger('touchstart', target, from, y);
  for (let step = 1; step <= 10; step++) {
    finger('touchmove', target, from + ((to - from) * step) / 10, y);
    await new Promise((resolve) => setTimeout(resolve, 16));
  }
  finger('touchend', target, to, y);
};

/**
 * Over a page, on a phone: a finger drags the pictures along, even when the page under the Showcase
 * stops sideways touches before they reach it (a page that smooths its scrolling with GSAP does,
 * while the Showcase is up; here a listener on the document stands in for it). And the way out is a
 * solid X in the middle of the bottom edge, by the thumb. (From Justin testing on his phone, Dec 3 2026.)
 */
export const DragAndCloseOverAPageOnPhone = meta.story({
  args: {
    fill: 'container',
    location: { project: LEGACY_SHOWCASE.projects[0].id, shot: 1, overlay: null },
    onLocationChange: fn(),
    outside: { animateIn: false, coverRect: () => null, onClosed: fn() },
  },
  decorators: [phone],
  play: async ({ canvas, canvasElement, args, userEvent }) => {
    const name = LEGACY_SHOWCASE.projects[0].name;
    const picture = (n: number) => canvas.getByRole('button', { name: new RegExp(`^${name}, picture ${n} of `) });
    await waitFor(() => expect(picture(1)).toHaveAttribute('aria-current', 'true'), { timeout: 4000 });
    // The page under it keeps sideways touches to itself.
    const swallow = (event: Event) => event.stopPropagation();
    document.documentElement.addEventListener('touchmove', swallow, true);
    try {
      const box = picture(1).getBoundingClientRect();
      const y = box.top + box.height / 2;
      await drag(picture(1).querySelector('img')!, box.left + box.width * 0.7, box.left + box.width * 0.7 - 220, y);
      await waitFor(() => expect(args.onLocationChange).toHaveBeenLastCalledWith(expect.objectContaining({ shot: 2 }), expect.anything()), { timeout: 4000 });
    } finally {
      document.documentElement.removeEventListener('touchmove', swallow, true);
    }
    // The picture in view is painted at the size it is seen at, not small and stretched: its full-size
    // file sits in a box as large as the picture on screen (scaled back to fit the small box it is in).
    const shown = picture(2);
    await waitFor(() => expect(shown.querySelector('[data-full-size] img')).not.toBeNull(), { timeout: 4000 });
    const full = shown.querySelector<HTMLElement>('[data-full-size]')!;
    await waitFor(() => expect(Math.abs(full.getBoundingClientRect().width - shown.getBoundingClientRect().width)).toBeLessThan(2), { timeout: 4000 });
    await expect(full.offsetWidth).toBeGreaterThan(shown.offsetWidth * 1.5);
    await expect(Math.abs(full.offsetWidth - shown.getBoundingClientRect().width)).toBeLessThan(3);
    // The close button: a solid X in the middle of the bottom edge, where the thumb is.
    const close = canvas.getByRole('button', { name: `Close ${name}` });
    const frame = canvasElement.querySelector<HTMLElement>('.relative.mx-auto')!.getBoundingClientRect();
    const at = close.getBoundingClientRect();
    await expect(Math.abs(at.left + at.width / 2 - (frame.left + frame.width / 2))).toBeLessThan(2);
    await expect(frame.bottom - at.bottom).toBeGreaterThanOrEqual(16);
    await expect(frame.bottom - at.bottom).toBeLessThan(60);
    await expect(at.width).toBeGreaterThanOrEqual(48);
    // It does not lie over the picture.
    await expect(at.top).toBeGreaterThan(shown.getBoundingClientRect().bottom);
    await expect(getComputedStyle(close).backgroundColor).not.toMatch(/rgba\(.*, 0(\.0\d*)?\)$/);
    await userEvent.click(close);
    await waitFor(() => expect(args.onLocationChange).toHaveBeenLastCalledWith(expect.objectContaining({ project: null }), expect.anything()), { timeout: 4000 });
  },
});

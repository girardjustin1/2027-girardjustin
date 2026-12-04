import { expect, fn, waitFor, within } from 'storybook/test';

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
 * On a phone the pictures of an open project can be dragged along with a finger, even when
 * something above the Showcase stops sideways touches before they reach it (a page that smooths its
 * scrolling with GSAP does, while the Showcase is up; here a listener on the document stands in for
 * it). And the picture in view is painted at the size it is seen at, not small and stretched, which
 * is what blurred it on iPhones.
 */
export const DragOnPhone = meta.story({
  args: { fill: 'container', location: { project: LEGACY_SHOWCASE.projects[0].id, shot: 1, overlay: null }, onLocationChange: fn() },
  decorators: [phone],
  play: async ({ canvas, args }) => {
    const name = LEGACY_SHOWCASE.projects[0].name;
    const picture = (n: number) => canvas.getByRole('button', { name: new RegExp(`^${name}, picture ${n} of `) });
    await waitFor(() => expect(picture(1)).toHaveAttribute('aria-current', 'true'), { timeout: 4000 });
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
    const shown = picture(2);
    await waitFor(() => expect(shown.querySelector('[data-full-size] img')).not.toBeNull(), { timeout: 4000 });
    const full = shown.querySelector<HTMLElement>('[data-full-size]')!;
    await waitFor(() => expect(Math.abs(full.getBoundingClientRect().width - shown.getBoundingClientRect().width)).toBeLessThan(2), { timeout: 4000 });
    await expect(full.offsetWidth).toBeGreaterThan(shown.offsetWidth * 1.5);
  },
});

/**
 * Over a page, on a phone, an open project is a list: every picture, one under the other across
 * the width, scrolled up and down like any page, with no title over them. It comes up with the first
 * picture where it landed when it flew out of the card, so nothing jumps. The way out is a solid X in
 * the bottom right corner, by the thumb. (From Justin testing on his phone, Dec 3 2026.)
 */
export const ListAndCloseOverAPageOnPhone = meta.story({
  args: {
    fill: 'container',
    location: { project: LEGACY_SHOWCASE.projects[0].id, shot: 1, overlay: null },
    onLocationChange: fn(),
    outside: { animateIn: false, coverRect: () => null, onClosed: fn() },
  },
  decorators: [phone],
  play: async ({ canvas, canvasElement, args, userEvent }) => {
    const first = LEGACY_SHOWCASE.projects[0];
    const list = await canvas.findByRole('region', { name: `${first.name}: every picture` }, { timeout: 4000 });
    await waitFor(() => expect(list).toHaveAttribute('data-in'), { timeout: 4000 });
    await waitFor(() => expect(getComputedStyle(list).opacity).toBe('1'), { timeout: 2000 });
    // No title over the pictures: the list is only named, for screen readers.
    await expect(within(list).queryByRole('heading')).toBeNull();
    // Every picture is there, each described, one under the other across the width.
    const pictures = [...list.querySelectorAll<HTMLElement>('img, video')];
    await expect(pictures).toHaveLength(first.shots.length);
    for (const picture of list.querySelectorAll('img')) await expect(picture.alt.length).toBeGreaterThan(3);
    const box = (i: number) => pictures[i].getBoundingClientRect();
    await expect(box(1).top).toBeGreaterThanOrEqual(box(0).bottom);
    await expect(Math.abs(box(0).left - box(1).left)).toBeLessThan(1);
    await expect(box(0).width).toBeGreaterThan(list.getBoundingClientRect().width * 0.85);
    // The first picture is laid exactly where it landed when it flew out of the card (in the middle of
    // the screen), so the list comes up without a jump.
    const flown = canvasElement.querySelector<HTMLElement>(`button[aria-label^="${first.name}, picture 1 of "]`)!.getBoundingClientRect();
    await expect(Math.abs(box(0).top - flown.top)).toBeLessThan(1.5);
    await expect(Math.abs(box(0).left - flown.left)).toBeLessThan(1.5);
    await expect(Math.abs(box(0).width - flown.width)).toBeLessThan(1.5);
    await expect(Math.abs(box(0).height - flown.height)).toBeLessThan(1.5);
    // The pictures fly out of the card down the screen, not sideways: each stands under the list's
    // own picture, one below the other, so they open top down and fold back bottom up.
    const under = (n: number) => canvasElement.querySelector<HTMLElement>(`button[aria-label^="${first.name}, picture ${n} of "]`)!.getBoundingClientRect();
    await waitFor(() => expect(Math.abs(under(2).top - box(1).top)).toBeLessThan(1.5), { timeout: 3000 });
    await expect(Math.abs(under(2).left - under(1).left)).toBeLessThan(1.5);
    await expect(under(2).top).toBeGreaterThan(under(1).bottom);
    await expect(Math.abs(under(3).top - box(2).top)).toBeLessThan(1.5);
    // It scrolls up and down, and nowhere else.
    await expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);
    await expect(getComputedStyle(list).overflowY).toBe('auto');
    list.scrollTo(0, 400);
    await waitFor(() => expect(list.scrollTop).toBeGreaterThan(300));
    // The pictures under the list keep step with its scroll, so they fold back from where it was left.
    await waitFor(() => expect(Math.abs(under(3).top - pictures[2].getBoundingClientRect().top)).toBeLessThan(1.5), { timeout: 2000 });
    // The pictures that flew out of the card lie under it, out of reach.
    await expect(canvasElement.querySelector(`button[aria-label^="${first.name}, picture 1 of "]`)!.closest('[inert]')).not.toBeNull();
    // A white fade lies along the foot of the list, behind the X, and lets touches through.
    const fade = canvasElement.querySelector<HTMLElement>('[data-list-fade]')!;
    await expect(getComputedStyle(fade).backgroundImage).toContain('linear-gradient');
    await expect(getComputedStyle(fade).pointerEvents).toBe('none');
    await expect(Math.abs(fade.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom)).toBeLessThan(1);
    // The close button: a solid X in the bottom right corner.
    const close = canvas.getByRole('button', { name: `Close ${first.name}` });
    const frame = canvasElement.querySelector<HTMLElement>('.relative.mx-auto')!.getBoundingClientRect();
    const at = close.getBoundingClientRect();
    await expect(frame.right - at.right).toBeLessThan(40);
    await expect(frame.right - at.right).toBeGreaterThan(8);
    await expect(frame.bottom - at.bottom).toBeLessThan(60);
    await expect(at.width).toBeGreaterThanOrEqual(48);
    await expect(fade.getBoundingClientRect().top).toBeLessThan(at.top);
    await userEvent.click(close);
    await waitFor(() => expect(args.onLocationChange).toHaveBeenLastCalledWith(expect.objectContaining({ project: null }), expect.anything()), { timeout: 4000 });
  },
});

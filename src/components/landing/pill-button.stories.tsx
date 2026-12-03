import { expect, fn, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { PillButton } from './pill-button';

/**
 * The site's button: a pill with a ring. Under the pointer or keyboard focus a round-topped fill
 * rises from its foot, the words slide up and come back in the opposite colour, and the button
 * leans toward the pointer (interaction reference: the buttons on cuberto.com). Move the pointer
 * over one here to see it; a test cannot hover, so the stories check what they can.
 */
const meta = preview.meta({
  title: 'Landing Page/Pill Button',
  component: PillButton,
  args: { children: 'See the work', href: '#/work' },
  decorators: [
    (Story) => (
      <div className="bg-background p-12 font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** Clear with a ring; it fills on hover. A link when it has somewhere to go. */
export const Outline = meta.story({
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'See the work' });
    await expect(link).toHaveAttribute('href', '#/work');
    // The cursor follower stays a dot over it.
    await expect(link).toHaveAttribute('data-cursor', 'dot');
    // The fill waits under the pill's foot, out of sight (the pill cuts off what is outside it).
    await expect(getComputedStyle(link).overflow).toBe('hidden');
    const [, fill] = link.querySelectorAll<HTMLElement>(':scope > span[aria-hidden]');
    await expect(fill.getBoundingClientRect().top).toBeGreaterThanOrEqual(link.getBoundingClientRect().bottom - 1);
    // The second copy of the words is for the eye only.
    await expect(link.querySelectorAll('span[aria-hidden="true"]')).toHaveLength(3);
  },
});

/** Solid; it empties on hover. */
export const Fill = meta.story({
  args: { variant: 'fill' },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'See the work' });
    await expect(getComputedStyle(link).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  },
});

/** Without `href` it is a button. Keyboard focus shows the same change as the pointer. */
export const AsAButton = meta.story({
  args: { href: undefined, children: 'Expand all', onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Expand all' });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(button).toHaveAttribute('type', 'button');
  },
});

/** It leans toward a pointer that is on it, and straightens when the pointer leaves. */
export const LeansTowardThePointer = meta.story({
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'See the work' });
    const box = link.getBoundingClientRect();
    link.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse', clientX: box.right - 4, clientY: box.bottom - 4 }));
    await waitFor(() => expect(link.style.translate).toMatch(/^[\d.]+px [\d.]+px$/));
    const [x, y] = link.style.translate.split(' ').map(parseFloat);
    await expect(x).toBeGreaterThan(5);
    await expect(y).toBeGreaterThan(2);
    link.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse' }));
    await waitFor(() => expect(link.style.translate).toBe(''));
  },
});

/** On a dark ground it takes the colours around it. */
export const OnDark = meta.story({
  decorators: [
    (Story) => (
      <div className="dark -m-12 bg-background p-12 text-foreground">
        <Story />
      </div>
    ),
  ],
});

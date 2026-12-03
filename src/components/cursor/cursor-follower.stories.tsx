import { expect, fireEvent, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { CursorFollower } from './cursor-follower';

const follower = (root: HTMLElement) => root.ownerDocument.querySelector<HTMLElement>('[data-cursor-follower]')!;
const moveOver = (el: Element) => {
  const box = el.getBoundingClientRect();
  return fireEvent.pointerMove(el, { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2, pointerType: 'mouse' });
};

/**
 * A dot that follows the pointer (interaction reference: cuberto.com). It trails and stretches with
 * speed, grows and inverts over links and buttons, and becomes a circle with an arrow over anything
 * marked `data-cursor="arrow"`. Move the pointer over the page below. Mouse and trackpad only; off
 * with reduced motion. In the prototype it is mounted once, over every page.
 */
const meta = preview.meta({
  title: 'Shared Parts/Cursor Follower',
  component: CursorFollower,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className="min-h-svh bg-background p-16 font-sans text-foreground">
        <p className="m-0 max-w-[40ch] text-lg text-muted-foreground">Plain page: the small dot. Move fast and it stretches along its path.</p>
        <p className="mt-10 font-heading text-[72px] leading-none font-medium tracking-[-0.02em]">
          <a href="#link">A large link</a>
        </p>
        <button type="button" className="mt-8 rounded-full border border-foreground/25 px-6 py-3">
          A button
        </button>
        <div data-cursor="arrow" data-testid="card" className="mt-10 h-64 w-80 rounded-[48px] bg-[color-mix(in_oklab,var(--color-brand)_30%,var(--background))] p-8">
          A project card
        </div>
        <div data-cursor="none" data-testid="quiet" className="mt-10 h-32 w-80 rounded-3xl bg-muted p-8">
          Hidden here
        </div>
        <div className="dark mt-10 h-48 w-80 rounded-3xl bg-background p-8 text-foreground">On a dark ground the dot turns white.</div>
        <Story />
      </div>
    ),
  ],
});

/** Each kind of element sets the follower's state as the pointer crosses it. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    await moveOver(canvas.getByText(/Plain page/));
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'dot'));
    await expect(dot).toHaveAttribute('data-on');
    await moveOver(canvas.getByRole('link', { name: 'A large link' }));
    await expect(dot).toHaveAttribute('data-mode', 'link');
    await moveOver(canvas.getByRole('button', { name: 'A button' }));
    await expect(dot).toHaveAttribute('data-mode', 'link');
    await moveOver(canvas.getByTestId('card'));
    await expect(dot).toHaveAttribute('data-mode', 'arrow');
    await moveOver(canvas.getByTestId('quiet'));
    await expect(dot).toHaveAttribute('data-mode', 'none');
  },
});

/** It follows the pointer, arriving a moment after it. */
export const FollowsThePointer = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const card = canvas.getByTestId('card');
    await moveOver(canvas.getByText(/Plain page/));
    await moveOver(card);
    const box = card.getBoundingClientRect();
    await waitFor(() => {
      const at = new DOMMatrixReadOnly(getComputedStyle(dot).transform);
      expect(Math.abs(at.m41 - (box.left + box.width / 2))).toBeLessThan(2);
      expect(Math.abs(at.m42 - (box.top + box.height / 2))).toBeLessThan(2);
    });
  },
});

/** A touch does not bring it out: there is no hover on a touch screen. */
export const IgnoresTouch = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const text = canvas.getByText(/Plain page/);
    await fireEvent.pointerMove(text, { clientX: 100, clientY: 100, pointerType: 'touch' });
    await expect(dot).not.toHaveAttribute('data-on');
  },
});

/** Tighter and with no stretch, for comparison. */
export const TightNoStretch = meta.story({ args: { speed: 28, stretch: 0 } });

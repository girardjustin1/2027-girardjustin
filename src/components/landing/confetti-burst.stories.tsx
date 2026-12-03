import { useState } from 'react';
import { expect, fn, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { ConfettiBurst } from './confetti-burst';
import { PillButton } from './pill-button';

/**
 * Paper confetti over the whole window, fired once from given points and then gone. It lies over the
 * page without taking the pointer. The About page throws it, in the colours of the avatars above its
 * headline, the first time the pointer comes onto the word "team".
 * The paper is React Bits Pro's Celebration Cursor, with its trail and its clicks turned off.
 */
const meta = preview.meta({
  title: 'Landing Page/Confetti Burst',
  component: ConfettiBurst,
  parameters: { layout: 'fullscreen' },
  args: {
    shots: [
      { x: 300, y: 420, angle: -100 },
      { x: 620, y: 420, angle: -80 },
    ],
    colors: ['#21bd78', '#ffc83d', '#8b7bff', '#ff6b4a', '#000000'],
    life: 5,
    onDone: fn(),
  },
  decorators: [
    (Story) => (
      <div className="min-h-[640px] bg-background font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** Fired as soon as it is on the page: one sheet over the window, hidden from screen readers, letting the pointer through. */
export const Default = meta.story({
  play: async ({ canvasElement }) => {
    const sheet = canvasElement.ownerDocument.querySelector<HTMLElement>('[data-confetti-burst]')!;
    await expect(sheet).toBeInTheDocument();
    await expect(sheet).toHaveAttribute('aria-hidden', 'true');
    await expect(getComputedStyle(sheet).position).toBe('fixed');
    await expect(getComputedStyle(sheet).pointerEvents).toBe('none');
    await waitFor(() => expect(sheet.querySelector('canvas')).not.toBeNull());
  },
});

/** A short life, to show the end: it says when every piece has gone, and whoever holds it takes it off the page. */
export const ThrownThenGone = meta.story({
  args: { life: 1 },
  render: function Thrown(args) {
    const [up, setUp] = useState(false);
    return (
      <div className="grid min-h-[640px] place-items-center">
        <PillButton onClick={() => setUp(true)}>Celebrate</PillButton>
        {up && (
          <ConfettiBurst
            {...args}
            onDone={() => {
              args.onDone?.();
              setUp(false);
            }}
          />
        )}
      </div>
    );
  },
  play: async ({ canvas, canvasElement, args, userEvent }) => {
    const page = canvasElement.ownerDocument;
    await expect(page.querySelector('[data-confetti-burst]')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: /Celebrate/ }));
    await expect(page.querySelector('[data-confetti-burst]')).not.toBeNull();
    await waitFor(() => expect(args.onDone).toHaveBeenCalledTimes(1), { timeout: 4000 });
    await waitFor(() => expect(page.querySelector('[data-confetti-burst]')).toBeNull());
  },
});

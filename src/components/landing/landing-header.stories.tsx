import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING } from '@/content/landing';

import { LandingHeader } from './landing-header';

/** The landing page's header: nav, a ruled row of facts, a headline as wide as the page, then photo and statement. */
const meta = preview.meta({
  title: 'Landing Page/Header',
  component: LandingHeader,
  parameters: { layout: 'fullscreen' },
  args: LANDING.header,
  decorators: [
    (Story) => (
      <div className="bg-background font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/**
 * The headline fills the width whatever the window's size, one word per line, and rises in on load.
 * Its full stop is the avatar Justin made with bot-avatars: a black circle with a face, at work.
 */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const title = canvas.getByRole('heading', { level: 1, name: 'Product Designer' });
    await waitFor(() => expect(parseFloat(getComputedStyle(title).fontSize)).toBeGreaterThan(120));
    // The widest word reaches (almost exactly) from margin to margin.
    const words = [...title.querySelectorAll<HTMLElement>(':scope > span:not(.invisible) > span')];
    const widest = Math.max(...words.map((word) => word.getBoundingClientRect().width));
    await expect(Math.abs(widest - title.clientWidth)).toBeLessThan(8);
    await expect(canvas.getByRole('img', { name: /Justin Girard sitting in the sand/ })).toBeVisible();
    await expect(canvasElement.querySelectorAll('header nav a')).toHaveLength(3);
    // The avatar stands as the full stop, inside the margin. It is marked as the cursor dot's home, so
    // where the cursor follower is mounted (the prototype) the follower plays the avatar's part.
    const stop = canvasElement.querySelector<HTMLElement>('[data-cursor-home]')!;
    await expect(stop.querySelector('canvas')).toHaveAttribute('aria-label', 'Circle bot, working');
    await expect(stop).toHaveAttribute('data-cursor-home', 'avatar');
    await expect(stop.getBoundingClientRect().right).toBeLessThanOrEqual(title.getBoundingClientRect().right + 1);
  },
});

/** Without something of its own, the full stop is a plain round black dot. */
export const PlainDot = meta.story({
  args: { stop: undefined, stopSize: undefined },
  play: async ({ canvasElement }) => {
    const stop = canvasElement.querySelector<HTMLElement>('[data-cursor-home]')!;
    await expect(stop.querySelector('canvas')).toBeNull();
    await expect(getComputedStyle(stop).borderRadius).not.toBe('0px');
  },
});

/** Alternates the Copywriter Agent offered for the headline. Longer words set smaller, so each still fits. */
export const DesignTechnologist = meta.story({ args: { headline: 'Design Technologist' } });

/** Three words make three lines. */
export const ThreeWords = meta.story({ args: { headline: 'Designer Who Builds' } });

/** Phone width (390px). */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
});

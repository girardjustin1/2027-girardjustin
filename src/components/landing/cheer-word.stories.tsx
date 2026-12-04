import { expect, fn, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { CheerWord } from './cheer-word';

/**
 * One word of a headline that shimmers when the pointer comes onto it: a band of colours runs once
 * through its letters and the word is back in the headline's ink. It tells whoever holds it each
 * time. On the About page the word is "team", the colours are those of the avatars above the
 * headline, and the first time the avatars jump and confetti is thrown.
 */
const meta = preview.meta({
  title: 'Landing Page/Cheer Word',
  component: CheerWord,
  parameters: { layout: 'centered' },
  args: { children: 'team', colors: ['#21bd78', '#ffc83d', '#8b7bff', '#ff6b4a'], onCheer: fn() },
  decorators: [
    (Story) => (
      <p className="m-0 bg-background p-16 font-heading text-[clamp(44px,8.4vw,136px)] leading-[0.96] font-medium tracking-[-0.04em] text-foreground">
        better on a <Story />
      </p>
    ),
  ],
});

/** At rest it is a word like the others. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    const word = canvas.getByText('team');
    await expect(word).not.toHaveAttribute('data-shimmering');
    await expect(getComputedStyle(word).color).toBe(getComputedStyle(word.parentElement!).color);
  },
});

/** The pointer comes onto it: the colours run through the letters once, and it says so each time. */
export const Shimmers = meta.story({
  play: async ({ canvas, args, userEvent }) => {
    const word = canvas.getByText('team');
    await userEvent.hover(word);
    await expect(word).toHaveAttribute('data-shimmering');
    await expect(args.onCheer).toHaveBeenCalledTimes(1);
    await expect(args.onCheer).toHaveBeenCalledWith(word);
    // The letters are cut out of the band of colours while it passes.
    await expect(getComputedStyle(word).backgroundImage).toContain('linear-gradient');
    await expect(getComputedStyle(word).color).toBe('rgba(0, 0, 0, 0)');
    // It passes, even with the pointer still there, and the word is ink again.
    await waitFor(() => expect(word).not.toHaveAttribute('data-shimmering'), { timeout: 4000 });
    await expect(getComputedStyle(word).color).toBe(getComputedStyle(word.parentElement!).color);
    // Again on the next visit of the pointer.
    await userEvent.unhover(word);
    await userEvent.hover(word);
    await expect(word).toHaveAttribute('data-shimmering');
    await expect(args.onCheer).toHaveBeenCalledTimes(2);
  },
});

/** With no colours to show there is no shimmer; it still says the pointer came. */
export const WithoutColours = meta.story({
  args: { colors: [] },
  play: async ({ canvas, args, userEvent }) => {
    const word = canvas.getByText('team');
    await userEvent.hover(word);
    await expect(word).not.toHaveAttribute('data-shimmering');
    await expect(args.onCheer).toHaveBeenCalledTimes(1);
  },
});

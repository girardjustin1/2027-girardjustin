import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { CascadeText } from './cascade-text';

/**
 * Text that fades in word by word, left to right and line by line, the first time it is well in
 * view. Used for the "What I do" statement on the home page and for the Convictions on the About
 * page (each name, then its line). The words stay real text. With reduced motion it is simply there.
 */
const meta = preview.meta({
  title: 'Landing Page/Cascade Text',
  component: CascadeText,
  parameters: { layout: 'centered' },
  args: { text: 'Show the work early, while it is still cheap to change, and decide together what comes next.' },
  decorators: [
    (Story) => (
      <p className="m-0 max-w-[36ch] bg-background p-10 font-sans text-[clamp(20px,2vw,28px)] leading-snug text-foreground">
        <Story />
      </p>
    ),
  ],
});

/** In view: every word comes up, one after another, and the sentence reads as one. */
export const Default = meta.story({
  play: async ({ canvasElement, args }) => {
    const box = canvasElement.querySelector<HTMLElement>('[data-cascade]')!;
    await expect(box.textContent).toBe(args.text);
    const words = [...box.querySelectorAll<HTMLElement>(':scope > span')];
    await expect(words).toHaveLength(args.text.split(' ').length);
    await waitFor(() => expect(box).toHaveAttribute('data-in'), { timeout: 3000 });
    // Each word starts a step after the one before it.
    const delays = words.map((word) => parseFloat(getComputedStyle(word).transitionDelay));
    await expect(delays.every((delay, i) => i === 0 || delay > delays[i - 1])).toBe(true);
    await waitFor(() => expect(getComputedStyle(words[words.length - 1]).opacity).toBe('1'), { timeout: 5000 });
  },
});

/** With `delay` the first word waits: a second text can follow a first (a line after its name). */
export const Delayed = meta.story({
  args: { delay: 400, step: 26 },
  play: async ({ canvasElement }) => {
    const first = canvasElement.querySelector<HTMLElement>('[data-cascade] > span')!;
    await expect(parseFloat(getComputedStyle(first).transitionDelay)).toBeCloseTo(0.4, 2);
  },
});

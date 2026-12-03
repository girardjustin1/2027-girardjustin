import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { AppDock } from './app-dock';

const meta = preview.meta({
  title: 'Shared Parts/App Dock',
  component: AppDock,
  parameters: { layout: 'fullscreen' },
  args: {
    theme: 'dark',
    position: 'bottom',
    baseItemSize: 56,
    magnification: 84,
    running: true,
    linkOut: false,
  },
  argTypes: {
    theme: { control: 'inline-radio', options: ['dark', 'light'] },
    position: { control: 'inline-radio', options: ['bottom', 'top', 'left', 'right'] },
    baseItemSize: { control: { type: 'range', min: 32, max: 96, step: 2 } },
    magnification: { control: { type: 'range', min: 32, max: 140, step: 2 } },
  },
  decorators: [
    (Story, { args }) => (
      <div
        className={
          args.theme === 'light'
            ? 'h-[420px] w-full bg-[radial-gradient(120%_120%_at_20%_0%,#e0ecff_0%,#f6e7ff_45%,#ffffff_100%)]'
            : 'h-[420px] w-full bg-[radial-gradient(120%_120%_at_20%_0%,#1d3b8a_0%,#3a1550_45%,#0b0b12_100%)]'
        }
      >
        <Story />
      </div>
    ),
  ],
});

export const Dark = meta.story();

export const Light = meta.story({ args: { theme: 'light' } });

export const WithBadges = meta.story({
  args: { badges: { slack: 3, linear: 12, granola: 1 } },
});

export const LeftSide = meta.story({ args: { position: 'left' } });

/**
 * With `scrollWave`, a swell runs along the dock as the page scrolls it up the window, each icon
 * showing its name as it peaks, and the dock settles when the scrolling stops.
 */
export const FollowsTheScroll = meta.story({
  args: { scrollWave: true, baseItemSize: 56, magnification: 130, distance: 220, running: false },
  decorators: [
    (Story) => (
      <div className="dark bg-background">
        <div className="h-[110vh]" />
        <div className="relative mx-auto h-[240px] max-w-[900px]">
          <Story />
        </div>
        <div className="h-[110vh]" />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const dock = canvasElement.querySelector<HTMLElement>('[role="toolbar"]')!;
    const icons = () => [...dock.querySelectorAll<HTMLElement>('[aria-label]')];
    await waitFor(() => expect(icons().length).toBeGreaterThan(5));
    const rest = icons()[0].getBoundingClientRect().width;
    // Scrolled so that the dock is on its way up the window: one icon is marked and swollen.
    window.scrollTo(0, window.scrollY + dock.getBoundingClientRect().top - window.innerHeight * 0.55);
    await waitFor(() => expect(dock.querySelectorAll('[data-swell]')).toHaveLength(1));
    await waitFor(() => expect(Math.max(...icons().map((icon) => icon.getBoundingClientRect().width))).toBeGreaterThan(rest * 1.5), { timeout: 3000 });
    // The scrolling over, it settles: nothing marked, every icon back to its size.
    await waitFor(() => expect(dock.querySelectorAll('[data-swell]')).toHaveLength(0), { timeout: 3000 });
    await waitFor(() => expect(Math.max(...icons().map((icon) => icon.getBoundingClientRect().width))).toBeLessThan(rest * 1.05), { timeout: 4000 });
  },
});

export const AutoHide = meta.story({
  args: { autoHide: true },
  parameters: {
    docs: { description: { story: 'Hidden until the pointer nears the bottom edge, like macOS.' } },
  },
});


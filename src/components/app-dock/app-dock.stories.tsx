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

export const AutoHide = meta.story({
  args: { autoHide: true },
  parameters: {
    docs: { description: { story: 'Hidden until the pointer nears the bottom edge, like macOS.' } },
  },
});


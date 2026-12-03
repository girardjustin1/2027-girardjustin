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

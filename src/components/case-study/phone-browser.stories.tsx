import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { EP_MOBILE_SCREENS } from '@/content/case-studies/eventpipe';

import { PhoneBrowser, PhoneRow } from './phone-browser';

/**
 * A phone with a mobile browser around the page (status bar on top, address bar and toolbar at the
 * bottom), drawn in code. The page inside is live.
 */
const meta = preview.meta({
  title: 'Shared Parts/Media/Phone Browser',
  component: PhoneBrowser,
  parameters: { layout: 'fullscreen' },
  args: { screen: EP_MOBILE_SCREENS[0] },
});

const single = (Story: () => React.ReactNode) => (
  <div className="flex justify-center bg-muted p-10">
    <div className="w-[300px]">
      <Story />
    </div>
  </div>
);

/** Presto landing page, live at phone width. The page starts below the status bar. */
export const Landing = meta.story({
  decorators: [single],
  play: async ({ canvas }) => {
    await expect(await canvas.findByTitle('01 · Landing')).toBeInTheDocument();
    await expect(canvas.getByText('epprestodesign.github.io')).toBeVisible();
  },
});

export const HotelDetails = meta.story({ args: { screen: EP_MOBILE_SCREENS[1] }, decorators: [single] });

export const Checkout = meta.story({ args: { screen: EP_MOBILE_SCREENS[2] }, decorators: [single] });

/** Three phones in a row on the warm container, as case studies use them. */
export const Row = meta.story({
  render: () => (
    <div className="mx-auto max-w-3xl p-10">
      <PhoneRow screens={EP_MOBILE_SCREENS} caption="The Presto journey on a phone, live from the Storybook." />
    </div>
  ),
});

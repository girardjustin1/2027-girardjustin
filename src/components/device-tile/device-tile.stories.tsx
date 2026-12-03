import preview from '../../../.storybook/preview';

import craneDuoDark from '@/assets/mockups/crane-duo-dark.jpg';
import craneInHand from '@/assets/mockups/crane-in-hand.jpg';
import cranePhoneCutout from '@/assets/mockups/crane-phone-cutout.png';
import nimbusStudioDisplay from '@/assets/mockups/nimbus-studio-display.jpg';

import { DeviceTile } from './device-tile';

const meta = preview.meta({
  title: 'Shared Parts/Media/Device Tile',
  component: DeviceTile,
  parameters: { layout: 'fullscreen' },
  args: { variant: 'scene', src: craneDuoDark, alt: 'Crane iPhone app, booking and tee times' },
});

const single = (Story: () => React.ReactNode) => (
  <div className="bg-background p-8">
    <div className="mx-auto max-w-md">
      <Story />
    </div>
  </div>
);

/** Dark, tilted iPhone 18 Pro pair (ls.graphics) — Fantasy tile 1. */
export const DarkDuo = meta.story({ decorators: [single] });

/** Phone held in hand on warm beige (ls.graphics) — Fantasy tile 2. */
export const InHand = meta.story({ args: { src: craneInHand, alt: 'Crane welcome screen in hand' }, decorators: [single] });

/** Transparent cut-out on a blue gradient, oversized and bleeding off the bottom — Fantasy tile 3. */
export const Bleed = meta.story({
  args: { variant: 'bleed', src: cranePhoneCutout, alt: 'Crane booking screen', scale: 0.66, top: 0.12 },
  decorators: [single],
});

/** Desktop product on a Studio Display, low angle (ls.graphics). */
export const StudioDisplay = meta.story({
  args: { src: nimbusStudioDisplay, alt: 'Nimbus Deal Activation setup on a Studio Display' },
  decorators: [single],
});

/** The four directions side by side, like the fantasy.co/work grid. */
export const Gallery = meta.story({
  decorators: [
    () => (
      <div className="bg-background p-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DeviceTile variant="scene" src={craneDuoDark} alt="Crane iPhone app, booking and tee times" />
          <DeviceTile variant="scene" src={craneInHand} alt="Crane welcome screen in hand" />
          <DeviceTile variant="bleed" src={cranePhoneCutout} alt="Crane booking screen" scale={0.66} />
          <DeviceTile variant="scene" src={nimbusStudioDisplay} alt="Nimbus Deal Activation setup" />
        </div>
      </div>
    ),
  ],
});

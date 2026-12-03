import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import arena from '@/assets/backdrops/eventpipe-arena.jpg';
import navy from '@/assets/backdrops/eventpipe-navy.jpg';
import interior from '@/assets/backdrops/interior-bokeh.jpg';
import riso from '@/assets/backdrops/riso-red-blue.jpg';
import ipadHand from '@/assets/mockups/ep-ipad-hand.png';
import macbook from '@/assets/mockups/ep-macbook.png';
import phone from '@/assets/mockups/ep-phone.png';
import phonesDuo from '@/assets/mockups/ep-phones-duo.png';

import { CompositeFigure } from './composite-figure';

/**
 * Backdrop + device cut-outs layered in code. Backdrops are Higgsfield images with no UI in them;
 * devices are ls.graphics renders of the real screens, so the UI stays pixel-accurate.
 */
const meta = preview.meta({
  title: 'Shared Parts/Media/Composite Figure',
  component: CompositeFigure,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className="bg-background p-8">
        <div className="mx-auto max-w-3xl">
          <Story />
        </div>
      </div>
    ),
  ],
  args: {
    composite: {
      backdrop: navy,
      aspect: '16 / 10',
      caption: 'Laptop and phone on a navy gradient.',
      layers: [
        { src: macbook, alt: 'Design Requests overview on a laptop', width: 0.66, x: 0.42, y: 0.16 },
        { src: phone, alt: 'Hotel details on a phone', width: 0.17, x: 0.83, y: 0.2, rotate: 5 },
      ],
    },
  },
});

/** Two devices on a gradient. Every layer keeps its alt text. */
export const LaptopAndPhone = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByAltText('Design Requests overview on a laptop')).toBeVisible();
    await expect(canvas.getByText('Laptop and phone on a navy gradient.')).toBeVisible();
  },
});

/** Tablet in hand in front of a blurred interior (Sana-style in-hand shot). */
export const InHandInterior = meta.story({
  args: {
    composite: {
      backdrop: interior,
      layers: [{ src: ipadHand, alt: 'Labs overview on a tablet in hand', width: 0.58, x: 0.52, y: 0.1 }],
    },
  },
});

/** Oversized device cropped by the frame on a grainy texture (Fantasy-style crop). */
export const CroppedOnTexture = meta.story({
  args: {
    composite: {
      backdrop: riso,
      layers: [{ src: ipadHand, alt: 'Labs overview on a tablet in hand', width: 0.74, x: 0.5, y: 0.08 }],
    },
  },
});

/** Phone pair on a photo backdrop, darkened with a scrim. */
export const PhonesOnPhoto = meta.story({
  args: {
    composite: {
      backdrop: arena,
      scrim: 0.15,
      layers: [{ src: phonesDuo, alt: 'Mobile landing and hotel details on two phones', width: 0.42, x: 0.5, y: 0.08 }],
    },
  },
});

/** Rounded square tile, as used for thumbnails. */
export const RoundedSquare = meta.story({
  args: {
    rounded: true,
    composite: {
      backdrop: navy,
      aspect: '1 / 1',
      layers: [{ src: phone, alt: 'Hotel details on a phone', width: 0.5, x: 0.5, y: 0.14 }],
    },
  },
});

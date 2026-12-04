import { expect } from 'storybook/test';

import preview from '../../.storybook/preview';

import { HomePage } from '@/components/home/home-page';
import { HOME_PROPS, HOME_STATEMENT } from '@/content/home-props';

import { BackgroundGallery } from './background-gallery';
import { LAB_BACKGROUNDS_BY_ID, type LabBackgroundId } from './backgrounds';

/**
 * The real home page composed with each Lab background (via `HomePage`'s `backdropSlot`).
 * One WebGL effect per story, per React Bits' "one WebGL effect per viewport" rule.
 * `Gallery` shows all ten side by side, two live at a time.
 */
const meta = preview.meta({
  title: 'Scrolling Site (first build)/Home/Backgrounds',
  component: HomePage,
  parameters: { layout: 'fullscreen' },
  args: { ...HOME_PROPS },
});

type HomeArgs = typeof HOME_PROPS;

/** Story config for the home page over one Lab background. */
const composed = (id: LabBackgroundId) => ({
  render: (args: HomeArgs) => <HomePage {...args} backdropSlot={LAB_BACKGROUNDS_BY_ID[id].element} />,
  play: async ({ canvas }: { canvas: { getByRole: (role: string, options?: object) => HTMLElement } }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
  },
});

/** All ten backgrounds as live previews. Hover or click a panel to start it; two run at once. */
export const Gallery = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <BackgroundGallery headline={HOME_STATEMENT} maxLive={2} />,
  play: async ({ canvas }) => {
    // Only two WebGL previews are mounted; the other eight wait behind a button.
    await expect(canvas.getAllByText('Live')).toHaveLength(2);
    await expect(canvas.getAllByRole('button', { name: /^Preview / })).toHaveLength(8);
  },
});

/** Test only (hidden from the sidebar): starting a third preview swaps out the oldest one. */
export const GallerySwapsPreviews = meta.story({
  tags: ['!dev', '!autodocs'],
  parameters: { controls: { disable: true } },
  render: () => <BackgroundGallery headline={HOME_STATEMENT} maxLive={2} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Preview Dappled Light' }));
    await expect(canvas.getAllByText('Live')).toHaveLength(2);
    await expect(canvas.queryByRole('button', { name: 'Preview Dappled Light' })).not.toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Preview Contour Tide' })).toBeVisible();
  },
});

/** The current pick, for comparison (fixed waves; Home / Layouts → With Contour Tide randomises them). */
export const ContourTide = meta.story(composed('contour-tide'));
export const DottedWaves = meta.story(composed('dotted-waves'));
export const PixelRain = meta.story(composed('pixel-rain'));
export const RisingParticles = meta.story(composed('rising-particles'));
export const ThinkingDots = meta.story(composed('thinking-dots'));
export const BlinkingDots = meta.story(composed('blinking-dots'));
export const CircuitFlash = meta.story(composed('circuit-flash'));
export const DappledLight = meta.story(composed('dappled-light'));
export const LightDroplets = meta.story(composed('light-droplets'));
export const AuroraBeam = meta.story(composed('aurora-beam'));

/** No background, as the baseline. */
export const NoBackground = meta.story({});

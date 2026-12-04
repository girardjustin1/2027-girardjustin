import { expect } from 'storybook/test';

import preview from '../../.storybook/preview';

import aboutPhoto from '@/assets/about/justin-about-color.jpg';
import epMacbook from '@/assets/mockups/ep-macbook.png';
import epIpadKeyboard from '@/assets/mockups/ep-ipad-keyboard.jpg';
import nimbusMacbook from '@/assets/mockups/nimbus-macbook.png';
import nimbusDisplay from '@/assets/mockups/nimbus-studio-display.jpg';
import tenforeIpad from '@/assets/mockups/tenfore-ipad-hands.png';
import eventpipeCover from '@/assets/projects/eventpipe.jpg';
import merakiCover from '@/assets/projects/meraki.jpg';
import nimbusCover from '@/assets/projects/nimbus.jpg';
import rollinAsiaCover from '@/assets/projects/rollin-asia.jpg';
import tenforeCover from '@/assets/projects/tenfore-golf.jpg';
import DepthCard from '@/components/react-bits/depth-card';
import HoverPreview from '@/components/react-bits/hover-preview';
import ParticleImage from '@/components/react-bits/particle-image';
import PixelateHover from '@/components/react-bits/pixelate-hover';
import ReelGallery from '@/components/react-bits/reel-gallery';
import { FEATURED_PROJECTS } from '@/content/projects';

import { usePrefersReducedMotion } from './backgrounds';

/**
 * Image and card ideas for project covers. Pixelate Hover, Reel Gallery and Particle Image are
 * WebGL (one per story); Hover Preview and Depth Card are DOM + CSS transforms.
 * Names, kinds and years come from src/content/projects.ts.
 */
const meta = preview.meta({
  title: 'Effects Lab/Images & Cards',
  parameters: { layout: 'fullscreen' },
});

const range = (min: number, max: number, step: number) => ({ control: { type: 'range' as const, min, max, step } });
const radio = <T extends string>(options: T[]) => ({ control: { type: 'inline-radio' as const }, options });

const LABEL = 'font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase';
const COVERS = {
  Nimbus: nimbusCover,
  'TenFore Golf': tenforeCover,
  EventPipe: eventpipeCover,
  'Meraki Spa': merakiCover,
  "Rollin' Asia": rollinAsiaCover,
};

/* ------------------------------------------------------------------ */
/* Pixelate Hover                                                      */
/* ------------------------------------------------------------------ */

/** A project cover that starts pixelated and resolves under the cursor (or the reverse). WebGL. */
export const PixelateHoverCover = meta.story({
  args: {
    image: nimbusCover,
    mode: 'reveal',
    pixelSize: 18,
    cursorRadius: 160,
    falloff: 0.5,
    smoothing: 0.12,
    autoDemo: true,
    autoSpeed: 0.6,
  },
  argTypes: {
    image: { control: { type: 'select' as const }, options: Object.keys(COVERS), mapping: COVERS },
    mode: radio(['reveal', 'pixelate']),
    pixelSize: range(2, 60, 1),
    cursorRadius: range(40, 400, 5),
    falloff: range(0, 1, 0.05),
    smoothing: range(0.01, 1, 0.01),
    autoSpeed: range(0, 3, 0.05),
  },
  render: function Render(args) {
    const reduced = usePrefersReducedMotion();
    return (
      <div className="mx-auto w-full max-w-[720px] px-6 py-12">
        <p className={LABEL}>Pixelate Hover · move the pointer over the cover</p>
        <div className="mt-4 aspect-[4/3] w-full overflow-hidden border border-border/60" data-testid="pixelate-cover">
          <PixelateHover {...args} image={args.image} autoDemo={args.autoDemo && !reduced} className="size-full" />
        </div>
        <p className="mt-2.5 text-sm">
          <span className="text-foreground">Nimbus</span>
          <span className="mx-1.5 text-muted-foreground/60">/</span>
          <span className="text-muted-foreground">Contract 2026</span>
        </p>
      </div>
    );
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('pixelate-cover')).toBeVisible();
  },
});

/* ------------------------------------------------------------------ */
/* Hover Preview                                                       */
/* ------------------------------------------------------------------ */

/** A sentence naming three projects; hovering a name floats its cover next to the cursor. */
export const HoverPreviewSentence = meta.story({
  args: {
    content: 'Selected work: {0}, {1} and {2}.',
    imagePosition: 'below',
    imageWidth: 320,
    imageHeight: 240,
    maxRotation: 6,
    maxOffset: 16,
    enterSpeed: 0.35,
    exitSpeed: 0.2,
    imageBorderRadius: '4px',
    showImageShadow: true,
  },
  argTypes: {
    imagePosition: radio(['above', 'below', 'left', 'right']),
    imageWidth: range(160, 520, 10),
    imageHeight: range(120, 400, 10),
    maxRotation: range(0, 20, 1),
    maxOffset: range(0, 60, 1),
    enterSpeed: range(0.05, 1.5, 0.05),
    exitSpeed: range(0.05, 1.5, 0.05),
  },
  render: (args) => (
    <div className="mx-auto w-full max-w-[1040px] px-6 pt-24 pb-[420px]">
      <p className={LABEL}>Hover Preview · hover a project name</p>
      <div className="mt-6 max-w-[20ch] font-heading text-4xl leading-[1.2] tracking-tight text-foreground/90 sm:text-6xl">
        <HoverPreview
          {...args}
          content={args.content}
          targetClassName="text-brand underline decoration-1 underline-offset-8"
          targets={[
            { text: 'Nimbus', imageUrl: nimbusCover, altText: 'Nimbus cover' },
            { text: 'TenFore Golf', imageUrl: tenforeCover, altText: 'TenFore Golf cover' },
            { text: 'EventPipe', imageUrl: eventpipeCover, altText: 'EventPipe cover' },
          ]}
        />
      </div>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const target = canvas.getByText('Nimbus');
    await expect(target).toBeVisible();
    await userEvent.hover(target);
  },
});

/* ------------------------------------------------------------------ */
/* Reel Gallery                                                        */
/* ------------------------------------------------------------------ */

const REEL_IMAGES = [
  nimbusCover,
  tenforeCover,
  eventpipeCover,
  merakiCover,
  rollinAsiaCover,
  nimbusMacbook,
  nimbusDisplay,
  epMacbook,
  epIpadKeyboard,
  tenforeIpad,
];

/** Covers and device mockups on stacked reels: drag, scroll or use the arrow keys. WebGL. */
export const ReelGalleryCovers = meta.story({
  args: {
    rows: 3,
    rowHeight: 190,
    rowGap: 14,
    itemGap: 14,
    tilt: -6,
    arch: 0,
    autoScroll: 18,
    alternate: true,
    grayscale: 0.4,
    focusRadius: 260,
    focusStrength: 1,
    fade: 0.12,
    dim: 0.15,
    radius: 4,
    backgroundColor: '#ffffff',
  },
  argTypes: {
    rows: range(1, 5, 1),
    rowHeight: range(80, 320, 5),
    rowGap: range(0, 60, 1),
    itemGap: range(0, 60, 1),
    tilt: range(-30, 30, 1),
    arch: range(-200, 200, 5),
    autoScroll: range(0, 120, 1),
    grayscale: range(0, 1, 0.05),
    focusRadius: range(60, 600, 10),
    focusStrength: range(0, 1, 0.05),
    fade: range(0, 0.5, 0.01),
    dim: range(0, 1, 0.05),
    radius: range(0, 32, 1),
  },
  render: (args) => (
    <div className="flex w-full flex-col gap-4 py-10">
      <p className={`${LABEL} px-6`}>Reel Gallery · covers and mockups · drag or scroll</p>
      <div className="h-[680px] w-full" data-testid="reel">
        <ReelGallery {...args} images={REEL_IMAGES} className="size-full" />
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('reel')).toBeVisible();
  },
});

/* ------------------------------------------------------------------ */
/* Particle Image                                                      */
/* ------------------------------------------------------------------ */

const PARTICLE_IMAGES = { 'About photo': aboutPhoto, ...COVERS };

/** An image redrawn as flowing particles that take their colour from it. WebGL. */
export const ParticleImagePortrait = meta.story({
  args: {
    imageUrl: aboutPhoto,
    particleCount: 120000,
    particleSize: 1.4,
    particleOpacity: 0.9,
    speed: 0.6,
    noiseScale: 1,
    noiseStrength: 0.6,
    showImage: true,
    imageOpacity: 0.45,
    backgroundColor: '#ffffff',
    cursorInteraction: true,
  },
  argTypes: {
    imageUrl: { control: { type: 'select' as const }, options: Object.keys(PARTICLE_IMAGES), mapping: PARTICLE_IMAGES },
    particleCount: range(5000, 200000, 5000),
    particleSize: range(0.5, 6, 0.1),
    particleOpacity: range(0, 1, 0.05),
    speed: range(0, 3, 0.05),
    noiseScale: range(0.1, 4, 0.05),
    noiseStrength: range(0, 3, 0.05),
    imageOpacity: range(0, 1, 0.05),
    backgroundColor: { control: { type: 'color' as const } },
  },
  render: function Render(args) {
    const reduced = usePrefersReducedMotion();
    return (
      <div className="mx-auto w-full max-w-[720px] px-6 py-12">
        <p className={LABEL}>Particle Image · move the pointer through it</p>
        <div className="mt-4 aspect-[4/3] w-full overflow-hidden border border-border/60" data-testid="particle-image">
          <ParticleImage {...args} paused={reduced || args.paused} width="100%" height="100%" />
        </div>
      </div>
    );
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('particle-image')).toBeVisible();
  },
});

/* ------------------------------------------------------------------ */
/* Depth Card                                                          */
/* ------------------------------------------------------------------ */

/**
 * Depth Card ships with a heavy black scrim over the whole image. These classes keep it to a short
 * shade at the foot of the card so the light covers stay light.
 */
const LIGHT_SCRIM = '[&_.z-30]:from-black/65 [&_.z-30]:via-black/0 [&_.z-30]:via-45%';

const depthArgs = {
  width: 320,
  height: 240,
  maxRotation: 10,
  maxTranslation: 12,
  borderRadius: '6px',
  spotlight: true,
  revealAnimation: 'slide',
};
const depthArgTypes = {
  width: range(200, 520, 10),
  height: range(160, 520, 10),
  maxRotation: range(0, 30, 1),
  maxTranslation: range(0, 40, 1),
  revealAnimation: radio(['slide', 'fade', 'scale', 'none']),
};

/** Three project cards that tilt toward the cursor; the second line appears on hover. */
export const DepthCards = meta.story({
  args: depthArgs,
  argTypes: depthArgTypes,
  render: (args) => (
    <div className="mx-auto w-full max-w-[1100px] px-6 py-16">
      <p className={LABEL}>Depth Card · hover a card</p>
      <ul className="mt-6 grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURED_PROJECTS.slice(0, 3).map((p) => (
          <li key={p.id}>
            <DepthCard
              {...args}
              title={p.name}
              description={`${p.kind} ${p.year}`}
              image={p.image}
              imageAlt=""
              className={LIGHT_SCRIM}
            />
          </li>
        ))}
      </ul>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'EventPipe' })).toBeVisible();
  },
});

/** All five home page covers as depth cards, to compare with the flat grid on Scrolling Site / Home / Layouts. */
export const ProjectGridIdeas = meta.story({
  args: { ...depthArgs, width: 480, height: 360, maxRotation: 6, maxTranslation: 8 },
  argTypes: depthArgTypes,
  render: (args) => (
    <div className="mx-auto w-full max-w-[1040px] px-6 py-16">
      <p className={LABEL}>Project grid idea · depth cards</p>
      <ul className="mt-6 grid grid-cols-1 justify-items-center gap-x-4 gap-y-8 md:grid-cols-2">
        {FEATURED_PROJECTS.map((p) => (
          <li key={p.id}>
            <DepthCard
              {...args}
              title={p.name}
              description={`${p.kind} ${p.year}`}
              image={p.image}
              imageAlt=""
              className={LIGHT_SCRIM}
            />
          </li>
        ))}
      </ul>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('heading', { level: 3 })).toHaveLength(FEATURED_PROJECTS.length);
  },
});

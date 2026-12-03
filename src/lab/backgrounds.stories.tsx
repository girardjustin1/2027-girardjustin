import type { ReactNode } from 'react';
import { expect } from 'storybook/test';

import preview from '../../.storybook/preview';

import {
  AURORA_BEAM_LIGHT,
  BLINKING_DOTS_LIGHT,
  CIRCUIT_FLASH_LIGHT,
  CONTOUR_TIDE_LIGHT,
  DAPPLED_LIGHT_LIGHT,
  DOTTED_WAVES_LIGHT,
  LIGHT_DROPLETS_LIGHT,
  LabAuroraBeam,
  LabBlinkingDots,
  LabCircuitFlash,
  LabContourTide,
  LabDappledLight,
  LabDottedWaves,
  LabLightDroplets,
  LabPixelRain,
  LabRisingParticles,
  LabThinkingDots,
  PIXEL_RAIN_LIGHT,
  RISING_PARTICLES_LIGHT,
  THINKING_DOTS_LIGHT,
} from './backgrounds';

/**
 * Playground: each React Bits background alone in a 600px panel, starting from the Lab's white-page
 * tuning. Use Controls to change speed, density and colours. One WebGL effect per story.
 * In dark theme the colour controls still show the light values; change one to override the dark preset.
 */
const meta = preview.meta({
  title: 'Effects Lab/Backgrounds',
  parameters: { layout: 'fullscreen' },
});

const range = (min: number, max: number, step: number) => ({ control: { type: 'range' as const, min, max, step } });
const color = { control: { type: 'color' as const } };
const select = <T extends string>(options: T[]) => ({ control: { type: 'select' as const }, options });

/** 600px panel with the home headline over the effect, to judge readability. */
function Panel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="relative h-[600px] w-full overflow-hidden bg-background" data-testid="lab-panel">
      <div aria-hidden className="absolute inset-0">
        {children}
      </div>
      <div className="pointer-events-none relative mx-auto flex h-full max-w-[1040px] flex-col justify-center px-6">
        <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">{label}</p>
        <p className="mt-4 max-w-[18ch] font-heading text-4xl leading-[1.12] tracking-tight text-foreground/90 sm:text-6xl">
          I design products and build the design systems behind them.
        </p>
      </div>
    </div>
  );
}

const panelIsVisible = async ({ canvas }: { canvas: { getByTestId: (id: string) => HTMLElement } }) => {
  await expect(canvas.getByTestId('lab-panel')).toBeVisible();
};

export const ContourTide = meta.story({
  args: CONTOUR_TIDE_LIGHT,
  argTypes: {
    speed: range(0, 2, 0.05),
    density: range(0.3, 2, 0.05),
    particleSize: range(0.5, 3, 0.05),
    waveHeight: range(0, 3, 0.05),
    choppiness: range(0, 1, 0.05),
    wavelength: range(0.5, 3, 0.05),
    windAngle: range(-90, 90, 1),
    horizon: range(0, 1, 0.01),
    fog: range(0, 1, 0.05),
    glow: range(0, 1, 0.05),
    foam: range(0, 2, 0.05),
    backgroundColor: color,
  },
  render: (args) => (
    <Panel label="Contour Tide">
      <LabContourTide {...args} />
    </Panel>
  ),
  play: panelIsVisible,
});

export const DottedWaves = meta.story({
  args: DOTTED_WAVES_LIGHT,
  argTypes: {
    pattern: select(['noise', 'wave', 'rings', 'spiral']),
    shape: select(['circle', 'ring', 'square', 'diamond']),
    spacing: range(8, 48, 1),
    size: range(1, 10, 0.5),
    jump: range(0, 8, 0.5),
    speed: range(-1, 1, 0.02),
    frequency: range(0.01, 0.3, 0.01),
    turbulence: range(0, 2, 0.05),
    tilt: range(0, 80, 1),
    perspective: range(0.5, 3, 0.05),
    centerY: range(-1, 1, 0.05),
    opacity: range(0, 1, 0.05),
    fade: range(0, 1, 0.05),
    backgroundColor: color,
  },
  render: (args) => (
    <Panel label="Dotted Waves">
      <LabDottedWaves {...args} />
    </Panel>
  ),
  play: panelIsVisible,
});

export const PixelRain = meta.story({
  args: PIXEL_RAIN_LIGHT,
  argTypes: {
    color,
    hotColor: color,
    backgroundColor: color,
    direction: select(['down', 'up']),
    columnWidth: range(1, 16, 1),
    speed: range(0, 2, 0.02),
    trail: range(1, 16, 0.5),
    scatter: range(0, 6, 0.1),
    waveAmplitude: range(0, 2, 0.05),
    ambient: range(0, 0.5, 0.01),
    brightness: range(0, 2, 0.05),
    opacity: range(0, 1, 0.05),
  },
  render: (args) => (
    <Panel label="Pixel Rain">
      <LabPixelRain {...args} />
    </Panel>
  ),
  play: panelIsVisible,
});

export const RisingParticles = meta.story({
  args: RISING_PARTICLES_LIGHT,
  argTypes: {
    color,
    farColor: color,
    backgroundColor: color,
    count: range(10, 300, 5),
    speed: range(0, 3, 0.05),
    minSize: range(0.002, 0.06, 0.002),
    maxSize: range(0.005, 0.15, 0.005),
    sway: range(0, 0.3, 0.01),
    depth: range(0, 1, 0.05),
    glow: range(0, 2, 0.05),
    gain: range(0, 2, 0.05),
    opacity: range(0, 1, 0.05),
  },
  render: (args) => (
    <Panel label="Rising Particles">
      <LabRisingParticles {...args} />
    </Panel>
  ),
  play: panelIsVisible,
});

export const ThinkingDots = meta.story({
  args: THINKING_DOTS_LIGHT,
  argTypes: {
    color,
    accentColor: color,
    backgroundColor: color,
    speed: range(0, 3, 0.05),
    spacing: range(0.02, 0.12, 0.002),
    dotSize: range(0, 0.1, 0.002),
    dotGain: range(0, 0.3, 0.005),
    ambient: range(0, 1, 0.02),
    intensity: range(0, 1.5, 0.05),
    glow: range(0, 0.2, 0.005),
    opacity: range(0, 1, 0.05),
  },
  render: (args) => (
    <Panel label="Thinking Dots">
      <LabThinkingDots {...args} />
    </Panel>
  ),
  play: panelIsVisible,
});

export const BlinkingDots = meta.story({
  args: BLINKING_DOTS_LIGHT,
  argTypes: {
    colorFrom: color,
    colorTo: color,
    backgroundColor: color,
    density: range(4, 60, 1),
    coverage: range(0, 1, 0.05),
    dotSize: range(0.2, 3, 0.05),
    twinkle: range(0, 1, 0.05),
    twinkleSpeed: range(0, 3, 0.05),
    driftSpeed: range(0, 0.1, 0.002),
    driftAngle: range(0, 360, 5),
    brightness: range(0, 2, 0.05),
    opacity: range(0, 1, 0.05),
  },
  render: (args) => (
    <Panel label="Blinking Dots">
      <LabBlinkingDots {...args} />
    </Panel>
  ),
  play: panelIsVisible,
});

export const CircuitFlash = meta.story({
  args: CIRCUIT_FLASH_LIGHT,
  argTypes: {
    backgroundColor: color,
    shape: select(['rect', 'square', 'dot', 'diamond']),
    cellSize: range(4, 20, 1),
    coverage: range(0, 1, 0.02),
    brightness: range(0, 2, 0.05),
    twinkle: range(0, 2, 0.05),
    signals: range(0, 2, 0.05),
    points: range(0, 48, 1),
    labels: range(0, 12, 1),
    rays: range(0, 1, 0.05),
    grid: range(0, 1, 0.05),
    glow: range(0, 2, 0.05),
    speed: range(0, 2, 0.05),
  },
  render: (args) => (
    <Panel label="Circuit Flash">
      <LabCircuitFlash {...args} />
    </Panel>
  ),
  play: panelIsVisible,
});

export const DappledLight = meta.story({
  args: DAPPLED_LIGHT_LIGHT,
  argTypes: {
    backgroundColor: color,
    plant: select(['ficus', 'olive', 'palm', 'fern']),
    placement: select(['top-right', 'top-left', 'right', 'left', 'bottom-right', 'bottom-left']),
    scale: range(0.4, 2, 0.05),
    density: range(0.3, 2, 0.05),
    softness: range(0, 2, 0.05),
    shadowStrength: range(0, 1.5, 0.05),
    wind: range(0, 1.5, 0.05),
    windSpeed: range(0, 2, 0.05),
    clouds: range(0, 1, 0.05),
    grain: range(0, 1, 0.05),
  },
  render: (args) => (
    <Panel label="Dappled Light">
      <LabDappledLight {...args} />
    </Panel>
  ),
  play: panelIsVisible,
});

export const LightDroplets = meta.story({
  args: LIGHT_DROPLETS_LIGHT,
  argTypes: {
    color,
    columnCount: range(8, 160, 1),
    speed: range(0, 1.5, 0.02),
    stretch: range(0.05, 1, 0.01),
    trailLength: range(5, 120, 1),
    intensity: range(0, 2, 0.05),
    thickness: range(0.05, 1, 0.01),
    rotation: range(0, 360, 5),
    quality: select(['low', 'medium', 'high']),
  },
  render: (args) => (
    <Panel label="Light Droplets">
      <LabLightDroplets {...args} />
    </Panel>
  ),
  play: panelIsVisible,
});

export const AuroraBeam = meta.story({
  args: AURORA_BEAM_LIGHT,
  argTypes: {
    color,
    midColor: color,
    deepColor: color,
    backgroundColor: color,
    speed: range(0, 3, 0.05),
    sheets: range(1, 9, 1),
    amplitude: range(0, 0.4, 0.01),
    thickness: range(0.01, 0.2, 0.005),
    tail: range(0, 0.6, 0.01),
    position: range(-0.5, 0.5, 0.01),
    slant: range(-0.5, 0.5, 0.01),
    rays: range(0, 1, 0.05),
    gain: range(0, 3, 0.05),
    opacity: range(0, 1, 0.05),
  },
  render: (args) => (
    <Panel label="Aurora Beam">
      <LabAuroraBeam {...args} />
    </Panel>
  ),
  play: panelIsVisible,
});

import { useEffect, useState, useSyncExternalStore, type ComponentType, type ReactNode } from 'react';

import AuroraBeam, { type AuroraBeamProps } from '@/components/react-bits/aurora-beam';
import BlinkingDots, { type BlinkingDotsProps } from '@/components/react-bits/blinking-dots';
import CircuitFlash, { type CircuitFlashProps } from '@/components/react-bits/circuit-flash';
import ContourTide, { type ContourTideProps } from '@/components/react-bits/contour-tide';
import DappledLight, { type DappledLightProps } from '@/components/react-bits/dappled-light';
import DottedWaves, { type DottedWavesProps } from '@/components/react-bits/dotted-waves';
import LightDroplets, { type LightDropletsProps } from '@/components/react-bits/light-droplets';
import PixelRain, { type PixelRainProps } from '@/components/react-bits/pixel-rain';
import RisingParticles, { type RisingParticlesProps } from '@/components/react-bits/rising-particles';
import ThinkingDots, { type ThinkingDotsProps } from '@/components/react-bits/thinking-dots';
import { cn } from '@/lib/utils';

/**
 * Lab backgrounds: every React Bits background installed in this repo, tuned for Justin's white,
 * editorial home page (light grey / slate ink, a little brand green), with a dark preset for the
 * toolbar's Theme switch. Each one fills its container.
 *
 * React Bits rule: one WebGL effect per viewport. All ten are WebGL, so mount one at a time.
 */

const BRAND = '#21bd78';
const PAGE_LIGHT = '#ffffff';
const PAGE_DARK = '#0a0a0a';

/* ------------------------------------------------------------------ */
/* Environment hooks                                                   */
/* ------------------------------------------------------------------ */

/** True while the `.dark` class is on <html> (Storybook toolbar Theme, or the app's toggle). */
export function useIsDark() {
  const [dark, setDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.classList.contains('dark'),
  );
  useEffect(() => {
    const root = document.documentElement;
    const obs = new MutationObserver(() => setDark(root.classList.contains('dark')));
    obs.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);
  return dark;
}

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReduced(onChange: () => void) {
  const media = window.matchMedia(REDUCED_QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

/** Some React Bits backgrounds do not check prefers-reduced-motion; the Lab pauses those itself. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

/**
 * Theme preset + overrides. In dark mode an override that still equals the light preset counts as
 * "not changed", so Storybook controls (which start on the light values) do not fight the dark preset.
 */
function usePreset<P extends object>(light: P, darkDiff: Partial<P>, overrides: Partial<P>): P {
  const dark = useIsDark();
  const merged: P = dark ? { ...light, ...darkDiff } : { ...light };
  for (const key of Object.keys(overrides) as (keyof P)[]) {
    const value = overrides[key];
    if (value === undefined) continue;
    if (dark && key in darkDiff && JSON.stringify(value) === JSON.stringify(light[key])) continue;
    merged[key] = value as P[keyof P];
  }
  return merged;
}

/* ------------------------------------------------------------------ */
/* Presets (light first, dark as a diff)                               */
/* ------------------------------------------------------------------ */

/** Same look as TideBackdrop on Scrolling Site / Home / Layouts → With Contour Tide, with fixed (non-random) waves. */
export const CONTOUR_TIDE_LIGHT: ContourTideProps = {
  backgroundColor: PAGE_LIGHT,
  colors: ['#b4bbc9', '#3f4756'],
  density: 1,
  particleSize: 1.25,
  seed: 0,
  waveHeight: 1.1,
  choppiness: 0.7,
  wavelength: 1.3,
  windAngle: 0,
  horizon: 0.3,
  fog: 0.75,
  glow: 0.3,
  foam: 1,
  speed: 0.45,
  parallax: 0.4,
  swell: 0.6,
};
const CONTOUR_TIDE_DARK: Partial<ContourTideProps> = {
  backgroundColor: PAGE_DARK,
  colors: ['#4a4a58', '#c4c4d2'],
};

export const DOTTED_WAVES_LIGHT: DottedWavesProps = {
  backgroundColor: PAGE_LIGHT,
  colors: ['#d5d9e1', '#5f6877'],
  pattern: 'noise',
  spacing: 22,
  size: 2.6,
  jump: 3,
  speed: 0.16,
  frequency: 0.06,
  turbulence: 0.2,
  drift: 0.05,
  tilt: 66,
  perspective: 1,
  centerY: 0.35,
  shrink: 1,
  depth: 0.5,
  opacity: 0.8,
  fade: 0.35,
  softness: 0.1,
};
const DOTTED_WAVES_DARK: Partial<DottedWavesProps> = {
  backgroundColor: PAGE_DARK,
  colors: ['#3a3f4b', '#aab2c0'],
};

export const PIXEL_RAIN_LIGHT: PixelRainProps = {
  backgroundColor: PAGE_LIGHT,
  color: '#a3abb8',
  hotColor: '#57c795',
  columnWidth: 3,
  speed: 0.12,
  scatter: 2.5,
  waveFrequency: 0.2,
  waveAmplitude: 0.6,
  trail: 9,
  ambient: 0,
  brightness: 0.8,
  opacity: 0.7,
  vignette: 0,
  gamma: 1.2,
};
const PIXEL_RAIN_DARK: Partial<PixelRainProps> = {
  backgroundColor: PAGE_DARK,
  color: '#6b7482',
};

export const RISING_PARTICLES_LIGHT: RisingParticlesProps = {
  backgroundColor: PAGE_LIGHT,
  color: '#9aa3b2',
  farColor: '#c9ced7',
  count: 90,
  speed: 0.45,
  minSize: 0.012,
  maxSize: 0.04,
  sway: 0.05,
  depth: 0.65,
  coreSize: 0.6,
  glow: 0.1,
  gain: 0.9,
  bloom: 0,
  grain: 0,
  vignette: 0,
  opacity: 1,
  coreSoftness: 0.6,
  glowFalloff: 4,
};
const RISING_PARTICLES_DARK: Partial<RisingParticlesProps> = {
  backgroundColor: PAGE_DARK,
  color: '#c4cad4',
  farColor: '#5b6472',
};

export const THINKING_DOTS_LIGHT: ThinkingDotsProps = {
  backgroundColor: PAGE_LIGHT,
  color: '#a3abb8',
  accentColor: '#6fd3a6',
  speed: 0.55,
  spacing: 0.05,
  dotSize: 0.035,
  dotGain: 0.06,
  ambient: 0.45,
  intensity: 0.5,
  glow: 0,
  grain: 0,
  vignette: 0,
  opacity: 1,
};
const THINKING_DOTS_DARK: Partial<ThinkingDotsProps> = {
  backgroundColor: PAGE_DARK,
  color: '#6b7482',
};

export const BLINKING_DOTS_LIGHT: BlinkingDotsProps = {
  backgroundColor: PAGE_LIGHT,
  colorFrom: '#cdd2da',
  colorTo: '#8f99a8',
  density: 20,
  coverage: 0.75,
  dotSize: 0.9,
  twinkle: 0.45,
  twinkleSpeed: 0.8,
  driftSpeed: 0.01,
  vignette: 0,
  brightness: 0.7,
  opacity: 1,
};
const BLINKING_DOTS_DARK: Partial<BlinkingDotsProps> = {
  backgroundColor: PAGE_DARK,
  colorFrom: '#5b6472',
  colorTo: '#d5d9e1',
};

/** A white background switches Circuit Flash to ink mode (dark cells, lines and labels). */
export const CIRCUIT_FLASH_LIGHT: CircuitFlashProps = {
  backgroundColor: PAGE_LIGHT,
  colors: ['#7c8797', BRAND],
  shape: 'rect',
  cellSize: 9,
  coverage: 0.4,
  brightness: 0.6,
  twinkle: 0.7,
  signals: 0.7,
  points: 6,
  labels: 0,
  rays: 0.2,
  regions: false,
  status: false,
  grid: 0.3,
  glow: 0.4,
  speed: 0.7,
  target: [0.72, 0.4],
};
const CIRCUIT_FLASH_DARK: Partial<CircuitFlashProps> = {
  backgroundColor: PAGE_DARK,
  colors: ['#8a94a3', BRAND],
};

/** Light backgrounds get leaf shadows on a sunlit wall; dark ones get light in a dark room. */
export const DAPPLED_LIGHT_LIGHT: DappledLightProps = {
  backgroundColor: PAGE_LIGHT,
  plant: 'olive',
  placement: 'top-right',
  scale: 1,
  density: 1,
  softness: 1,
  shadowStrength: 0.55,
  shadowColor: '#aab2c2',
  wind: 0.5,
  windSpeed: 0.8,
  clouds: 0.2,
  grain: 0.15,
};
const DAPPLED_LIGHT_DARK: Partial<DappledLightProps> = {
  backgroundColor: PAGE_DARK,
  lightColor: '#c9cfda',
  intensity: 0.15,
  bloom: 0.2,
};

/**
 * Light Droplets is additive light, so it cannot draw grey ink on white by itself. In light mode
 * the Lab renders it opaque on black and inverts it with a CSS filter: `color` here is the ink you
 * see, and the wrapper passes its inverse to the shader.
 */
export const LIGHT_DROPLETS_LIGHT: LightDropletsProps = {
  color: '#7c8797',
  columnCount: 72,
  speed: 0.18,
  stretch: 0.25,
  trailLength: 50,
  intensity: 0.2,
  thickness: 0.2,
  rotation: 0,
  quality: 'medium',
  maxFPS: 60,
};
const LIGHT_DROPLETS_DARK: Partial<LightDropletsProps> = {
  color: '#8a94a3',
  intensity: 0.22,
};

export const AURORA_BEAM_LIGHT: AuroraBeamProps = {
  backgroundColor: PAGE_LIGHT,
  color: '#86dcb4',
  midColor: '#a5cdf0',
  deepColor: '#cfd4de',
  speed: 0.5,
  sheets: 4,
  amplitude: 0.12,
  thickness: 0.05,
  tail: 0.22,
  position: 0.18,
  slant: 0.1,
  rays: 0.35,
  gain: 1.2,
  hueDrift: 0.6,
  grain: 0,
  opacity: 0.9,
};
const AURORA_BEAM_DARK: Partial<AuroraBeamProps> = {
  backgroundColor: PAGE_DARK,
  color: '#34d399',
  midColor: '#5b8fb0',
  deepColor: '#5b6472',
  opacity: 0.55,
};

/* ------------------------------------------------------------------ */
/* Tuned components                                                    */
/* ------------------------------------------------------------------ */

const FILL = 'h-full w-full';

export function LabContourTide(props: Partial<ContourTideProps>) {
  const p = usePreset(CONTOUR_TIDE_LIGHT, CONTOUR_TIDE_DARK, props);
  return <ContourTide {...p} className={cn(FILL, props.className)} />;
}

export function LabDottedWaves(props: Partial<DottedWavesProps>) {
  const p = usePreset(DOTTED_WAVES_LIGHT, DOTTED_WAVES_DARK, props);
  return <DottedWaves {...p} className={cn(FILL, props.className)} />;
}

export function LabPixelRain(props: Partial<PixelRainProps>) {
  const p = usePreset(PIXEL_RAIN_LIGHT, PIXEL_RAIN_DARK, props);
  return <PixelRain {...p} className={cn(FILL, props.className)} />;
}

export function LabRisingParticles(props: Partial<RisingParticlesProps>) {
  const reduced = usePrefersReducedMotion();
  const p = usePreset(RISING_PARTICLES_LIGHT, RISING_PARTICLES_DARK, props);
  return <RisingParticles {...p} paused={reduced || p.paused} className={cn(FILL, props.className)} />;
}

export function LabThinkingDots(props: Partial<ThinkingDotsProps>) {
  const reduced = usePrefersReducedMotion();
  const p = usePreset(THINKING_DOTS_LIGHT, THINKING_DOTS_DARK, props);
  return <ThinkingDots {...p} paused={reduced || p.paused} className={cn(FILL, props.className)} />;
}

export function LabBlinkingDots(props: Partial<BlinkingDotsProps>) {
  const p = usePreset(BLINKING_DOTS_LIGHT, BLINKING_DOTS_DARK, props);
  return <BlinkingDots {...p} className={cn(FILL, props.className)} />;
}

export function LabCircuitFlash(props: Partial<CircuitFlashProps>) {
  const p = usePreset(CIRCUIT_FLASH_LIGHT, CIRCUIT_FLASH_DARK, props);
  return <CircuitFlash {...p} className={cn(FILL, props.className)} />;
}

export function LabDappledLight(props: Partial<DappledLightProps>) {
  const p = usePreset(DAPPLED_LIGHT_LIGHT, DAPPLED_LIGHT_DARK, props);
  return <DappledLight {...p} className={cn(FILL, props.className)} />;
}

/** #rrggbb → its inverse, so a CSS `invert(1)` filter brings the requested colour back. */
function invertHex(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return hex;
  const n = 0xffffff - parseInt(m[1], 16);
  return `#${n.toString(16).padStart(6, '0')}`;
}

export function LabLightDroplets(props: Partial<LightDropletsProps>) {
  const dark = useIsDark();
  const reduced = usePrefersReducedMotion();
  const p = usePreset(LIGHT_DROPLETS_LIGHT, LIGHT_DROPLETS_DARK, props);
  const speed = reduced ? 0 : p.speed;
  return dark ? (
    <LightDroplets {...p} speed={speed} transparent className={cn(FILL, props.className)} />
  ) : (
    <div className={cn(FILL, 'bg-white')} style={{ filter: 'invert(1)' }}>
      <LightDroplets
        {...p}
        speed={speed}
        color={invertHex(p.color ?? '#7c8797')}
        transparent={false}
        className={cn(FILL, props.className)}
      />
    </div>
  );
}

export function LabAuroraBeam(props: Partial<AuroraBeamProps>) {
  const reduced = usePrefersReducedMotion();
  const p = usePreset(AURORA_BEAM_LIGHT, AURORA_BEAM_DARK, props);
  return <AuroraBeam {...p} paused={reduced || p.paused} className={cn(FILL, props.className)} />;
}

/* ------------------------------------------------------------------ */
/* Registry                                                            */
/* ------------------------------------------------------------------ */

export type LabBackgroundId =
  | 'contour-tide'
  | 'dotted-waves'
  | 'pixel-rain'
  | 'rising-particles'
  | 'thinking-dots'
  | 'blinking-dots'
  | 'circuit-flash'
  | 'dappled-light'
  | 'light-droplets'
  | 'aurora-beam';

export type LabBackground = {
  id: LabBackgroundId;
  name: string;
  /** Renderer. All ten are WebGL: keep one per viewport. */
  kind: string;
  /**
   * Approximate added weight, gzipped, per React Bits: ~155 KB is three.js alone, ~200 KB adds
   * react-three-fiber. The libraries are shared, so the cost is paid once however many are used.
   */
  weight: string;
  /** Who handles prefers-reduced-motion. */
  reducedMotion: 'built in' | 'paused by the Lab';
  /** One line on what it looks like. */
  blurb: string;
  /** The tuned background, filling its container. */
  Component: ComponentType;
  /** Ready-made element, e.g. for `<HomePage backdropSlot={...} />`. */
  element: ReactNode;
};

const R3F = '~200 KB gz';
const THREE_ONLY = '~155 KB gz';

export const LAB_BACKGROUNDS: LabBackground[] = [
  {
    id: 'contour-tide',
    name: 'Contour Tide',
    kind: 'WebGL',
    weight: R3F,
    reducedMotion: 'built in',
    blurb: 'A particle ocean with a horizon. The current pick.',
    Component: LabContourTide,
    element: <LabContourTide />,
  },
  {
    id: 'dotted-waves',
    name: 'Dotted Waves',
    kind: 'WebGL',
    weight: THREE_ONLY,
    reducedMotion: 'built in',
    blurb: 'A tilted grid of dots rolling in slow swells.',
    Component: LabDottedWaves,
    element: <LabDottedWaves />,
  },
  {
    id: 'pixel-rain',
    name: 'Pixel Rain',
    kind: 'WebGL',
    weight: R3F,
    reducedMotion: 'built in',
    blurb: 'Thin pixel streaks falling in columns, with a green tip.',
    Component: LabPixelRain,
    element: <LabPixelRain />,
  },
  {
    id: 'rising-particles',
    name: 'Rising Particles',
    kind: 'WebGL',
    weight: R3F,
    reducedMotion: 'paused by the Lab',
    blurb: 'Soft grey motes drifting upward.',
    Component: LabRisingParticles,
    element: <LabRisingParticles />,
  },
  {
    id: 'thinking-dots',
    name: 'Thinking Dots',
    kind: 'WebGL',
    weight: R3F,
    reducedMotion: 'paused by the Lab',
    blurb: 'A dot grid that swells under a drifting cloud, green at its centre.',
    Component: LabThinkingDots,
    element: <LabThinkingDots />,
  },
  {
    id: 'blinking-dots',
    name: 'Blinking Dots',
    kind: 'WebGL',
    weight: R3F,
    reducedMotion: 'built in',
    blurb: 'Scattered dots that twinkle and drift.',
    Component: LabBlinkingDots,
    element: <LabBlinkingDots />,
  },
  {
    id: 'circuit-flash',
    name: 'Circuit Flash',
    kind: 'WebGL + 2D canvas overlay',
    weight: THREE_ONLY,
    reducedMotion: 'built in',
    blurb: 'A dot-matrix field with tracking boxes and signals.',
    Component: LabCircuitFlash,
    element: <LabCircuitFlash />,
  },
  {
    id: 'dappled-light',
    name: 'Dappled Light',
    kind: 'WebGL',
    weight: THREE_ONLY,
    reducedMotion: 'built in',
    blurb: 'Leaf shadows swaying on a sunlit wall.',
    Component: LabDappledLight,
    element: <LabDappledLight />,
  },
  {
    id: 'light-droplets',
    name: 'Light Droplets',
    kind: 'WebGL',
    weight: THREE_ONLY,
    reducedMotion: 'paused by the Lab',
    blurb: 'Falling streaks in columns (inverted to ink on white).',
    Component: LabLightDroplets,
    element: <LabLightDroplets />,
  },
  {
    id: 'aurora-beam',
    name: 'Aurora Beam',
    kind: 'WebGL',
    weight: R3F,
    reducedMotion: 'paused by the Lab',
    blurb: 'A pale band of aurora light across the hero.',
    Component: LabAuroraBeam,
    element: <LabAuroraBeam />,
  },
];

export const LAB_BACKGROUNDS_BY_ID = Object.fromEntries(LAB_BACKGROUNDS.map((b) => [b.id, b])) as Record<
  LabBackgroundId,
  LabBackground
>;

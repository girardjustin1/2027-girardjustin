import type { ReactNode } from 'react';
import { expect } from 'storybook/test';

import preview from '../../.storybook/preview';

import { AppDock } from '@/components/app-dock/app-dock';
import InstrumentDial, { type DialStat } from '@/components/react-bits/instrument-dial';
import StardustCursor from '@/components/react-bits/stardust-cursor';
import { HOME_STATEMENT } from '@/content/home-props';

import { useIsDark } from './backgrounds';

/**
 * Stat dials, a cursor trail and the Dock.
 * Instrument Dial is a 2D canvas (no dependencies); Stardust Cursor is WebGL and desktop-pointer only.
 */
const meta = preview.meta({
  title: 'Effects Lab/Stats & Cursor',
  parameters: { layout: 'fullscreen' },
});

const range = (min: number, max: number, step: number) => ({ control: { type: 'range' as const, min, max, step } });
const radio = <T extends string>(options: T[]) => ({ control: { type: 'inline-radio' as const }, options });
const color = { control: { type: 'color' as const } };

const LABEL = 'font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase';
const BRAND = '#21bd78';

/**
 * Real numbers only. `max` is just the dial's scale, not a claim.
 * Nimbus: src/content/case-studies/nimbus.ts (its numbers still need Justin's OK before publishing).
 */
const NIMBUS_STATS: DialStat[] = [
  { label: 'DAS review rounds', value: 6, max: 6 },
  { label: 'Screens in the prototype', value: 92, max: 100 },
  { label: 'Components themed', value: 42, max: 50 },
];

/** EventPipe: Profile and Team/eventpipe-case-study-findings-2026-12-01.md. */
const EVENTPIPE_STATS: DialStat[] = [
  { label: 'Presto components', value: 51, max: 100 },
  { label: 'Admin components', value: 97, max: 100 },
  { label: 'Fastest request to prototype', value: 43, max: 60, unit: ' min' },
];

const dialArgs = {
  accentColor: BRAND,
  size: 220,
  gap: 32,
  numerals: false,
  hand: true,
  trail: 0.55,
  duration: 1600,
  bounce: 0.3,
  stagger: 140,
  motion: 'sweep',
  live: false,
  replayOnClick: true,
};
const dialArgTypes = {
  variant: radio(['gauge', 'chrono', 'meter']),
  motion: radio(['sweep', 'tick']),
  accentColor: color,
  size: range(120, 360, 10),
  gap: range(0, 80, 2),
  trail: range(0, 1, 0.05),
  duration: range(200, 4000, 100),
  bounce: range(0, 1, 0.05),
  stagger: range(0, 600, 20),
};

const DialFrame = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-8 px-6 py-16">
    <p className={LABEL}>{label} · click a dial to replay</p>
    {children}
  </div>
);

/** Nimbus numbers on the 270° gauge. */
export const NimbusGauge = meta.story({
  args: { ...dialArgs, variant: 'gauge' },
  argTypes: dialArgTypes,
  render: (args) => (
    <DialFrame label="Instrument Dial · gauge · Nimbus">
      <InstrumentDial {...args} stats={NIMBUS_STATS} />
    </DialFrame>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Nimbus/)).toBeVisible();
  },
});

/** EventPipe numbers on the full-circle chrono dial, moving tick by tick. */
export const EventPipeChrono = meta.story({
  args: { ...dialArgs, variant: 'chrono', motion: 'tick' },
  argTypes: dialArgTypes,
  render: (args) => (
    <DialFrame label="Instrument Dial · chrono · EventPipe">
      <InstrumentDial {...args} stats={EVENTPIPE_STATS} />
    </DialFrame>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/EventPipe/)).toBeVisible();
  },
});

/** Nimbus numbers on the half-circle meter, with scale numerals. */
export const NimbusMeter = meta.story({
  args: { ...dialArgs, variant: 'meter', numerals: true },
  argTypes: dialArgTypes,
  render: (args) => (
    <DialFrame label="Instrument Dial · meter · Nimbus">
      <InstrumentDial {...args} stats={NIMBUS_STATS} />
    </DialFrame>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Nimbus/)).toBeVisible();
  },
});

/**
 * Stardust Cursor over a hero panel: dust follows the pointer and a click fires a puff.
 * Uses ink dust on white and light dust in dark theme. It autoplays a stroke while the pointer is away.
 */
export const StardustCursorHero = meta.story({
  args: {
    colors: [BRAND, '#64748b'],
    dotSize: 2.2,
    density: 1.2,
    spread: 56,
    life: 2.2,
    force: 1,
    swirl: 0.5,
    turbulence: 0.6,
    opacity: 0.9,
    puff: true,
    autoplay: true,
    autoplaySpeed: 0.7,
    intro: true,
  },
  argTypes: {
    blend: radio(['ink', 'light']),
    shape: radio(['round', 'square']),
    dotSize: range(0.5, 6, 0.1),
    density: range(0.2, 3, 0.1),
    spread: range(16, 200, 2),
    life: range(0.5, 6, 0.1),
    force: range(0, 3, 0.05),
    swirl: range(0, 2, 0.05),
    turbulence: range(0, 2, 0.05),
    opacity: range(0, 1, 0.05),
    autoplaySpeed: range(0.1, 3, 0.05),
  },
  render: function Render(args) {
    const dark = useIsDark();
    return (
      <div className="h-[640px] w-full bg-background" data-testid="stardust-hero">
        <StardustCursor {...args} blend={args.blend ?? (dark ? 'light' : 'ink')} className="h-full w-full">
          <div className="pointer-events-none mx-auto flex h-full max-w-[1040px] flex-col justify-center px-6">
            <p className={LABEL}>Stardust Cursor · move the pointer, click for a puff</p>
            <p className="mt-4 max-w-[18ch] font-heading text-4xl leading-[1.12] tracking-tight text-foreground/90 sm:text-6xl">
              {HOME_STATEMENT}
            </p>
          </div>
        </StardustCursor>
      </div>
    );
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('stardust-hero')).toBeVisible();
  },
});

/** The app Dock (the existing AppDock wrapper over React Bits Dock) at the foot of a white panel. */
export const Dock = meta.story({
  args: {
    theme: 'light',
    position: 'bottom',
    baseItemSize: 52,
    magnification: 80,
    running: true,
    linkOut: false,
  },
  argTypes: {
    theme: radio(['light', 'dark']),
    position: radio(['bottom', 'top', 'left', 'right']),
    baseItemSize: range(32, 96, 2),
    magnification: range(32, 140, 2),
  },
  render: (args) => (
    <div className="flex h-[460px] w-full flex-col bg-background">
      <div className="mx-auto w-full max-w-[1040px] px-6 pt-16">
        <p className={LABEL}>Dock · the apps Justin works in · hover to magnify</p>
      </div>
      <div className="min-h-0 flex-1">
        <AppDock {...args} />
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Dock/)).toBeVisible();
  },
});

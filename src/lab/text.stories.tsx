import { expect } from 'storybook/test';

import preview from '../../.storybook/preview';

import ThreeDTextReveal from '@/components/react-bits/3d-text-reveal';
import CipherReveal from '@/components/react-bits/cipher-reveal';
import TextMorph from '@/components/react-bits/text-morph';
import { HOME_STATEMENT } from '@/content/home-props';

/**
 * Text effect playgrounds. Headline effects on the real home page are handled in Scrolling Site / Home / Intro Effects;
 * these are standalone so each effect can be judged on its own.
 */
const meta = preview.meta({
  title: 'Effects Lab/Text',
  parameters: { layout: 'fullscreen' },
});

/** Labels that already exist on the site (nav + the work section label). */
const SECTION_HEADINGS = ['Selected work', 'About', 'Resume'];

const range = (min: number, max: number, step: number) => ({ control: { type: 'range' as const, min, max, step } });
const radio = <T extends string>(options: T[]) => ({ control: { type: 'inline-radio' as const }, options });

const H1 = 'max-w-[18ch] font-heading text-4xl leading-[1.12] font-normal tracking-tight text-foreground/90 sm:text-6xl';
const LABEL = 'font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase';

/* ------------------------------------------------------------------ */
/* Cipher Reveal                                                       */
/* ------------------------------------------------------------------ */

/** Cipher Reveal on the intro line: characters decode from scrambled glyphs. Hover to scramble a trail. */
export const CipherRevealIntro = meta.story({
  args: {
    text: HOME_STATEMENT,
    order: 'left',
    from: 'scrambled',
    trigger: 'mount',
    hover: 'trail',
    duration: 1.6,
    scramble: 0.6,
    rate: 30,
    loop: false,
    interval: 4,
  },
  argTypes: {
    order: radio(['left', 'right', 'center', 'random']),
    from: radio(['blank', 'scrambled']),
    trigger: radio(['mount', 'view', 'manual']),
    hover: radio(['trail', 'replay', 'none']),
    duration: range(0.2, 5, 0.1),
    scramble: range(0, 1, 0.05),
    rate: range(5, 60, 1),
    interval: range(1, 10, 0.5),
  },
  render: (args) => (
    <div className="mx-auto w-full max-w-[1040px] px-6 py-24">
      <h1 className={H1}>
        <CipherReveal
          // Remount when a setting changes so the reveal replays.
          key={JSON.stringify(args)}
          align="left"
          fontSize="inherit"
          fontWeight={400}
          letterSpacing="-0.025em"
          lineHeight={1.12}
          {...args}
        />
      </h1>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
  },
});

/** Cipher Reveal on small section labels and on section headings, decoding as they scroll into view. */
export const CipherRevealSectionHeadings = meta.story({
  args: { order: 'left', from: 'blank', duration: 0.9, hover: 'replay' },
  argTypes: {
    order: radio(['left', 'right', 'center', 'random']),
    from: radio(['blank', 'scrambled']),
    hover: radio(['trail', 'replay', 'none']),
    duration: range(0.2, 3, 0.1),
  },
  render: (args) => (
    <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-14 px-6 py-24">
      {SECTION_HEADINGS.map((heading) => (
        <section key={heading} className="flex flex-col gap-3 border-t border-border pt-5">
          <p className={LABEL}>
            <CipherReveal key={JSON.stringify(args)} text={heading} trigger="view" fontSize="inherit" align="left" {...args} />
          </p>
          <h2 className="font-heading text-3xl tracking-tight text-foreground/90">
            <CipherReveal
              key={JSON.stringify(args)}
              text={heading}
              trigger="view"
              fontSize="inherit"
              fontWeight={400}
              align="left"
              {...args}
            />
          </h2>
        </section>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('heading', { level: 2 })).toHaveLength(SECTION_HEADINGS.length);
  },
});

/* ------------------------------------------------------------------ */
/* Text Morph                                                          */
/* ------------------------------------------------------------------ */

/**
 * Text Morph inside the intro line: one phrase morphs letter by letter (WebGL).
 * The swap words are placeholders taken from the project tags ("design systems", "prototypes"):
 * Justin should confirm the wording before this goes anywhere near the real headline.
 */
export const TextMorphIntro = meta.story({
  args: {
    words: ['design systems', 'prototypes'],
    morph: 'liquid',
    morphColor: '#21bd78',
    tint: 0.5,
    interval: 2.8,
    duration: 1.1,
    stagger: 0.25,
    trigger: 'auto',
    pauseOnHover: false,
  },
  argTypes: {
    morph: radio(['liquid', 'blur']),
    trigger: radio(['auto', 'hover', 'click']),
    morphColor: { control: { type: 'color' as const } },
    tint: range(0, 1, 0.05),
    interval: range(1, 8, 0.1),
    duration: range(0.3, 3, 0.05),
    stagger: range(0, 0.9, 0.05),
  },
  render: (args) => (
    <div className="mx-auto w-full max-w-[1040px] px-6 py-24">
      {/* The morphing phrase gets its own line: it reserves the width of the longest word. */}
      <h1 className="font-heading text-4xl leading-[1.12] font-normal tracking-tight text-foreground/90 sm:text-6xl">
        <span className="block">I design products and build the</span>
        <span className="block">
          <TextMorph align="left" {...args} />
        </span>
        <span className="block">behind them.</span>
      </h1>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
  },
});

/** Text Morph cycling through the section names, as a large page label. */
export const TextMorphSectionHeadings = meta.story({
  args: { words: SECTION_HEADINGS, morph: 'blur', morphColor: '#21bd78', tint: 0.3, interval: 2.4, duration: 1 },
  argTypes: {
    morph: radio(['liquid', 'blur']),
    morphColor: { control: { type: 'color' as const } },
    tint: range(0, 1, 0.05),
    interval: range(1, 8, 0.1),
    duration: range(0.3, 3, 0.05),
  },
  render: (args) => (
    <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-4 px-6 py-24">
      <p className={LABEL}>Section heading</p>
      <h2 className="font-heading text-5xl tracking-tight text-foreground/90 sm:text-7xl">
        <TextMorph align="left" {...args} />
      </h2>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 2 })).toBeVisible();
  },
});

/* ------------------------------------------------------------------ */
/* 3D Text Reveal                                                      */
/* ------------------------------------------------------------------ */

const ScrollHint = ({ children }: { children: string }) => (
  <div className="flex h-[40svh] items-center justify-center">
    <p className={LABEL}>{children}</p>
  </div>
);

/**
 * 3D Text Reveal: the intro line split into four beats on a drum that turns as you scroll.
 * Scroll the canvas. The motion is tied to scrolling, so nothing moves on its own.
 */
export const ThreeDTextRevealIntro = meta.story({
  args: {
    items: ['I design products', 'and build', 'the design systems', 'behind them.'],
    // Pixels of scrolling while pinned. (ScrollTrigger reads "300vh" as 300px, so use plain numbers.)
    scrollDistance: '1800',
    gap: 15,
    startRotation: -45,
    endRotation: 90,
    radiusOffset: 0.4,
    fontSize: 'clamp(2rem, 6vw, 4.5rem)',
    fontWeight: 400,
  },
  argTypes: {
    gap: range(5, 40, 1),
    startRotation: range(-180, 0, 5),
    endRotation: range(0, 360, 5),
    radiusOffset: range(0.1, 1, 0.05),
    fontWeight: range(100, 900, 100),
  },
  render: (args) => (
    <div>
      <ScrollHint>Scroll down</ScrollHint>
      <ThreeDTextReveal
        {...args}
        items={args.items}
        textClassName="font-heading !font-normal !normal-case tracking-tight text-foreground/90"
      />
      <ScrollHint>End</ScrollHint>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('the design systems')).toBeInTheDocument();
  },
});

/** 3D Text Reveal with the section names, in the mono label style. */
export const ThreeDTextRevealSectionHeadings = meta.story({
  args: {
    items: SECTION_HEADINGS,
    scrollDistance: '1400',
    gap: 18,
    startRotation: -45,
    endRotation: 80,
    radiusOffset: 0.4,
    fontSize: 'clamp(2.5rem, 8vw, 6rem)',
    fontWeight: 400,
  },
  argTypes: {
    gap: range(5, 40, 1),
    startRotation: range(-180, 0, 5),
    endRotation: range(0, 360, 5),
    radiusOffset: range(0.1, 1, 0.05),
  },
  render: (args) => (
    <div>
      <ScrollHint>Scroll down</ScrollHint>
      <ThreeDTextReveal {...args} items={args.items} textClassName="font-mono !font-normal tracking-[0.08em] text-foreground/90" />
      <ScrollHint>End</ScrollHint>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Resume')).toBeInTheDocument();
  },
});

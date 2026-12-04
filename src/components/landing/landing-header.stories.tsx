import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { JUSTIN_FAMILY_PHOTOS } from '@/content/justin-about';
import { LANDING } from '@/content/landing';

import { LandingHeader } from './landing-header';

/** A round stand-in for a full stop of one's own: it fills the box it is given. */
const ROUND_STOP = <div className="size-full rounded-full bg-[var(--color-brand)]" />;

/**
 * Where the full stop's box stands once the headline has risen into place: how far its bottom edge
 * is below the baseline of its line (px), and how tall it is.
 */
const stopOnItsLine = async (canvasElement: HTMLElement) => {
  const stop = canvasElement.querySelector<HTMLElement>('[data-cursor-home]')!;
  const word = stop.parentElement!;
  // The headline is fitted to the width, then arrives (rising takes about 1.3s): wait for both. The
  // stop is marked `data-cursor-wait` until the headline is in.
  await waitFor(() => expect(parseFloat(getComputedStyle(word).fontSize)).toBeGreaterThan(120), { timeout: 5000 });
  await waitFor(
    () => {
      expect(getComputedStyle(word).transform).toBe('none');
      expect(stop).not.toHaveAttribute('data-cursor-wait');
    },
    { timeout: 8000 },
  );
  // An empty inline block with no height stands with its bottom edge on the baseline: put one beside the stop to find the line.
  const mark = document.createElement('span');
  mark.style.cssText = 'display: inline-block; width: 0; height: 0; vertical-align: baseline;';
  word.append(mark);
  const baseline = mark.getBoundingClientRect().bottom;
  mark.remove();
  const box = stop.getBoundingClientRect();
  return { below: box.bottom - baseline, height: box.height };
};

/** The landing page's header: nav, a ruled row of facts, a headline as wide as the page, then photo and statement. */
const meta = preview.meta({
  title: 'Landing Page/Header',
  component: LandingHeader,
  parameters: { layout: 'fullscreen' },
  args: LANDING.header,
  decorators: [
    (Story) => (
      <div className="bg-background font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/**
 * The headline fills the width whatever the window's size, one word per line, and deciphers itself
 * on load (the landing page's setting). Its full stop is the avatar Justin made with bot-avatars: a
 * black circle with a face, at work.
 */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const title = canvas.getByRole('heading', { level: 1, name: 'Product Designer' });
    await waitFor(() => expect(parseFloat(getComputedStyle(title).fontSize)).toBeGreaterThan(120));
    // The widest word reaches (almost exactly) from margin to margin, once the headline's font has
    // arrived and the headline has been fitted to it.
    const words = [...title.querySelectorAll<HTMLElement>(':scope > span:not(.invisible) > span')];
    await waitFor(
      () => {
        const widest = Math.max(...words.map((word) => word.getBoundingClientRect().width));
        expect(Math.abs(widest - title.clientWidth)).toBeLessThan(8);
      },
      { timeout: 8000 },
    );
    await expect(canvas.getByRole('img', { name: LANDING.header.photo!.alt })).toBeVisible();
    await expect(canvasElement.querySelectorAll('header nav a')).toHaveLength(3);
    // The avatar stands as the full stop, inside the margin. It is marked as the cursor dot's home, so
    // where the cursor follower is mounted (the prototype) the follower plays the avatar's part.
    const stop = canvasElement.querySelector<HTMLElement>('[data-cursor-home]')!;
    await expect(stop.querySelector('canvas')).toHaveAttribute('aria-label', 'Circle bot, working');
    await expect(stop).toHaveAttribute('data-cursor-home', 'avatar');
    await expect(stop.getBoundingClientRect().right).toBeLessThanOrEqual(title.getBoundingClientRect().right + 1);
    // Right under the headline, what he does in a phrase (Justin's yes, Dec 4 2026).
    const line = canvasElement.querySelector<HTMLElement>('[data-header-line]')!;
    await expect(line).toHaveTextContent('Design systems, built as working code.');
    await expect(line.getBoundingClientRect().top).toBeGreaterThanOrEqual(title.getBoundingClientRect().bottom - 1);
  },
});

/**
 * Deciphering (`reveal: 'cipher'`): the words come in one after the other as a flicker of letters
 * that settles, and the full stop holds back (`data-cursor-wait`) only until the last word has begun:
 * it comes out beside that word while its letters are still settling, so it is not long in coming.
 */
export const Deciphers = meta.story({
  args: { reveal: 'cipher' },
  play: async ({ canvas, canvasElement }) => {
    const title = canvas.getByRole('heading', { level: 1, name: 'Product Designer' });
    const stop = canvasElement.querySelector<HTMLElement>('[data-cursor-home]')!;
    // Before the last word begins the full stop waits, unseen.
    await expect(stop).toHaveAttribute('data-cursor-wait');
    await expect(getComputedStyle(stop).opacity).toBe('0');
    await waitFor(() => expect(stop).not.toHaveAttribute('data-cursor-wait'), { timeout: 8000 });
    // It is let go as soon as the last word is under way: by then both words are on the page.
    const early = [...title.querySelectorAll<HTMLElement>('[data-cipher] [data-face]')];
    await expect(early.map((face) => face.textContent).join('')).toBe('PRODUCTDESIGNER');
    // Every letter has settled into the word it belongs to, and none is still hidden.
    const faces = [...title.querySelectorAll<HTMLElement>('[data-cipher] [data-face]')];
    await expect(faces.map((face) => face.textContent).join('')).toBe('PRODUCTDESIGNER');
    await waitFor(() => expect(faces.every((face) => getComputedStyle(face).opacity === '1')).toBe(true), { timeout: 5000 });
    await waitFor(() => expect(Number(getComputedStyle(stop).opacity)).toBeGreaterThan(0.99));
  },
});

/** Rising (`reveal: 'rise'`, the default): each word rises out of a mask, one after the other. */
export const Rises = meta.story({
  args: { reveal: 'rise' },
  play: async ({ canvas, canvasElement }) => {
    const title = canvas.getByRole('heading', { level: 1, name: 'Product Designer' });
    const stop = canvasElement.querySelector<HTMLElement>('[data-cursor-home]')!;
    // No letter is set up for deciphering.
    await expect(title.querySelector('[data-cipher]')).toBeNull();
    await waitFor(
      () => {
        expect(getComputedStyle(stop.parentElement!).transform).toBe('none');
        expect(stop).not.toHaveAttribute('data-cursor-wait');
      },
      { timeout: 8000 },
    );
  },
});

/** Without something of its own, the full stop is a plain round black dot. */
export const PlainDot = meta.story({
  args: { stop: undefined, stopSize: undefined },
  play: async ({ canvasElement }) => {
    const stop = canvasElement.querySelector<HTMLElement>('[data-cursor-home]')!;
    await expect(stop.querySelector('canvas')).toBeNull();
    await expect(getComputedStyle(stop).borderRadius).not.toBe('0px');
  },
});

/** A full stop of one's own (here a round stand-in) is drawn in a box that stands on the baseline. */
export const StopOnTheBaseline = meta.story({
  args: { stop: ROUND_STOP, stopDrop: 0 },
  argTypes: { stop: { control: false } },
  play: async ({ canvasElement }) => {
    const { below, height } = await stopOnItsLine(canvasElement);
    await expect(height).toBeGreaterThan(20);
    await expect(Math.abs(below)).toBeLessThanOrEqual(1);
  },
});

/**
 * `stopDrop` hangs the box below the baseline by that share of its size, for a drawing that leaves
 * room under its figure (the avatar has 0.05, so its landed body stands on the line).
 */
export const StopDropped = meta.story({
  args: { stop: ROUND_STOP, stopDrop: 0.05 },
  argTypes: { stop: { control: false } },
  play: async ({ canvasElement }) => {
    const { below, height } = await stopOnItsLine(canvasElement);
    await expect(height).toBeGreaterThan(20);
    await expect(Math.abs(below - 0.05 * height)).toBeLessThanOrEqual(1);
  },
});

/** Alternates the Copywriter Agent offered for the headline. Longer words set smaller, so each still fits. */
export const DesignTechnologist = meta.story({ args: { headline: 'Design Technologist' } });

/** Three words make three lines. */
export const ThreeWords = meta.story({ args: { headline: 'Designer Who Builds' } });

/** Phone width (390px). */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
});

/**
 * With a bar of its own standing over the page (`LandingNav`), the header leaves out its row of
 * name and links and keeps the row's room, so the facts and the headline stay where they were.
 */
export const RoomForTheBar = meta.story({
  args: { bar: false },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('navigation')).toBeNull();
    const facts = canvas.getAllByRole('list')[0];
    await expect(facts.getBoundingClientRect().top).toBeGreaterThan(60);
    await expect(canvas.getByRole('heading', { level: 1, name: 'Product Designer' })).toBeInTheDocument();
  },
});

/** Under the headline: one photo with its caption, a greeting with a waving hand, a short statement, and two buttons: to the work and to About. */
export const PhotoStatementAndButtons = meta.story({
  play: async ({ canvas, canvasElement, args }) => {
    await expect(canvasElement.querySelector('[data-photo-fan]')).toBeNull();
    await expect(canvas.getByRole('img', { name: args.photo!.alt })).toBeVisible();
    await expect(canvas.getByText(args.caption!)).toBeVisible();
    await expect(canvas.getByText(args.statement!.text)).toBeVisible();
    // A greeting above the statement, with a hand that waves (an animation; the words carry the meaning).
    const greeting = canvas.getByText("Hey, I'm Justin");
    const hand = greeting.querySelector<SVGElement>('[data-waving-hand]')!;
    await expect(hand).toHaveAttribute('aria-hidden', 'true');
    await expect(getComputedStyle(hand).animationName).toBe('wave');
    await expect(canvas.getByRole('link', { name: 'View Work' })).toHaveAttribute('href', '#/work');
    await expect(canvas.getByRole('link', { name: 'About Me' })).toHaveAttribute('href', '#/about');
    await expect(canvas.queryByRole('link', { name: 'More about me' })).toBeNull();
  },
});

/** A link can follow the statement, as part of its paragraph (`more`; not on the page now). */
export const WithALinkAfterTheStatement = meta.story({
  args: { more: { label: 'More about me', href: '#/about' } },
  play: async ({ canvas, args }) => {
    const more = canvas.getByRole('link', { name: 'More about me' });
    await expect(more).toHaveAttribute('href', '#/about');
    await expect(more.closest('p')).toHaveTextContent(args.statement!.text);
  },
});

/** Several photos: they are laid out as a fan of prints with one caption (not on the page now). */
export const PhotosAsAFan = meta.story({
  args: { photos: JUSTIN_FAMILY_PHOTOS, caption: 'Girard Family 2026' },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-photo-fan] img')).toHaveLength(JUSTIN_FAMILY_PHOTOS.length);
    await expect(canvas.getByText('Girard Family 2026')).toBeVisible();
  },
});

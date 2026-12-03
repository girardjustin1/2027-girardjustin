import { expect, fn, userEvent, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING } from '@/content/landing';

import { LandingNav } from './landing-nav';

/**
 * The landing page's top bar. It stays at the top of the window while the page scrolls under it.
 * On the left, "GJ": under the pointer (or keyboard focus) it opens into "Girardjustin", then that
 * is deciphered into "Justin Girard"; it folds back when the pointer leaves. At the top of the page
 * the bar has no background; once the page has moved it is frosted glass, light over the light
 * sections and dark over the dark ones.
 */
const meta = preview.meta({
  title: 'Landing Page/Nav',
  component: LandingNav,
  parameters: { layout: 'fullscreen' },
  args: { ...LANDING.nav!, onLink: fn() },
  decorators: [
    (Story) => (
      // A stand-in page: a white stretch, a dark one, a white one.
      <div className="bg-background font-sans text-foreground">
        <Story />
        <div className="h-[70svh]" />
        <div data-dark="" className="dark h-[90svh] bg-background" />
        <div className="h-[160svh]" />
      </div>
    ),
  ],
});

const bar = (canvasElement: HTMLElement) => canvasElement.querySelector<HTMLElement>('[data-landing-nav]')!;

/** At rest: the initials and the page's links. The brand's name for a screen reader is the full name. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await expect(brand).toHaveTextContent(/^GJ$/);
    await expect(brand).toHaveAttribute('href', '#/');
    for (const name of ['Work', 'About', 'Resume']) await expect(canvas.getByRole('link', { name })).toBeVisible();
    await expect(getComputedStyle(bar(canvasElement)).position).toBe('fixed');
  },
});

/** Under the pointer the initials open into the handle, which stays a moment, then is deciphered into the name. */
export const BrandOpensThroughTheHandle = meta.story({
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await userEvent.hover(brand);
    await waitFor(() => expect(brand).toHaveTextContent(/^Girardjustin$/), { timeout: 2000, interval: 30 });
    await waitFor(() => expect(brand).toHaveTextContent(/^Justin Girard$/), { timeout: 4000 });
  },
});

/** When the pointer leaves, the name folds back into the initials. */
export const BrandFoldsBack = meta.story({
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await userEvent.hover(brand);
    await waitFor(() => expect(brand).toHaveTextContent(/^Justin Girard$/), { timeout: 4000 });
    await userEvent.unhover(brand);
    await waitFor(() => expect(brand).toHaveTextContent(/^GJ$/), { timeout: 3000 });
  },
});

/** The keyboard opens it as the pointer does. */
export const BrandOpensOnFocus = meta.story({
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    brand.focus();
    await waitFor(() => expect(brand).toHaveTextContent(/^Justin Girard$/), { timeout: 4000 });
    brand.blur();
    await waitFor(() => expect(brand).toHaveTextContent(/^GJ$/), { timeout: 3000 });
  },
});

/** The page scrolls; the bar stays where it is and frosts over. Over a dark stretch it turns dark, and light again after it. */
export const StaysWhileThePageScrolls = meta.story({
  play: async ({ canvasElement }) => {
    const header = bar(canvasElement);
    // At the top of the page: no background.
    await expect(header).not.toHaveAttribute('data-scrolled');
    const dark = canvasElement.querySelector<HTMLElement>('[data-dark]')!;
    window.scrollTo(0, dark.offsetTop + 40);
    await waitFor(() => expect(header).toHaveAttribute('data-tone', 'dark'), { timeout: 3000 });
    await expect(header).toHaveAttribute('data-scrolled');
    await expect(Math.round(header.getBoundingClientRect().top)).toBe(0);
    // Its letters are light on the dark glass, once the colour has turned (lightness first in oklab, or 0 to 255 in rgb).
    await waitFor(
      () => {
        const colour = getComputedStyle(header).color;
        const first = Number(colour.match(/[\d.]+/)![0]);
        expect(first).toBeGreaterThan(colour.startsWith('rgb') ? 200 : 0.8);
      },
      { timeout: 2000 },
    );
    window.scrollTo(0, dark.offsetTop + dark.offsetHeight + 40);
    await waitFor(() => expect(header).toHaveAttribute('data-tone', 'light'), { timeout: 3000 });
    window.scrollTo(0, 0);
    await waitFor(() => expect(header).not.toHaveAttribute('data-scrolled'), { timeout: 3000 });
  },
});

/** A click on the brand or a link is reported first (the app uses it when the address is already there). */
export const ReportsClicks = meta.story({
  play: async ({ canvas, args }) => {
    const work = canvas.getByRole('link', { name: 'Work' });
    work.addEventListener('click', (event) => event.preventDefault(), { once: true });
    await userEvent.click(work);
    await expect(args.onLink).toHaveBeenCalledTimes(1);
  },
});

/** While something lies over the page (a case study), the bar is out of sight and out of reach. */
export const Hidden = meta.story({
  args: { hidden: true },
  play: async ({ canvasElement }) => {
    const header = bar(canvasElement);
    await expect(header).toHaveAttribute('inert');
    await waitFor(() => expect(getComputedStyle(header).opacity).toBe('0'));
  },
});

/** In the flow of the page instead of fixed to the window. */
export const InTheFlow = meta.story({
  args: { fixed: false },
  play: async ({ canvasElement }) => {
    await expect(getComputedStyle(bar(canvasElement)).position).toBe('relative');
  },
});

/** Initials straight into the name, with no word between. */
export const WithoutTheHandle = meta.story({
  args: { brand: { short: 'GJ', full: 'Justin Girard' } },
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await userEvent.hover(brand);
    await waitFor(() => expect(brand).toHaveTextContent(/^Justin Girard$/), { timeout: 3000 });
  },
});

/** Phone width (390px): initials and the three links fit on one line. There is no hover on touch, so the initials stay. */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      // The frame is given a transform so the bar is fixed to it and not to the whole window.
      <div className="mx-auto w-[390px] max-w-full border-x border-border [transform:translateZ(0)]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, canvasElement }) => {
    const header = bar(canvasElement);
    await expect(header.scrollWidth).toBeLessThanOrEqual(header.clientWidth);
    const brand = canvas.getByRole('link', { name: 'Justin Girard' }).getBoundingClientRect();
    const work = canvas.getByRole('link', { name: 'Work' }).getBoundingClientRect();
    await expect(brand.right).toBeLessThan(work.left);
  },
});

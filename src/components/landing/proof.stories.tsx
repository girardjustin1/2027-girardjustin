import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING } from '@/content/landing';

import { LogoGrid } from './logo-grid';

/**
 * Twelve logos in outlined round cards, rows of two and three. The cards come in at half size and
 * grow into the grid as the page scrolls (layout and motion reference: outcrowd.io).
 */
const meta = preview.meta({
  title: 'Landing Page/Logo Grid',
  component: LogoGrid,
  parameters: { layout: 'fullscreen' },
  args: LANDING.logos,
  decorators: [
    (Story) => (
      <div className="bg-background font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** A card's drawn size against its place in the grid (1 = full size). */
const sizeOf = (card: HTMLElement) => {
  const scale = getComputedStyle(card).scale;
  return scale === 'none' ? 1 : parseFloat(scale);
};

/** Justin's twelve: companies he worked for directly, Netflix and Puma, then Korn Ferry, WebMD and Scholastic. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const logos = canvas.getAllByRole('img');
    await expect(logos).toHaveLength(12);
    const places = [...canvasElement.querySelectorAll<HTMLElement>('ul > li')];
    await waitFor(() => expect(places[0].getBoundingClientRect().width).toBeGreaterThan(0));
    const top = (i: number) => places[i].getBoundingClientRect().top;
    // Rows of two and three in turn: 2, 3, 2, 3, 2.
    await expect(top(1)).toBe(top(0));
    await expect(top(2)).toBeGreaterThan(top(0));
    await expect(top(4)).toBe(top(2));
    await expect(top(5)).toBeGreaterThan(top(2));
    await expect(top(6)).toBe(top(5));
    await expect(top(7)).toBeGreaterThan(top(5));
    await expect(top(11)).toBe(top(10));
    // The rows of two are split unevenly, one way then the other.
    const width = (i: number) => places[i].getBoundingClientRect().width;
    await expect(width(1)).toBeGreaterThan(width(0) * 1.2);
    await expect(width(5)).toBeGreaterThan(width(6) * 1.2);
    // Each logo sits in an outlined round card.
    const card = places[0].firstElementChild as HTMLElement;
    await expect(parseFloat(getComputedStyle(card).borderTopWidth)).toBeGreaterThan(0);
    await expect(parseFloat(getComputedStyle(card).borderTopLeftRadius)).toBeGreaterThan(12);
  },
});

/**
 * The cards come up from below at half size and grow as the page scrolls, until they close into the
 * grid; in a row, the card on the right is a little behind the one on the left. It runs both ways.
 */
export const GrowsIntoTheGrid = meta.story({
  decorators: [
    (Story) => (
      <div>
        <div className="h-[140vh]" />
        <Story />
        <div className="h-[100vh]" />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const places = [...canvasElement.querySelectorAll<HTMLElement>('ul > li')];
    const card = (i: number) => places[i].firstElementChild as HTMLElement;
    await waitFor(() => expect(places[0].getBoundingClientRect().width).toBeGreaterThan(0));
    // Far below the window: half size.
    await waitFor(() => expect(sizeOf(card(0))).toBeCloseTo(0.5, 2));
    // The first row is on its way up the window: growing, the right-hand card behind the left-hand one.
    window.scrollTo(0, window.scrollY + places[0].getBoundingClientRect().top - window.innerHeight * 0.9);
    await waitFor(() => {
      expect(sizeOf(card(0))).toBeGreaterThan(0.55);
      expect(sizeOf(card(0))).toBeLessThan(1);
      expect(sizeOf(card(1))).toBeLessThan(sizeOf(card(0)));
    });
    // Well up the window: every card of the first rows is full size, and the grid has closed.
    window.scrollTo(0, window.scrollY + places[0].getBoundingClientRect().top - 40);
    await waitFor(() => expect(sizeOf(card(0)) + sizeOf(card(1)) + sizeOf(card(4))).toBeCloseTo(3, 2));
    // And back down again: small once more.
    window.scrollTo(0, 0);
    await waitFor(() => expect(sizeOf(card(0))).toBeCloseTo(0.5, 2));
  },
});

/** Dark theme. */
export const Dark = meta.story({ globals: { theme: 'dark' } });

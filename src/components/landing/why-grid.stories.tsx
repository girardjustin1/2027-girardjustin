import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING } from '@/content/landing';

import { WhyGrid } from './why-grid';

/** "Why Justin": a label and a paragraph, then one figure card and four statements (layout reference: cuberto.com). */
const meta = preview.meta({
  title: 'Landing Page/Why Grid',
  component: WhyGrid,
  parameters: { layout: 'fullscreen' },
  args: LANDING.why,
  decorators: [
    (Story) => (
      <div className="bg-background font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** Three cards, then two. On screen from the start, so it arrives at once. The only number on the page is "20 years in technology". */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('heading', { name: 'Why Justin' })).toBeInTheDocument();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(5);
    await waitFor(() => expect(canvasElement.querySelector('section')).toHaveAttribute('data-in'));
    // The figure counts up to its value; the paragraph keeps its words and spaces.
    const figure = canvasElement.querySelector('[aria-hidden="true"].tabular-nums')!;
    await waitFor(() => expect(figure).toHaveTextContent(/^20$/), { timeout: 4000 });
    await expect(canvasElement.querySelector('section p')).toHaveTextContent(LANDING.why.text);
    await waitFor(() => expect(canvas.getByText('I prototype in code, fast, with the newest AI tools')).toBeVisible(), { timeout: 4000 });
  },
});

/**
 * Below the fold it waits: the cards are at half size and the figure reads 0. Scrolled into view,
 * the rule draws, the words rise in turn and the figure counts up to 20; the cards grow with the
 * scroll until they close into the grid, and shrink again when the page is scrolled back.
 */
export const ArrivesOnScroll = meta.story({
  decorators: [
    (Story) => (
      <>
        <p className="m-0 flex h-[130svh] items-end justify-center pb-10 text-sm text-muted-foreground">Scroll down</p>
        <Story />
        <div className="h-[40svh]" />
      </>
    ),
  ],
  play: async ({ canvas, canvasElement }) => {
    const section = canvasElement.querySelector('section')!;
    const cards = canvas.getAllByRole('listitem').map((item) => item.firstElementChild as HTMLElement);
    const figure = canvasElement.querySelector('[aria-hidden="true"].tabular-nums')!;
    const size = (card: HTMLElement) => Number(card.style.scale || 1);
    await expect(section).not.toHaveAttribute('data-in');
    await waitFor(() => expect(size(cards[0])).toBe(0.5));
    await expect(figure).toHaveTextContent(/^0$/);
    section.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(section).toHaveAttribute('data-in'));
    await waitFor(() => expect(figure).toHaveTextContent(/^20$/), { timeout: 4000 });
    // Well up the window, every card is full size and the grid has closed.
    window.scrollTo(0, document.documentElement.scrollHeight);
    await waitFor(() => expect(cards.every((card) => size(card) === 1)).toBe(true), { timeout: 4000 });
    // Scrolled back down the window, they shrink again.
    window.scrollTo(0, 0);
    await waitFor(() => expect(size(cards[0])).toBe(0.5), { timeout: 4000 });
  },
});

/**
 * Each card's icon draws itself in when the section arrives: its lines are hidden, then traced one
 * after another. The icons were made for these five cards with Higgsfield.
 */
export const IconsDrawIn = meta.story({
  decorators: [
    (Story) => (
      <div>
        <div className="h-[130vh]" />
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const icons = [...canvasElement.querySelectorAll<SVGSVGElement>('[data-grow-cell] svg')];
    await expect(icons).toHaveLength(5);
    const lines = [...icons[0].querySelectorAll<SVGGeometryElement>('rect, circle, line, path')];
    await expect(lines.length).toBeGreaterThan(5);
    // Below the fold nothing of an icon shows yet.
    for (const line of lines) {
      await expect(getComputedStyle(line).opacity).toBe('0');
      await expect(getComputedStyle(line).strokeDashoffset).toBe('1px');
    }
    canvasElement.querySelector('section')!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(canvasElement.querySelector('section')).toHaveAttribute('data-in'));
    // The first line is traced before the last has begun.
    await waitFor(() => expect(parseFloat(getComputedStyle(lines[0]).strokeDashoffset)).toBeLessThan(1), { timeout: 4000 });
    // In the end every line of every icon is drawn in full.
    await waitFor(
      () => {
        for (const icon of icons)
          for (const line of icon.querySelectorAll('rect, circle, line, path')) {
            expect(getComputedStyle(line).opacity).toBe('1');
            expect(parseFloat(getComputedStyle(line).strokeDashoffset)).toBe(0);
          }
      },
      { timeout: 8000 },
    );
  },
});

/**
 * Once drawn, part of each icon keeps moving, over and over: the clock's hands turn, the speech
 * bubbles bob in turn, the tiles light up one after another, the triangle's corners swell in turn,
 * the pointer presses and its spark turns.
 */
export const IconsKeepMoving = meta.story({
  play: async ({ canvasElement }) => {
    const icons = [...canvasElement.querySelectorAll<SVGSVGElement>('[data-grow-cell] svg')];
    await expect(icons).toHaveLength(5);
    for (const icon of icons) {
      await expect(icon).toHaveAttribute('data-loop');
      const moves = icon.querySelectorAll('animate, animateTransform');
      await expect(moves.length).toBeGreaterThanOrEqual(2);
      for (const move of moves) await expect(move).toHaveAttribute('repeatCount', 'indefinite');
    }
    // The clock: its minute hand has turned after a moment.
    const hand = icons[0].querySelectorAll<SVGLineElement>('line')[1];
    // (Where it is on screen tells: a line that turns covers a different box from one moment to the next.)
    const where = () => {
      const box = hand.getBoundingClientRect();
      return `${box.left.toFixed(2)} ${box.top.toFixed(2)} ${box.width.toFixed(2)} ${box.height.toFixed(2)}`;
    };
    const before = where();
    await new Promise((done) => setTimeout(done, 700));
    await expect(where()).not.toBe(before);
  },
});

/**
 * The cards are outlined and have no ground of their own. Under the pointer (or the keyboard) a
 * dark ground rises from the card's foot to fill it and its words and icon turn light, as on the
 * page's buttons. Each card is a link to the About page.
 */
export const OutlinedDarkOnHoverAndLinked = meta.story({
  play: async ({ canvas }) => {
    const cards = canvas.getAllByRole('link');
    await expect(cards).toHaveLength(5);
    for (const card of cards) {
      await expect(card).toHaveAttribute('href', '#/showcase/about');
      await expect(getComputedStyle(card).backgroundColor).toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
      await expect(parseFloat(getComputedStyle(card).borderTopWidth)).toBeGreaterThan(0);
      // Hover styles cannot be set off from a test, so this checks what the card is given to do under a pointer.
      const ground = card.querySelector<HTMLElement>('[data-why-fill]')!;
      await expect(ground.className).toContain('group-hover/why:translate-y-0');
      await expect(ground.className).toContain('bg-foreground');
      await expect(card.className).toContain('hover:text-background');
      // At rest the ground waits below the card, out of sight.
      await expect(ground.getBoundingClientRect().top).toBeGreaterThanOrEqual(card.getBoundingClientRect().bottom - 2);
    }
    // The card's name for a screen reader is what it says.
    await expect(canvas.getByRole('link', { name: /I partner with project managers/ })).toBeInTheDocument();
  },
});

/** Without `href` the cards are plain blocks, not links. */
export const CardsThatLeadNowhere = meta.story({
  args: { cards: LANDING.why.cards.map((card) => ({ ...card, href: undefined })) },
  play: async ({ canvas }) => {
    await expect(canvas.queryAllByRole('link')).toHaveLength(0);
    await expect(canvas.getAllByRole('listitem')).toHaveLength(5);
  },
});

/** Dark theme. */
export const Dark = meta.story({ globals: { theme: 'dark' } });

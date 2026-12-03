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
 * Below the fold it waits: the cards are unseen and the figure reads 0. Scrolled into view, the rule
 * draws, the words decipher themselves, the cards rise in turn and the figure counts up to 20.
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
    const cards = canvas.getAllByRole('listitem');
    const figure = canvasElement.querySelector('[aria-hidden="true"].tabular-nums')!;
    await expect(section).not.toHaveAttribute('data-in');
    await expect(getComputedStyle(cards[0]).opacity).toBe('0');
    await expect(figure).toHaveTextContent(/^0$/);
    section.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(section).toHaveAttribute('data-in'));
    await waitFor(() => expect(getComputedStyle(cards[4]).opacity).toBe('1'), { timeout: 4000 });
    await waitFor(() => expect(figure).toHaveTextContent(/^20$/), { timeout: 4000 });
    // The paragraph and the cards' words decipher themselves: in the end every letter is in place,
    // and screen readers have the plain words all along. (Words that are off screen wait until
    // they are seen, so only the paragraph and the cards, which are in view here, are checked.)
    const paragraph = section.querySelector('p')!;
    await expect(paragraph.querySelector('.sr-only')).toHaveTextContent(LANDING.why.text);
    await waitFor(
      () => {
        const letters = [...section.querySelectorAll<HTMLElement>('p [data-cipher-text] [data-face]')];
        expect(letters.length).toBeGreaterThan(200);
        expect(letters.every((letter) => getComputedStyle(letter).opacity === '1')).toBe(true);
      },
      { timeout: 8000 },
    );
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
    const icons = [...canvasElement.querySelectorAll<SVGSVGElement>('li > svg')];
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

/** Dark theme. */
export const Dark = meta.story({ globals: { theme: 'dark' } });

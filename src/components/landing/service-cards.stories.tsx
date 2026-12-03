import { expect, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { HairlineFigure } from '@/components/about-summary/hairline-figure';
import { LANDING } from '@/content/landing';

import { PluckLine } from './pluck-line';
import { ServiceCards } from './service-cards';

/**
 * "What I do" as a dark sheet: a very large title, a sentence, a pill, a vertical line that rings
 * like a guitar string when plucked, a statement in large type, then six cards two across with a
 * heading, a sentence or two, a link to a case study and a picture (layout reference: the Services
 * section of outcrowd.io). Copy by the GJ Copywriter Agent. The pictures are stand-ins, the site's
 * own line figures, until illustrations are chosen. Nothing changes size as the page scrolls; each
 * card fades up once and its picture draws itself in.
 */
const meta = preview.meta({
  title: 'Landing Page/What I Do',
  component: ServiceCards,
  parameters: { layout: 'fullscreen' },
  args: {
    title: LANDING.design.title,
    intro: LANDING.design.intro,
    label: LANDING.design.label,
    statement: LANDING.design.statement,
    items: LANDING.design.items,
    renderArt: (i: number) => {
      const figure = LANDING.design.items[i].figure;
      return figure ? <HairlineFigure figure={figure} accent tone="bright" className="h-full w-auto max-w-full" /> : null;
    },
  },
  decorators: [
    (Story) => (
      <div className="bg-background py-10 font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** The head (title, sentence, pill, line, statement), then six cards, two across, the right-hand ones hanging lower. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const title = canvas.getByRole('heading', { level: 2, name: 'What I do' });
    await expect(title).toBeVisible();
    // Under the title, in this order: the sentence, the pill, the line, the statement.
    const intro = canvas.getByText(/^I'm a product designer first\./);
    const pill = canvas.getByText('Full stack designer');
    const line = canvasElement.querySelector<HTMLElement>('[data-pluck-line]')!;
    const statement = canvas.getByText(/^For a startup I redesigned the app/);
    const tops = [title, intro, pill, line, statement].map((el) => el.getBoundingClientRect().top);
    await expect([...tops].sort((a, b) => a - b)).toEqual(tops);
    await expect(line.getBoundingClientRect().height).toBeGreaterThan(150);
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await expect(cards).toHaveLength(6);
    await expect(cards.map((card) => within(card).getByRole('heading', { level: 3 }).textContent)).toEqual([
      'Product design',
      'Design systems',
      'Prototypes and apps',
      'Web and mobile',
      'Branding',
      'Websites and marketing',
    ]);
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    const box = (i: number) => cards[i].getBoundingClientRect();
    // Two across: the second card is beside the first and hangs lower; the third starts the next row.
    await expect(box(1).left).toBeGreaterThan(box(0).right - 1);
    await expect(box(1).top).toBeGreaterThan(box(0).top + 20);
    await expect(box(2).top).toBeGreaterThan(box(0).bottom - 1);
    await expect(Math.abs(box(2).left - box(0).left)).toBeLessThan(1);
    // Every card has a link to a case study and a picture.
    for (const card of cards) {
      await expect(within(card).getByRole('link')).toHaveAttribute('href', expect.stringMatching(/^#\/(showcase|work)\//));
      await expect(card.querySelector('svg')).not.toBeNull();
    }
    // The sheet is dark on the light page.
    const sheet = canvasElement.querySelector('section')!;
    await expect(sheet).toHaveClass('dark');
  },
});

/** A card fades up once when it comes into view, and takes up the same room before and after. */
export const CardsFadeUp = meta.story({
  decorators: [
    (Story) => (
      <div>
        <div className="h-[120vh]" />
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(cards[0]).not.toHaveAttribute('data-in');
    // Measured once the page's own typeface is in (the text sets differently in the stand-in face).
    await document.fonts.ready;
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const height = cards[0].offsetHeight;
    cards[0].scrollIntoView({ block: 'center' });
    await waitFor(() => expect(cards[0]).toHaveAttribute('data-in'));
    // Its picture is being drawn in, line by line.
    await waitFor(() => expect(cards[0].querySelector('[data-art] svg')!.getAnimations({ subtree: true }).length).toBeGreaterThan(0));
    await waitFor(() => expect(Number(getComputedStyle(cards[0]).opacity)).toBeGreaterThan(0.99), { timeout: 3000 });
    // Its size in the layout has not changed: nothing below it moved.
    await expect(cards[0].offsetHeight).toBe(height);
  },
});

/**
 * The line is a string. A pointer over it catches it and pulls it sideways; pulled past its reach
 * it slips free and rings, the swing dying away until it is straight again.
 */
export const TheLineRings = meta.story({
  render: () => (
    <div className="dark flex justify-center bg-background p-16 text-foreground">
      <PluckLine className="h-[360px]" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const line = canvasElement.querySelector<HTMLElement>('[data-pluck-line]')!;
    const path = line.querySelector('path')!;
    await waitFor(() => expect(path.getAttribute('d')).toMatch(/^M0\.00 0\.0L0\.00 /));
    /** How far the line stands off the middle at its widest (px). */
    const bend = () => Math.max(...[...path.getAttribute('d')!.matchAll(/[ML](-?[\d.]+) /g)].map((m) => Math.abs(Number(m[1]))));
    const box = line.getBoundingClientRect();
    const move = (dx: number) =>
      line.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse', clientX: box.left + box.width / 2 + dx, clientY: box.top + box.height * 0.5 }));
    // Straight at rest.
    await expect(bend()).toBe(0);
    // Caught: it follows the pointer.
    move(-10);
    move(14);
    await waitFor(() => expect(bend()).toBeCloseTo(14, 0));
    // Pulled past its reach, it slips free and swings: soon it stands on the other side of the middle.
    move(60);
    const side = () => Number(path.getAttribute('d')!.split('L')[28].split(' ')[0]);
    await waitFor(() => expect(side()).toBeLessThan(-1), { timeout: 2000 });
    // And it comes to rest, straight.
    await waitFor(() => expect(bend()).toBe(0), { timeout: 5000 });
  },
});

/** Without the sentence, pill and statement, and without pictures: the line stays, and the room for pictures is kept. */
export const BareHeadNoPictures = meta.story({
  args: { intro: undefined, label: undefined, statement: undefined, renderArt: undefined },
  play: async ({ canvas }) => {
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await expect(cards[0].querySelector('svg')).toBeNull();
    await waitFor(() => expect(cards[0].getBoundingClientRect().height).toBeGreaterThan(300));
    await expect(canvas.queryByText('Full stack designer')).toBeNull();
  },
});

/** Phone width (390px): one card across, in order (the cards follow the section's own width). */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(cards[1].getBoundingClientRect().top).toBeGreaterThan(cards[0].getBoundingClientRect().bottom - 1);
  },
});

import { expect, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { HairlineFigure } from '@/components/about-summary/hairline-figure';
import { LANDING } from '@/content/landing';
import { WHAT_I_DO_ART } from '@/content/what-i-do-art';

import { PluckLine } from './pluck-line';
import { ServiceCards } from './service-cards';

/**
 * "What I do" as a dark sheet: a very large title, a sentence, a pill, a vertical line that rings
 * like a guitar string when plucked, a statement in large type, then six cards two across with a
 * heading, a sentence or two, an optional link to a case study and a picture (layout reference: the Services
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
    const intro = canvas.getByText(/^Every product decision is a business decision\./);
    const pill = canvas.getByText('Product design partner');
    const line = canvasElement.querySelector<HTMLElement>('[data-pluck-line]')!;
    // The statement's words are separate elements (they fade in one by one); together they read as written.
    const statement = canvasElement.querySelector<HTMLElement>('[data-cascade]')!;
    await expect(statement.textContent).toMatch(/^The hardest part of a product is deciding what it should be\./);
    const tops = [title, intro, pill, line, statement].map((el) => el.getBoundingClientRect().top);
    await expect([...tops].sort((a, b) => a - b)).toEqual(tops);
    await expect(line.getBoundingClientRect().height).toBeGreaterThan(150);
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await expect(cards).toHaveLength(6);
    await expect(cards.map((card) => within(card).getByRole('heading', { level: 3 }).textContent)).toEqual([
      // Since Dec 14 2026: one project in order (round 17, V4; Justin: "I like V4 let's go with that").
      'The right problem',
      'A shared memory',
      'Feel the difference',
      'The honest version',
      'Decided on evidence',
      'Further ahead each time',
    ]);
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    const box = (i: number) => cards[i].getBoundingClientRect();
    // Two across: the second card is beside the first and hangs lower; the third starts the next row.
    await expect(box(1).left).toBeGreaterThan(box(0).right - 1);
    await expect(box(1).top).toBeGreaterThan(box(0).top + 20);
    await expect(box(2).top).toBeGreaterThan(box(0).bottom - 1);
    await expect(Math.abs(box(2).left - box(0).left)).toBeLessThan(1);
    // "Further ahead each time" sets on two lines, broken after "ahead", and still reads as one title.
    const last = within(cards[5]).getByRole('heading', { level: 3 });
    await expect(last.textContent).toBe('Further ahead each time');
    await expect(last.querySelectorAll('br')).toHaveLength(1);
    // Headlines set tight: a two-line heading's lines sit close (line height 1.05 of the size, not the 1.5 default).
    const h3 = within(cards[0]).getByRole('heading', { level: 3 });
    await expect(parseFloat(getComputedStyle(h3).lineHeight) / parseFloat(getComputedStyle(h3).fontSize)).toBeLessThan(1.1);
    // Every card has a picture. Links are optional: the landing page's cards have none since Dec 13 2026.
    for (const card of cards) {
      await expect(card.querySelector('svg')).not.toBeNull();
    }
    // The sheet is dark on the light page.
    const sheet = canvasElement.querySelector('section')!;
    await expect(sheet).toHaveClass('dark');
  },
});

/**
 * A card fades up once when it comes into view and takes up the same room before and after. Its
 * picture is drawn by the scroll: nothing of it shows below the window, it is part drawn on the way
 * up, whole near the top, and taken apart again when the page scrolls back.
 */
export const CardsFadeUp = meta.story({
  decorators: [
    (Story) => (
      <div>
        <div className="h-[120vh]" />
        <Story />
        <div className="h-[60vh]" />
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
    const art = cards[0].querySelector<HTMLElement>('[data-art]')!;
    const lines = () => [...art.querySelectorAll<SVGGeometryElement>('[data-draw="trace"]')];
    /** How many of the picture's lines are not begun, part drawn, and done. */
    const drawn = () => {
      const all = lines();
      return {
        hidden: all.filter((line) => line.style.visibility === 'hidden').length,
        part: all.filter((line) => line.style.visibility !== 'hidden' && line.style.strokeDasharray === '1').length,
        done: all.filter((line) => line.style.strokeDasharray === '').length,
        all: all.length,
      };
    };
    // Below the window: nothing of the picture is drawn.
    await waitFor(() => expect(lines().length).toBeGreaterThan(5));
    await expect(drawn().hidden).toBe(drawn().all);
    // On its way up the window: the card has arrived, and the picture is under way but not finished.
    window.scrollTo(0, window.scrollY + art.getBoundingClientRect().top - window.innerHeight * 0.7);
    await waitFor(() => expect(cards[0]).toHaveAttribute('data-in'));
    await waitFor(() => {
      const now = drawn();
      expect(now.part + now.done).toBeGreaterThan(0);
      expect(now.done).toBeLessThan(now.all);
    });
    // Well up the window: every line is drawn, and the picture is left as it was given.
    window.scrollTo(0, window.scrollY + art.getBoundingClientRect().top - window.innerHeight * 0.3);
    await waitFor(() => expect(drawn().done).toBe(drawn().all));
    await waitFor(() => expect(Number(getComputedStyle(cards[0]).opacity)).toBeGreaterThan(0.99), { timeout: 3000 });
    // Its size in the layout has not changed: nothing below it moved.
    await expect(cards[0].offsetHeight).toBe(height);
    // A pointer coming onto the card changes nothing.
    cards[0].dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }));
    await expect(drawn().done).toBe(drawn().all);
    // Scrolled back up: the picture is taken apart again.
    window.scrollTo(0, 0);
    await waitFor(() => expect(drawn().hidden).toBe(drawn().all));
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
    // Pulled past its reach, it slips free from as far as it would go and keeps moving on its own:
    // every shape it draws is noted. (How many there are depends on how fast the browser is drawing,
    // so the test does not look for one moment of the swing.)
    const shapes = new Set<string>();
    const watch = new MutationObserver(() => shapes.add(path.getAttribute('d')!));
    watch.observe(path, { attributes: true, attributeFilter: ['d'] });
    move(60);
    await waitFor(() => expect(shapes.size).toBeGreaterThanOrEqual(3), { timeout: 3000 });
    await expect(bend()).toBeLessThanOrEqual(26.5);
    // And it comes to rest, straight.
    await waitFor(() => expect(bend()).toBe(0), { timeout: 5000 });
    watch.disconnect();
    // On the way it swung smaller and smaller: the last shapes before rest are nearly straight.
    const sizes = [...shapes].map((d) => Math.max(...[...d.matchAll(/[ML](-?[\d.]+) /g)].map((m) => Math.abs(Number(m[1])))));
    await expect(sizes.at(-2)!).toBeLessThan(2);
  },
});

/**
 * The line draws itself in from the top when it comes into view, and the statement under it fades
 * in word by word. Both happen once.
 */
export const LineDrawsAndStatementCascades = meta.story({
  play: async ({ canvasElement }) => {
    const line = canvasElement.querySelector<HTMLElement>('[data-pluck-line]')!;
    const statement = canvasElement.querySelector<HTMLElement>('[data-cascade]')!;
    const words = [...statement.querySelectorAll<HTMLElement>(':scope > span')];
    // Every word of the statement is there, in order, as real text.
    await expect(statement.textContent).toBe(LANDING.design.statement);
    await expect(words.length).toBe(LANDING.design.statement!.split(/\s+/).length);
    line.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(line).toHaveAttribute('data-in'), { timeout: 3000 });
    // Drawn in: the whole height of the line is uncovered.
    await waitFor(() => expect(getComputedStyle(line.querySelector('svg')!).clipPath).toMatch(/^inset\(0px -200px( 0px)?\)?/), { timeout: 4000 });
    statement.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(statement).toHaveAttribute('data-in'), { timeout: 3000 });
    // The words come one after the other: each starts later than the one before, and the last arrives.
    const delays = words.map((word) => parseFloat(getComputedStyle(word).transitionDelay));
    await expect(delays.every((delay, i) => i === 0 || delay > delays[i - 1])).toBe(true);
    await waitFor(() => expect(getComputedStyle(words[words.length - 1]).opacity).toBe('1'), { timeout: 6000 });
  },
});

/** Without the sentence, pill and statement, and without pictures: the line stays, and the room for pictures is kept. */
export const BareHeadNoPictures = meta.story({
  args: { intro: undefined, label: undefined, statement: undefined, renderArt: undefined },
  play: async ({ canvas }) => {
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await expect(cards[0].querySelector('svg')).toBeNull();
    await waitFor(() => expect(cards[0].getBoundingClientRect().height).toBeGreaterThan(300));
    await expect(canvas.queryByText('Product design partner')).toBeNull();
  },
});

/** Whatever is given as children closes the sheet, under the cards (the landing page puts the tools dock there). */
export const WithAClosingBlock = meta.story({
  args: { children: <p className="mt-16 text-center text-foreground/60">Closing block</p> },
  play: async ({ canvas }) => {
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await waitFor(() => expect(cards[5].getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(canvas.getByText('Closing block').getBoundingClientRect().top).toBeGreaterThan(cards[5].getBoundingClientRect().bottom - 1);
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

/** The Liniqo drawing for each card, as on the landing page */
const liniqo = (i: number) => {
  const Art = WHAT_I_DO_ART[i];
  return Art ? <Art className="h-auto max-h-full w-auto max-w-[88%] text-white/85" /> : null;
};

/** Picture on top (`artAt="top"`): each card opens with its drawing, larger, above the heading, as the landing page shows them since Dec 13 2026. */
export const PictureOnTop = meta.story({
  args: { artAt: 'top', renderArt: liniqo },
  play: async ({ canvas }) => {
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await waitFor(() => expect(cards[0].querySelector('[data-art] svg')).not.toBeNull());
    for (const card of cards) {
      const art = card.querySelector<HTMLElement>('[data-art]')!;
      const heading = within(card).getByRole('heading', { level: 3 });
      await expect(card.firstElementChild).toBe(art);
      await expect(art.getBoundingClientRect().bottom).toBeLessThanOrEqual(heading.getBoundingClientRect().top + 1);
    }
  },
});

/** Picture on top at phone width (390px): the drawing fills most of the card's width. */
export const PictureOnTopOnPhone = meta.story({
  args: { artAt: 'top', renderArt: liniqo },
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const card = within(canvas.getByRole('list')).getAllByRole('listitem')[0];
    await waitFor(() => expect(card.querySelector('[data-art] svg')).not.toBeNull());
    const svg = card.querySelector('[data-art] svg')!;
    await waitFor(() => expect(svg.getBoundingClientRect().width).toBeGreaterThan(card.getBoundingClientRect().width * 0.6));
  },
});

/**
 * Phone carousel (`carouselOnPhone`, 390px): one large drawing above a row of cards to swipe. The
 * drawing changes to the card in the middle; the dots show where the row is and jump to any card.
 */
export const PhoneCarousel = meta.story({
  args: { artAt: 'top', carouselOnPhone: true, renderArt: liniqo },
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, userEvent }) => {
    const row = canvas.getByRole('list');
    const cards = within(row).getAllByRole('listitem');
    const shown = () => document.querySelector('[data-active] svg');
    // Every headline sits on two lines in the phone carousel.
    for (const card of cards) {
      const h = within(card).getByRole('heading', { level: 3 });
      await expect(Math.round(h.getBoundingClientRect().height / parseFloat(getComputedStyle(h).lineHeight))).toBe(2);
    }
    // Each card is a stop a fast swipe can't fly past.
    await expect(getComputedStyle(cards[1]).scrollSnapStop).toBe('always');
    // One row: the second card sits beside the first, not under it.
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(Math.abs(cards[1].getBoundingClientRect().top - cards[0].getBoundingClientRect().top)).toBeLessThan(2);
    // The first card's drawing shows above the row; the cards carry no drawing of their own.
    await waitFor(() => expect(shown()).not.toBeNull());
    const first = shown();
    await expect(cards[0].querySelector('svg')?.checkVisibility()).toBeFalsy();
    // The third dot brings the third card to the middle and its drawing above.
    await userEvent.click(canvas.getByRole('button', { name: 'Show "Feel the difference"' }));
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Show "Feel the difference"' })).toHaveAttribute('aria-current', 'true'));
    await expect(shown()).not.toBe(first);
    // Once the row has stopped, the third card is in its middle.
    await waitFor(() => {
      const box = cards[2].getBoundingClientRect();
      const rowBox = row.getBoundingClientRect();
      expect(Math.abs(box.left + box.width / 2 - (rowBox.left + rowBox.width / 2))).toBeLessThan(4);
    });
    // Dragged with a mouse, like a finger swipe, the row moves one card along: here to the fourth.
    const middle = cards[2].getBoundingClientRect();
    const y = middle.top + middle.height / 2;
    const x = middle.left + middle.width / 2;
    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: cards[2], coords: { clientX: x, clientY: y } },
      { target: cards[2], coords: { clientX: x - 60, clientY: y } },
      { target: cards[2], coords: { clientX: x - 120, clientY: y } },
      { keys: '[/MouseLeft]', target: cards[2], coords: { clientX: x - 120, clientY: y } },
    ]);
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Show "The honest version"' })).toHaveAttribute('aria-current', 'true'));
  },
});

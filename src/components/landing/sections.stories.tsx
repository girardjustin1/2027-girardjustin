import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { HairlineFigure } from '@/components/about-summary/hairline-figure';
import { LANDING, LANDING_STEPS } from '@/content/landing';

import { StepCards } from './step-cards';

const page = (Story: () => React.ReactNode) => (
  <div className="bg-background font-sans text-foreground">
    <p className="m-0 flex h-[50svh] items-end justify-center pb-10 text-sm text-muted-foreground">Scroll down</p>
    <Story />
    <div className="h-[60svh]" />
  </div>
);

/**
 * "How I work" as a stack of cards (layout reference: cuberto.com). A card starts closed on the
 * light grey and opens dark, with its isometric figure, as it scrolls into view.
 * Parked: Justin took this section off the landing page on Dec 3 2026 and asked for the design to
 * be kept here for the time being. The landing page can show it again by being given `steps`.
 */
const meta = preview.meta({
  title: 'Landing Page/Step Cards',
  component: StepCards,
  parameters: { layout: 'fullscreen' },
  args: {
    title: LANDING_STEPS.title,
    steps: LANDING_STEPS.items,
    renderArt: (i: number, open: boolean) => {
      const figure = LANDING_STEPS.items[i].figure;
      return figure ? <HairlineFigure figure={figure} play={open} accent tone="bright" className="h-full w-auto" /> : null;
    },
  },
  argTypes: { renderArt: { control: false } },
  decorators: [page],
});

/** Scroll down: each card opens and turns dark as it comes up the window. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('button')).toHaveLength(5);
    const first = canvas.getByRole('button', { name: 'Understand' });
    first.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(first).toHaveAttribute('aria-expanded', 'true'));
    await expect(first.closest('li')).toHaveClass('dark');
    // The last card is still below the line, closed and light.
    await expect(canvas.getByRole('button', { name: 'Review and hand off' })).toHaveAttribute('aria-expanded', 'false');
  },
});

/** Scrolled to the end: every card is open. */
export const AllOpen = meta.story({
  play: async ({ canvas }) => {
    const last = canvas.getByRole('button', { name: 'Review and hand off' });
    last.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(last).toHaveAttribute('aria-expanded', 'true'));
    await expect(canvas.getAllByRole('button', { expanded: true })).toHaveLength(5);
  },
});

/** A title is a button: it opens or closes its card without scrolling. */
export const ClickATitle = meta.story({
  play: async ({ canvas, userEvent }) => {
    const last = canvas.getByRole('button', { name: 'Review and hand off' });
    await userEvent.click(last);
    await expect(last).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(canvas.getByText(/Feedback comes in and I update the prototype/)).toBeVisible());
  },
});

/** With a paragraph, the title is set small beside it, as on the reference. */
export const WithIntro = meta.story({ args: { intro: LANDING.why.text } });

import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { ABOUT_ART_NAMES, ABOUT_SUMMARY, HAIRLINE_OPTIONS } from '@/content/about-summary';

import { HairlineFigure } from './hairline-figure';
import { ScrollSteps } from './scroll-steps';

const STEPS = ABOUT_SUMMARY.process.steps.map(({ title, text }) => ({ title, text }));
/** The picked Hairline figure for each of the five process steps. */
const FIGURES = ABOUT_ART_NAMES.slice(5).map((name) => HAIRLINE_OPTIONS[name][0]);

const figures =
  (accent = false) =>
  (index: number, active: boolean) => (
    <div className="flex size-full items-center justify-center p-[6%]">
      <HairlineFigure figure={FIGURES[index]} play={active} accent={accent} className="h-full w-auto" />
    </div>
  );

/** Finds the tall block that pins, and scrolls the window to the middle of one step's stretch. */
function scrollToStep(canvasElement: HTMLElement, index: number) {
  const block = canvasElement.querySelector<HTMLElement>('[style*="svh"]')!;
  const total = block.offsetHeight - window.innerHeight;
  const top = block.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + ((index + 0.5) / STEPS.length) * total });
}

/**
 * "How I work" as a scroll interaction (draft). The section pins to the window; the figure cards
 * stack on the left and the step headings light up one at a time on the right. Layout reference:
 * a section on klarna.com/us. The figures are Hairline's; the copy is the About draft's.
 */
const meta = preview.meta({
  title: 'Showcase (new base)/Drafts/About Scroll Steps',
  component: ScrollSteps,
  parameters: { layout: 'fullscreen' },
  args: {
    label: ABOUT_SUMMARY.process.title,
    steps: STEPS,
    renderArt: figures(),
    className: 'mx-auto w-full max-w-[1600px] px-[clamp(20px,5vw,80px)]',
  },
  argTypes: { renderArt: { control: false } },
  decorators: [
    (Story) => (
      <div className="bg-background font-sans text-foreground">
        <p className="m-0 flex h-[45svh] items-end justify-center pb-10 text-sm text-muted-foreground">Scroll down</p>
        <Story />
        <p className="m-0 flex h-[45svh] items-start justify-center pt-10 text-sm text-muted-foreground">The page carries on here</p>
      </div>
    ),
  ],
});

/** Scroll down: the section pins, and each stretch of scrolling brings the next step to the front. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(5));
    await expect(canvas.getByRole('heading', { name: 'How I work' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Understand' })).toHaveAttribute('aria-current', 'step');
  },
});

/** Scrolled to the third step: its heading is lit and its text is open; the second step's card peeks out behind. */
export const ThirdStep = meta.story({
  play: async ({ canvas, canvasElement }) => {
    scrollToStep(canvasElement, 2);
    const third = canvas.getByRole('button', { name: 'Build the system' });
    await waitFor(() => expect(third).toHaveAttribute('aria-current', 'step'));
    await expect(canvas.getByRole('button', { name: 'Map the flow' })).not.toHaveAttribute('aria-current');
    await waitFor(() => expect(canvas.getByText(/Tokens, components and patterns/)).toBeVisible());
  },
});

/** A heading is a button: clicking it scrolls to its step. */
export const ClickAHeading = meta.story({
  play: async ({ canvas, userEvent }) => {
    const fourth = canvas.getByRole('button', { name: 'Prototype in code' });
    await userEvent.click(fourth);
    await waitFor(() => expect(fourth).toHaveAttribute('aria-current', 'step'), { timeout: 5000 });
  },
});

/** The last step, with the lit strokes in the brand green. */
export const GreenHighlight = meta.story({
  args: { renderArt: figures(true) },
  play: async ({ canvas, canvasElement }) => {
    scrollToStep(canvasElement, 4);
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Review and hand off' })).toHaveAttribute('aria-current', 'step'));
  },
});

/** Dark theme. */
export const Dark = meta.story({
  globals: { theme: 'dark' },
  play: async ({ canvasElement }) => {
    scrollToStep(canvasElement, 1);
  },
});

/** Phone width (390px): no pinning. Every step is in the page, picture above its text. */
export const AsAListOnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full border-x border-border">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('heading', { level: 3 })).toHaveLength(5);
    await expect(canvas.queryByRole('button', { name: 'Understand' })).toBeNull();
    await expect(canvas.getByText(/Feedback comes in and I turn it around fast/)).toBeVisible();
  },
});

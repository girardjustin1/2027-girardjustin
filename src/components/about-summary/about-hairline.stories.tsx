import { Fragment, useState, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';
import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { Button } from '@/components/ui/button';
import { ABOUT_ART_NAMES, ABOUT_SUMMARY, HAIRLINE_OPTIONS, aboutArt, aboutSummary, type AboutArtName } from '@/content/about-summary';

import { AboutSummary } from './about-summary';
import { HairlineFigure } from './hairline-figure';

/**
 * Trial of @lucasmarkes/hairline (MIT) on the About draft: isometric line figures that answer the
 * pointer. Draft for review, not wired into the prototype. The figures are the library's own
 * objects; none is a drawing of Justin's work.
 */
const meta = preview.meta({
  title: 'Showcase (new base)/Drafts/About Page (Hairline figures)',
  component: AboutSummary,
  parameters: { layout: 'fullscreen' },
  args: aboutSummary({ hero: 'paper', design: 'paper', process: 'hairline' }),
});

/**
 * Option A. Paper stills for the hero and "What I design"; Hairline figures for the five process
 * steps. Move the pointer over a figure. Left alone, each one walks through its answer.
 */
export const ProcessSteps = meta.story({
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(5));
    await expect(canvasElement.querySelectorAll('.line-art')).toHaveLength(0);
  },
});

/** Option B. Hairline figures for every picture on the page. */
export const EveryPicture = meta.story({
  args: aboutSummary({ hero: 'hairline', design: 'hairline', process: 'hairline' }),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(10));
  },
});

/**
 * "How I work" told by scrolling: the section pins, the figures stack on the left and the five step
 * headings light up one at a time (only the figure in front moves). Scroll down to it, or click a
 * heading. At phone width it is a plain list.
 */
export const ProcessOnScroll = meta.story({
  args: { ...aboutSummary({ hero: 'paper', design: 'paper', process: 'hairline' }), processLayout: 'scroll' },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(5));
    await expect(canvas.getByRole('button', { name: 'Understand' })).toHaveAttribute('aria-current', 'step');
    const third = canvas.getByRole('button', { name: 'Build the system' });
    await userEvent.click(third);
    await waitFor(() => expect(third).toHaveAttribute('aria-current', 'step'), { timeout: 5000 });
    await expect(canvas.getByRole('button', { name: 'Understand' })).not.toHaveAttribute('aria-current');
  },
});

/** Mounts the page again on demand, so the first moments after load can be watched more than once. */
function ReplayOnLoad({ children }: { children: ReactNode }) {
  const [run, setRun] = useState(0);
  return (
    <>
      <Fragment key={run}>{children}</Fragment>
      <Button
        variant="outline"
        size="sm"
        className="fixed right-4 bottom-4 z-50 bg-background shadow-sm"
        onClick={() => setRun((n) => n + 1)}
      >
        <RotateCcw data-icon="inline-start" />
        Replay load
      </Button>
    </>
  );
}

/**
 * The first screen as a visitor gets it. Nothing draws in: the hero figure is on the page at rest
 * from the first frame, and about two seconds later it starts walking through its loop on its own.
 * The figures further down do the same once they scroll into view. "Replay load" mounts the page
 * again; under reduced motion the figures stay at rest.
 */
export const OnLoad = meta.story({
  args: aboutSummary({ hero: 'hairline', design: 'hairline', process: 'hairline' }),
  decorators: [
    (Story) => (
      <ReplayOnLoad>
        <Story />
      </ReplayOnLoad>
    ),
  ],
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(10));
    const first = canvasElement.querySelector('[data-hairline] svg');
    await userEvent.click(canvas.getByRole('button', { name: 'Replay load' }));
    await waitFor(() => expect(canvasElement.querySelector('[data-hairline] svg')).not.toBe(first));
    await expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(10);
  },
});

/** Option B with the lit strokes in the brand green. */
export const EveryPictureGreen = meta.story({
  args: aboutSummary({ hero: 'hairline-green', design: 'hairline-green', process: 'hairline-green' }),
});

/** Option B in the dark theme. */
export const EveryPictureDark = meta.story({
  args: aboutSummary({ hero: 'hairline', design: 'hairline', process: 'hairline' }),
  globals: { theme: 'dark' },
});

const COPY: Record<AboutArtName, { title: string; text: string }> = {
  'hero-kit-of-parts': { title: ABOUT_SUMMARY.title, text: ABOUT_SUMMARY.lead },
  ...Object.fromEntries(ABOUT_SUMMARY.design.items.map((item, i) => [ABOUT_ART_NAMES[1 + i], item])),
  ...Object.fromEntries(ABOUT_SUMMARY.process.steps.map((item, i) => [ABOUT_ART_NAMES[5 + i], item])),
} as Record<AboutArtName, { title: string; text: string }>;

/**
 * Each line of copy beside the figures that could stand for it. The first figure in a row is the
 * pick; the last two columns are the same idea from the Higgsfield sets, for comparison.
 */
export const OptionsBoard = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="min-h-svh bg-background px-[clamp(20px,4vw,64px)] py-12 text-foreground">
      <ul className="m-0 list-none p-0">
        {ABOUT_ART_NAMES.map((name) => {
          const paper = aboutArt('paper', name);
          return (
            <li key={name} className="grid items-center gap-6 border-t border-border py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,13fr)]">
              <div>
                <h2 className="font-heading text-2xl font-medium tracking-tight">{COPY[name].title}</h2>
                <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-muted-foreground">{COPY[name].text}</p>
              </div>
              <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4">
                {HAIRLINE_OPTIONS[name].map((figure, i) => (
                  <li key={figure}>
                    <div className="flex aspect-[5/4] items-center justify-center overflow-hidden rounded-2xl bg-muted p-[3%]">
                      <HairlineFigure figure={figure} className="h-full w-auto" />
                    </div>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">
                      Hairline · {figure}
                      {i === 0 && ' (pick)'}
                    </p>
                  </li>
                ))}
                <li className="sm:col-start-4">
                  <div className="aspect-[5/4] overflow-hidden rounded-2xl bg-muted">
                    {paper.kind === 'image' && <img src={paper.src} alt="" className="size-full object-cover" />}
                  </div>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">Higgsfield · paper</p>
                </li>
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const count = Object.values(HAIRLINE_OPTIONS).flat().length;
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-hairline] svg')).toHaveLength(count));
  },
});

import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { ABOUT_ART_NAMES, ABOUT_ART_OTHER_DIRECTIONS, ABOUT_SUMMARY, aboutArt, aboutSummary } from '@/content/about-summary';

import { AboutSummary } from './about-summary';
import { LineArt } from './line-art';

/**
 * Draft for review, not wired into the prototype.
 * About as a design summary and process. Layout reference: cuberto.com/services/product-design
 * (looked at Dec 2 2026); nothing of theirs is used. Pictures were generated with Higgsfield.
 * The wording is a draft that Justin has not signed off.
 */
const meta = preview.meta({
  title: 'Showcase (new base)/Drafts/About Page',
  component: AboutSummary,
  parameters: { layout: 'fullscreen' },
  args: ABOUT_SUMMARY,
});

/**
 * The recommended mix: cut-paper stills for the hero and "What I design", and line icons for the
 * five process steps. Each icon draws itself the first time it scrolls into view.
 */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Product design and design systems' })).toBeVisible();
    await expect(canvas.getAllByRole('article')).toHaveLength(7);
    await expect(canvas.getAllByRole('listitem').filter((li) => li.closest('ol'))).toHaveLength(5);
    await expect(canvas.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/girardjustin/');
    await expect(canvas.getByRole('img', { name: 'DraftKings' })).toBeInTheDocument();
    // No feedback section until there are real recommendations to show.
    await expect(canvas.queryByRole('heading', { name: 'Feedback' })).not.toBeInTheDocument();

    // A process icon waits until it is scrolled to, then plays.
    const icons = canvasElement.querySelectorAll<HTMLElement>('.line-art');
    await expect(icons).toHaveLength(5);
    const last = icons[4];
    last.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(last).toHaveAttribute('data-drawn', 'true'));
  },
});

/** Every picture from the cut-paper set. */
export const PaperImagery = meta.story({
  args: aboutSummary({ hero: 'paper', design: 'paper', process: 'paper' }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.line-art')).toHaveLength(0);
    await expect(canvasElement.querySelectorAll('main img[alt=""]')).toHaveLength(10);
  },
});

/** Every picture from the line set, all animated. */
export const LineImagery = meta.story({
  args: aboutSummary({ hero: 'line', design: 'line', process: 'line' }),
  play: async ({ canvasElement }) => {
    const icons = canvasElement.querySelectorAll<HTMLElement>('.line-art');
    await expect(icons).toHaveLength(10);
    // The hero icon is on screen at load, so it plays straight away.
    await waitFor(() => expect(icons[0]).toHaveAttribute('data-drawn', 'true'));
  },
});

/**
 * Where feedback would sit. PLACEHOLDER TEXT: there are no recommendations in the workspace yet,
 * and none will be written for Justin. He supplies the real ones and confirms each name.
 */
export const WithFeedbackPlaceholders = meta.story({
  args: {
    quotes: {
      title: 'Feedback',
      items: [1, 2, 3].map((n) => ({
        quote: `Placeholder ${n}. A recommendation from LinkedIn goes here, word for word.`,
        name: 'Name to come',
        role: 'Role and company to come',
      })),
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Feedback' })).toBeVisible();
    await expect(canvas.getAllByRole('figure')).toHaveLength(3);
  },
});

/** Dark theme. The paper stills stay light; the line icons follow the theme. */
export const DarkTheme = meta.story({ globals: { theme: 'dark' } });

/** Phone width (390px): one column, pictures above their text. */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full border-x border-border">
        <Story />
      </div>
    ),
  ],
});

const DIRECTIONS = [
  { name: 'Paper', note: 'Cut-paper stills. Full set of ten. Used for the hero and "What I design".', set: 'paper' as const },
  { name: 'Line', note: 'SVG icons that draw themselves. Full set of ten. Used for the process steps.', set: 'line' as const },
];

/**
 * All the imagery on one board, to pick a direction. Two directions have a full set of ten; the
 * other two (dark and flat) have test images only.
 */
export const ImageryDirections = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="min-h-svh bg-background px-[clamp(20px,4vw,64px)] py-12 text-foreground">
      {DIRECTIONS.map((direction) => (
        <section key={direction.name} aria-label={direction.name} className="mb-14">
          <h2 className="font-heading text-2xl font-medium">{direction.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{direction.note}</p>
          <ul className="m-0 mt-5 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-5">
            {ABOUT_ART_NAMES.map((name) => {
              const art = aboutArt(direction.set, name);
              return (
                <li key={name}>
                  <div className="aspect-[1024/688] overflow-hidden rounded-2xl bg-muted">
                    {art.kind === 'image' ? (
                      <img src={art.src} alt="" className="size-full object-cover" />
                    ) : (
                      <LineArt svg={art.svg} className="[--line-art-surface:var(--card)]" />
                    )}
                  </div>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">{name}</p>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <section aria-label="Not taken further">
        <h2 className="font-heading text-2xl font-medium">Not taken further</h2>
        <p className="mt-1 text-sm text-muted-foreground">Test images only: a dark direction and a flat one. Either can be made into a full set.</p>
        <ul className="m-0 mt-5 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-5">
          {Object.entries(ABOUT_ART_OTHER_DIRECTIONS).map(([name, src]) => (
            <li key={name}>
              <img src={src} alt="" className="aspect-[1024/688] w-full rounded-2xl object-cover" />
              <p className="mt-2 font-mono text-xs text-muted-foreground">{name}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.line-art')).toHaveLength(10);
    await expect(canvasElement.querySelectorAll('img')).toHaveLength(13);
  },
});

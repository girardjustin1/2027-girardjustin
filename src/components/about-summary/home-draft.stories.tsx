import { expect, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { HOME_DRAFT, homeDraft } from '@/content/home-draft';

import { AboutSummary } from './about-summary';

/**
 * A long home page (draft) in the section order of klarna.com/us, Justin's reference, with his
 * content: hero, a row of project cards that grow on hover, "How I work" pinned while the isometric
 * figures stack, then what he designs, logos, the 20 years block, who he works with and a closing
 * panel. The copy is the GJ Copywriter Agent's first draft (Dec 3 2026), not yet reviewed by Justin.
 * Runs in the prototype at `#/home-draft`. It does not replace the Showcase.
 */
const meta = preview.meta({
  title: 'Showcase (new base)/Drafts/Home Page (Klarna layout)',
  component: AboutSummary,
  parameters: { layout: 'fullscreen' },
  args: HOME_DRAFT,
});

/** The whole page. Hover a project card; scroll down to the pinned "How I work" section. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
    const work = canvas.getByRole('list', { name: 'Selected work' });
    await expect(within(work).getAllByRole('link')).toHaveLength(6);
    await expect(within(work).getAllByRole('link')[0]).toHaveAttribute('href', '#/showcase/fusion-worldwide');
    await expect(canvas.getByRole('link', { name: 'TenFore Golf' })).toHaveAttribute('href', '#/work/tenfore-golf');
    await expect(canvas.getByRole('heading', { level: 1, name: 'Design systems, built as working code' })).toBeVisible();
    // The sections run in the reference's order: cards, then the pinned steps, then the rest.
    const ids = [...canvasElement.querySelectorAll('main section')].map((section) => section.getAttribute('aria-labelledby') ?? 'facts');
    await expect(ids).toEqual(['about-title', 'about-work', 'about-process', 'about-design', 'about-logos', 'facts', 'about-audiences', 'about-closing']);
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Understand' })).toHaveAttribute('aria-current', 'step'));
  },
});

/** A hovered project card grows wide, the others narrow, and its pill shows the name and category. */
export const ProjectCardGrows = meta.story({
  play: async ({ canvas, userEvent }) => {
    const work = canvas.getByRole('list', { name: 'Selected work' });
    const cards = within(work).getAllByRole('link');
    await waitFor(() => expect(cards[1].getBoundingClientRect().width).toBeGreaterThan(0));
    const before = cards.map((card) => card.getBoundingClientRect().width);
    await userEvent.hover(cards[1]);
    await waitFor(() => expect(cards[1].getBoundingClientRect().width).toBeGreaterThan(before[1] * 2), { timeout: 3000 });
    await expect(cards[0].getBoundingClientRect().width).toBeLessThan(before[0] * 0.85);
    await expect(within(cards[1]).getByText('Pet Insurance')).toBeInTheDocument();
  },
});

/** The arrow buttons move the row along when there are more cards than fit. */
export const ProjectRowArrows = meta.story({
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole('button', { name: 'Next' });
    await expect(canvas.getByRole('button', { name: 'Previous' })).toBeDisabled();
    await userEvent.click(next);
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Previous' })).toBeEnabled(), { timeout: 3000 });
  },
});

/**
 * Nav and body text in DM Sans, the open-source typeface closest to the reference site's (same
 * foundry). Headings stay in Inter. The Typeface button in the toolbar applies it to any story.
 */
export const DmSansBody = meta.story({ globals: { typeface: 'dm-sans-body' } });

/** DM Sans for headings too. */
export const DmSansEverywhere = meta.story({ globals: { typeface: 'dm-sans' } });

/** Dark theme. */
export const Dark = meta.story({ globals: { theme: 'dark' } });

/** The paper stills in place of the isometric figures. */
export const PaperImagery = meta.story({ args: homeDraft('paper') });

/** Phone width (390px): one project card at a time with the next peeking in, and the steps as a plain list. */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button', { name: 'Understand' })).toBeNull();
    await expect(canvas.getAllByRole('heading', { level: 3, name: /Understand|Map the flow/ })).toHaveLength(2);
  },
});

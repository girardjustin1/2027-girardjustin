import { expect, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { HOME_DRAFT, homeDraft } from '@/content/home-draft';

import { AboutSummary } from './about-summary';

/**
 * The landing page: the section order of klarna.com/us, Justin's reference, with his content. Hero
 * with his photo, project cards in rows of four that grow on hover, "How I work" pinned while the
 * isometric figures stack, "What I design" as a centred list linking to case studies, logos, the 20
 * years block, who he has worked with and a closing panel. Copy: the GJ Copywriter Agent's draft (Dec 3 2026) with Justin's decisions of the same day.
 * It is the prototype's front page (`#/`); the one-screen Showcase sits behind its work links.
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
    await expect(within(work).getAllByRole('link')).toHaveLength(7);
    await expect(within(work).getAllByRole('link')[0]).toHaveAttribute('href', '#/showcase/fusion-worldwide');
    await expect(canvas.getByRole('link', { name: 'TenFore Golf' })).toHaveAttribute('href', '#/work/tenfore-golf');
    await expect(canvas.getByRole('heading', { level: 1, name: 'Design systems, built as working code' })).toBeVisible();
    await expect(canvas.getByRole('img', { name: /Justin Girard sitting in the sand/ })).toBeVisible();
    // "What I design" is a list with one item open, linking to a case study.
    await expect(canvas.getByRole('button', { name: 'Design systems' })).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByRole('link', { name: 'See TenFore Golf' })).toHaveAttribute('href', '#/work/tenfore-golf');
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
    // The row reads where the pointer is, so the pointer goes to the middle of the card.
    const box = cards[1].getBoundingClientRect();
    await userEvent.pointer({ target: cards[1], coords: { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 } });
    await waitFor(() => expect(cards[1].getBoundingClientRect().width).toBeGreaterThan(before[1] * 2), { timeout: 3000 });
    await expect(cards[0].getBoundingClientRect().width).toBeLessThan(before[0] * 0.85);
    await expect(within(cards[1]).getByText('Pet Insurance')).toBeInTheDocument();
  },
});

/** The typefaces used until Dec 3 2026 (Inter headings, Plus Jakarta Sans body), for comparison. */
export const PreviousTypefaces = meta.story({ globals: { typeface: 'inter-jakarta' } });

/** Dark theme. */
export const Dark = meta.story({ globals: { theme: 'dark' } });

/** The paper stills in place of the isometric figures, and "What I design" as picture cards. */
export const PaperImagery = meta.story({ args: { ...homeDraft('paper'), designLayout: 'cards', heroPhoto: undefined } });

/** Phone width (390px): project cards two per row, and the steps as a plain list. */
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

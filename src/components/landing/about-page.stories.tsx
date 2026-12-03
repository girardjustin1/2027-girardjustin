import { expect, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { ABOUT_ANGLES, ABOUT_PAGE } from '@/content/about-page';
import { JUSTIN_RESUME } from '@/content/justin-resume';

import { AboutPage } from './about-page';

/**
 * The About page, as it runs at the prototype's `#/about`, in the landing page's type and frame:
 * a very large headline; photos; an introduction; what he is like to work with, on a dark sheet;
 * a block for each kind of reader; his work history from the resume; life outside work; and the
 * booking calendar. The words are the GJ Copywriter Agent's; the opening comes in more than one
 * angle (see the angle stories), so they can be compared.
 */
const meta = preview.meta({
  title: 'Landing Page/About Page',
  component: AboutPage,
  parameters: { layout: 'fullscreen' },
  args: ABOUT_PAGE,
});

/** The whole page, with the angle that is on the site. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement, args }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: args.hero.title })).toBeVisible();
    // Sections in order.
    const ids = [...canvasElement.querySelectorAll('section[aria-labelledby]')].map((section) => section.getAttribute('aria-labelledby'));
    await expect(ids).toEqual(['about-intro', 'about-values', 'about-experience', 'about-outside', 'about-booking']);
    // The bar stays at the top, with About among its links.
    const bar = canvasElement.querySelector<HTMLElement>('[data-landing-nav]')!;
    await expect(within(bar).getByRole('link', { name: 'About' })).toHaveAttribute('href', '#/about');
    // The work history is the resume's, role for role.
    const experience = within(canvasElement.querySelector<HTMLElement>('section[aria-labelledby="about-experience"]')!);
    const rows = experience.getAllByRole('heading', { level: 3 }).map((row) => row.textContent ?? '');
    for (const role of JUSTIN_RESUME.experience) await expect(rows.some((row) => row.includes(role.company) && row.includes(role.title))).toBe(true);
    // Bullets held back until the resume master is fixed do not show: no personal, investor or venue names.
    const shown = args.experience.roles.flatMap((role) => role.bullets).join(' ');
    await expect(shown).not.toMatch(/Portnoy|Nardini|Hyperplane|Vestigo|Sagamore|FloGolf|Prudential/);
    // Every photo is described.
    for (const image of canvas.getAllByRole('img')) if (image.tagName === 'IMG') await expect(image.getAttribute('alt')!.length).toBeGreaterThan(10);
  },
});

/** A role opens to its bullets, word for word from the resume. */
export const ExperienceOpens = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const role = args.experience.roles[3];
    await userEvent.click(canvas.getByRole('button', { name: new RegExp(role.company) }));
    await waitFor(() => expect(canvas.getByText(role.bullets[0])).toBeVisible());
  },
});

/** The other angles on the opening (headline, the sentence under it and the introduction), one story each. */
export const AngleTwo = meta.story({
  args: ABOUT_ANGLES[1] ? { hero: ABOUT_ANGLES[1].hero, intro: ABOUT_ANGLES[1].intro } : {},
});

export const AngleThree = meta.story({
  args: ABOUT_ANGLES[2] ? { hero: ABOUT_ANGLES[2].hero, intro: ABOUT_ANGLES[2].intro } : {},
});

/** Without the blocks for each reader and without the photos: the page still holds together. */
export const Bare = meta.story({
  args: { readers: [], photos: [], outside: undefined },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-about-photos]')).toBeNull();
    await expect(canvasElement.querySelector('section[aria-labelledby="about-outside"]')).toBeNull();
  },
});

/** Phone width (390px). */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      // The transform keeps the page's fixed bar inside this frame (it then scrolls away with the page, here only).
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border [transform:translateZ(0)]">
        <Story />
      </div>
    ),
  ],
});

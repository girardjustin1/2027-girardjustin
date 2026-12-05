import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { JUSTIN_RESUME_PLAIN as JUSTIN_RESUME } from '@/content/justin-resume-sheets';

import { ExperienceTimeline, roleSlug } from './experience-timeline';

/**
 * A work history as a timeline: a line with a ring at each role, and beside it where, as what and
 * when, then what was done there, word for word from the resume. Everything is in view; nothing
 * opens or closes. Used on the About page.
 */
const meta = preview.meta({
  title: 'Landing Page/Experience Timeline',
  component: ExperienceTimeline,
  parameters: { layout: 'padded' },
  args: { roles: JUSTIN_RESUME.experience },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[1100px] bg-background py-10 font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** Every role given, in the order given, with its bullets in view and nothing to press. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const entries = canvasElement.querySelectorAll('[data-experience-timeline] > li');
    await expect(entries).toHaveLength(JUSTIN_RESUME.experience.length);
    await expect(canvas.queryAllByRole('button')).toHaveLength(0);
    // The first role with bullets (the freelance role at the top has none yet).
    const first = JUSTIN_RESUME.experience.find((role) => role.bullets.length > 0)!;
    await expect(canvas.getByRole('heading', { level: 3, name: new RegExp(first.company) })).toHaveTextContent(first.title);
    await expect(canvas.getByText(first.bullets[0])).toBeVisible();
    await expect(canvas.getByText(`${first.start} to ${first.end}`)).toBeVisible();
    // Each entry can be led to by an address.
    for (const role of JUSTIN_RESUME.experience) await expect(canvasElement.querySelector(`#role-${roleSlug(role.company)}`)).not.toBeNull();
  },
});

/** A role with nothing listed under it is its heading and dates alone. */
export const RoleWithoutBullets = meta.story({
  args: { roles: [{ ...JUSTIN_RESUME.experience[0], bullets: [] }, JUSTIN_RESUME.experience[1]] },
  play: async ({ canvasElement }) => {
    const entries = canvasElement.querySelectorAll('[data-experience-timeline] > li');
    await expect(entries).toHaveLength(2);
    await expect(entries[0].querySelector('ul')).toBeNull();
  },
});

/** Each role with its one-line company description in place of bullets, as the About page shows them. */
export const WithCompanyLines = meta.story({
  args: {
    roles: JUSTIN_RESUME.experience.slice(0, 2).map((role, i) => ({
      ...role,
      bullets: [],
      about: ['Concurrent contract; publisher ad platform, design systems for its product and blog.', 'Concurrent contract; event hotel booking platform with Presto ticketing.'][i],
    })),
  },
  play: async ({ canvas, canvasElement }) => {
    const entries = canvasElement.querySelectorAll('[data-experience-timeline] > li');
    await expect(entries[0].querySelector('ul')).toBeNull();
    const line = canvas.getByText(/publisher ad platform/);
    await expect(line).toBeVisible();
    // The line sits under the dates.
    const dates = entries[0].querySelector('p')!;
    await expect(dates.compareDocumentPosition(line) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  },
});

/** A role can carry links to see its work; they open in a new tab. */
export const RoleWithALink = meta.story({
  args: { roles: [{ ...JUSTIN_RESUME.experience[0], links: [{ label: 'View Storybook', href: 'https://girardjustin1.github.io/nimbus-webflow/' }] }, { ...JUSTIN_RESUME.experience[1], links: undefined }] },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'View Storybook' });
    await expect(link).toHaveAttribute('href', 'https://girardjustin1.github.io/nimbus-webflow/');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(canvas.getAllByRole('link')).toHaveLength(1);
  },
});

/** One role: a ring and no line below it. */
export const OneRole = meta.story({ args: { roles: JUSTIN_RESUME.experience.slice(0, 1) } });

/** Phone width (390px). */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border px-5">
        <Story />
      </div>
    ),
  ],
});

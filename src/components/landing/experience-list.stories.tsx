import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { JUSTIN_RESUME } from '@/content/justin-resume';

import { ExperienceList } from './experience-list';

/**
 * A work history as ruled rows: when, where and as what. A row opens to show what was done there,
 * word for word from the resume; one button opens or closes them all. Used on the About page.
 */
const meta = preview.meta({
  title: 'Landing Page/Experience List',
  component: ExperienceList,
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

/** Every role on the resume, closed: dates, company and title. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    const rows = canvas.getAllByRole('button', { expanded: false });
    await expect(rows).toHaveLength(JUSTIN_RESUME.experience.length);
    await expect(canvas.getByRole('button', { name: /Pawlicy Advisor/ })).toHaveTextContent('Principal Designer');
    await expect(canvas.getByRole('button', { name: /Pawlicy Advisor/ })).toHaveTextContent('Aug 2019 to Apr 2020');
  },
});

/** A row opens to its bullets, as the resume has them; opening another leaves the first open. */
export const OpenARole = meta.story({
  play: async ({ canvas, userEvent }) => {
    const role = JUSTIN_RESUME.experience[0];
    const row = canvas.getByRole('button', { name: new RegExp(role.company) });
    await userEvent.click(row);
    await expect(row).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(canvas.getByText(role.bullets[0])).toBeVisible());
    await userEvent.click(canvas.getByRole('button', { name: new RegExp(JUSTIN_RESUME.experience[1].company) }));
    await expect(canvas.getAllByRole('button', { expanded: true })).toHaveLength(2);
  },
});

/** One button opens every role; once all are open it closes them. */
export const ExpandAndCollapseAll = meta.story({
  play: async ({ canvas, userEvent }) => {
    const all = canvas.getByRole('button', { name: 'Expand all' });
    await userEvent.click(all);
    await expect(canvas.getAllByRole('button', { expanded: true })).toHaveLength(JUSTIN_RESUME.experience.length);
    await expect(all).toHaveTextContent('Collapse all');
    await userEvent.click(all);
    await expect(canvas.queryAllByRole('button', { expanded: true })).toHaveLength(0);
  },
});

/** Roles can be open from the start. */
export const FirstOpen = meta.story({ args: { open: [0] } });

/** A role with nothing listed under it is a plain line, not a button. */
export const RoleWithoutBullets = meta.story({
  args: { roles: [{ ...JUSTIN_RESUME.experience[0], bullets: [] }, JUSTIN_RESUME.experience[1]] },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('listitem').length).toBeGreaterThanOrEqual(2);
    await expect(canvas.getAllByRole('button')).toHaveLength(1);
  },
});

/** Phone width (390px): the dates sit above the company. */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
});

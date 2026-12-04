import { expect, userEvent, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LEGACY_SHOWCASE } from '@/content/showcase-legacy';

import { Showcase } from './showcase';

/** Every screen of the one-screen site, as it runs at `#/showcase`: covers, a project, its details, the filmstrip, About and Resume. */
const meta = preview.meta({
  title: 'Showcase (new base)/Screens',
  component: Showcase,
  parameters: { layout: 'fullscreen' },
  args: LEGACY_SHOWCASE,
});

/**
 * The work on one screen. The covers are tall round cards in rows of four, so seven sit as four
 * and three (the seventh is a placeholder for now); scroll down for the second row. They rise in one
 * after another on load. A hovered or focused cover grows wide while the others in its row narrow,
 * and shows its name on a pill. Click one to open it.
 */
export const Home = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /Justin Girard, Product Designer/ })).toBeVisible();
    // Every project's pictures wait folded under its cover, hidden from screen readers until it opens.
    const folded = canvas.getAllByLabelText(/picture 1 of/);
    await expect(folded).toHaveLength(7);
    for (const picture of folded) await expect(picture).toHaveAttribute('aria-hidden', 'true');
    // The covers rise in on load, so the first one takes a moment to show.
    await waitFor(() => expect(canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ })).toBeVisible());
  },
});

/** A project already open: its pictures in a mosaic, each with round corners. */
export const Project = meta.story({
  args: { initial: { project: 3 } },
  play: async ({ canvas }) => {
    const picture = canvas.getAllByRole('button', { name: /^TowerIQ, picture/ })[0];
    await expect(parseFloat(getComputedStyle(picture).borderTopLeftRadius)).toBeGreaterThan(0);
    await expect(getComputedStyle(picture).clipPath).toContain('round');
  },
});

/**
 * One large button under the pictures opens the project's details: a dark sheet with the name, the
 * area and dates, the cover and every section. Escape closes it and the button has the keyboard again.
 */
export const ProjectDetails = meta.story({
  args: { initial: { project: 0 } },
  play: async ({ canvas }) => {
    const project = LEGACY_SHOWCASE.projects[0];
    const button = canvas.getByRole('button', { name: 'Scroll for details' });
    await expect(button).toHaveAttribute('aria-haspopup', 'dialog');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.queryByRole('dialog')).toBeNull();

    await userEvent.click(button);
    const sheet = await canvas.findByRole('dialog', { name: `${project.name}: Project details` });
    await waitFor(() => expect(sheet).toBeVisible());
    await expect(sheet).toHaveFocus();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(within(sheet).getByRole('heading', { level: 2, name: project.name })).toBeVisible();
    await expect(within(sheet).getByText('Area:').nextElementSibling).toHaveTextContent(project.category);
    await expect(within(sheet).getByText('When:').nextElementSibling).toHaveTextContent(project.years!);
    await expect(within(sheet).getByRole('img', { name: project.cover.alt })).toBeVisible();
    for (const section of project.sections) {
      await expect(within(sheet).getByRole('heading', { level: 3, name: section.label })).toBeVisible();
      await expect(within(sheet).getByText(section.kind === 'pills' ? section.items.join(' · ') : section.items[0])).toBeVisible();
    }
    // The pictures stay behind the sheet, out of reach.
    await expect(canvas.queryByRole('button', { name: new RegExp(`^${project.name}, picture`) })).toBeNull();

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    await waitFor(() => expect(button).toHaveFocus());
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.getAllByRole('button', { name: new RegExp(`^${project.name}, picture`) })).toHaveLength(project.shots.length);
  },
});

/** A picture opens into a filmstrip, with round corners. Arrow keys glide to the next picture. */
export const Filmstrip = meta.story({
  args: { initial: { project: 0, shot: 4 } },
  play: async ({ canvas }) => {
    const picture = canvas.getByRole('button', { name: /picture 5 of 12/ });
    await expect(picture).toHaveAttribute('aria-current', 'true');
    // Round corners here too, larger than in the mosaic: on screen they are at least 14px.
    const scale = new DOMMatrixReadOnly(getComputedStyle(picture).transform).a;
    await expect(parseFloat(getComputedStyle(picture).borderTopLeftRadius) * scale).toBeGreaterThanOrEqual(13.9);
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(canvas.getByRole('button', { name: /picture 6 of 12/ })).toHaveAttribute('aria-current', 'true'));
  },
});

/** About sits over the blurred covers. */
export const About = meta.story({
  args: { initial: { about: true } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'About' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'About' })).toHaveAttribute('aria-pressed', 'true');
  },
});

/** Resume opens in the same overlay as About, from the left of the top bar. */
export const Resume = meta.story({
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Resume' });
    await userEvent.click(button);
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await waitFor(() => expect(canvas.getByRole('region', { name: 'Resume' })).toBeVisible());
    // The resume is two Letter pages across most of the window, with a link that downloads the file.
    const sheet = within(canvas.getByRole('region', { name: 'Resume' }));
    await waitFor(() => expect(sheet.getAllByRole('region', { name: /Resume page \d of 2/ })).toHaveLength(2), { timeout: 5000 });
    await expect(sheet.getByRole('heading', { name: /Work Experience/ })).toBeVisible();
    await expect(sheet.getByText(/· Senior Product Designer/)).toBeInTheDocument();
    await expect(sheet.getByRole('link', { name: 'Download PDF' })).toHaveAttribute('download');
    await expect(sheet.queryAllByRole('button')).toHaveLength(0);
    // About takes its place; the two never show together.
    await userEvent.click(canvas.getByRole('button', { name: 'About' }));
    await waitFor(() => expect(canvas.getByRole('region', { name: 'About' })).toBeVisible());
    await expect(button).toHaveAttribute('aria-pressed', 'false');
  },
});

/** Without a resume to show, the left of the bar can be a plain link. */
export const ResumeAsLink = meta.story({
  args: { resume: undefined, leftLink: { label: 'Resume', href: '#/resume' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Resume' })).toHaveAttribute('href', '#/resume');
  },
});

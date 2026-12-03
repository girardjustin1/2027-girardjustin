import { expect, userEvent, waitFor } from 'storybook/test';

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
    await expect(canvas.getAllByRole('button', { name: /picture 1 of/, hidden: true })).toHaveLength(7);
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

/** "Outcomes" opens the rest of the panel over the blurred mosaic. */
export const ProjectDetails = meta.story({
  args: { initial: { project: 0 } },
  play: async ({ canvas }) => {
    const toggle = canvas.getByRole('button', { name: 'Outcomes' });
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'Engagement' })).toBeVisible());
    await expect(canvas.getByText('Freelance Product Designer')).toBeVisible();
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
    await expect(canvas.getByRole('heading', { name: 'Experience' })).toBeVisible();
    await expect(canvas.getByText('Sr. Product Designer')).toBeVisible();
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

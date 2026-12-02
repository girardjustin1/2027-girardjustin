import { expect, userEvent, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LEGACY_SHOWCASE } from '@/content/showcase-legacy';

import { Showcase } from './showcase';

const meta = preview.meta({
  title: 'Pages/Showcase (new base)',
  component: Showcase,
  parameters: { layout: 'fullscreen' },
  args: LEGACY_SHOWCASE,
});

/** The whole site on one screen: six covers. Click one. Scroll or use the arrow keys to move between projects. */
export const Home = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /Justin Girard, Product Designer/ })).toBeVisible();
    await expect(canvas.getAllByRole('button', { name: /picture 1 of/, hidden: true })).toHaveLength(6);
    await expect(canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ })).toBeVisible();
  },
});

/** Opening a cover sends its pictures out into the mosaic, with the outcomes underneath. */
export const ProjectOpens = meta.story({
  play: async ({ canvas }) => {
    const cover = canvas.getByRole('img', { name: /Pawlicy Advisor comparison|Printed mailer box/ });
    await userEvent.click(cover);
    await waitFor(() => expect(canvas.getByRole('region', { name: 'Pawlicy Advisor details' })).toBeVisible());
    await expect(canvas.getByText('Raised conversion from 9% to 22% on the pet insurance comparison flow')).toBeVisible();
    await expect(canvas.getAllByRole('button', { name: /^Pawlicy Advisor, picture/ })).toHaveLength(13);
  },
});

/** A project already open (deep link). */
export const Project = meta.story({ args: { initial: { project: 3 } } });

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

/** A picture opens into a filmstrip. Arrow keys or scroll move along it. */
export const Filmstrip = meta.story({
  args: { initial: { project: 0, shot: 4 } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /picture 5 of 12/ })).toHaveAttribute('aria-current', 'true');
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(canvas.getByRole('button', { name: /picture 6 of 12/ })).toHaveAttribute('aria-current', 'true'));
  },
});

/** Escape steps back out one level at a time: filmstrip, project, home. */
export const EscapeStepsBack = meta.story({
  args: { initial: { project: 1, shot: 2 } },
  play: async ({ canvas }) => {
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.queryByRole('button', { name: /picture 3 of 13/ })).not.toHaveAttribute('aria-current'));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.queryByRole('region', { name: 'Pawlicy Advisor details' })).not.toBeInTheDocument());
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

const phone = (Story: () => React.ReactNode) => (
  <div className="relative mx-auto h-[844px] w-[390px] max-w-full overflow-hidden border-x border-border">
    <Story />
  </div>
);

/** Phone width (390px): covers become a two-column grid that scrolls. */
export const HomeOnPhone = meta.story({ args: { fill: 'container' }, decorators: [phone] });

/** On a phone a cover opens straight into the filmstrip; swipe to move, "Close" to leave. */
export const ProjectOnPhone = meta.story({
  args: { fill: 'container', initial: { project: 4, shot: 0 } },
  decorators: [phone],
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Close' })).toBeVisible();
  },
});

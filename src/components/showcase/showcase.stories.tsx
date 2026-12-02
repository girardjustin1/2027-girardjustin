import { useState } from 'react';
import { expect, fireEvent, fn, userEvent, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LEGACY_SHOWCASE } from '@/content/showcase-legacy';

import { Showcase, type ShowcaseProps } from './showcase';
import { SHOWCASE_HOME, showcasePath, type ShowcaseLocation } from './showcase-location';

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
    await expect(canvas.getByText('Raised conversion from 9% to 22%')).toBeVisible();
    await expect(canvas.getAllByRole('button', { name: /^Pawlicy Advisor, picture/ })).toHaveLength(13);
  },
});

/**
 * Closing a project stacks its pictures back under the cover they came from. They stay solid the whole
 * way (no fade), the cover's own picture travels on top, and the cover is back when they have landed.
 */
export const ClosesBackUnderTheCover = meta.story({
  args: { initial: { project: 1 } },
  play: async ({ canvas }) => {
    // Pawlicy Advisor's cover is its eighth picture.
    const coverPicture = canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 8 of 13/ });
    const another = canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 2 of 13/ });
    await userEvent.keyboard('{Escape}');
    await new Promise((resolve) => setTimeout(resolve, 300));
    await expect(getComputedStyle(coverPicture).opacity).toBe('1');
    await expect(getComputedStyle(another).opacity).toBe('1');
    await expect(Number(getComputedStyle(coverPicture).zIndex)).toBeGreaterThan(Number(getComputedStyle(another).zIndex));
    await waitFor(() => expect(canvas.getByRole('img', { name: /Printed mailer box/ })).toBeVisible(), { timeout: 3000 });
    await waitFor(() => expect(getComputedStyle(coverPicture).opacity).toBe('0'), { timeout: 3000 });
  },
});

/**
 * A project's video sits in the exact middle of its mosaic, with the still pictures around it.
 * It keeps its place in the order: in the filmstrip it is still the last picture.
 */
export const VideoInTheMiddle = meta.story({
  args: { initial: { project: 5 } },
  play: async ({ canvas }) => {
    const video = canvas.getByRole('button', { name: /^Tablelist, picture 12 of 12/ });
    const all = canvas.getAllByRole('button', { name: /^Tablelist, picture/ });
    await waitFor(
      () => {
        const boxes = all.map((el) => el.getBoundingClientRect());
        const left = Math.min(...boxes.map((b) => b.left));
        const right = Math.max(...boxes.map((b) => b.right));
        const top = Math.min(...boxes.map((b) => b.top));
        const bottom = Math.max(...boxes.map((b) => b.bottom));
        const box = video.getBoundingClientRect();
        expect(Math.abs((box.left + box.right) / 2 - (left + right) / 2)).toBeLessThan(2);
        expect(Math.abs((box.top + box.bottom) / 2 - (top + bottom) / 2)).toBeLessThan(2);
      },
      { timeout: 3000 },
    );
  },
});

/** A project already open. */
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

/** A picture opens into a filmstrip. Arrow keys glide to the next picture. */
export const Filmstrip = meta.story({
  args: { initial: { project: 0, shot: 4 } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /picture 5 of 12/ })).toHaveAttribute('aria-current', 'true');
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(canvas.getByRole('button', { name: /picture 6 of 12/ })).toHaveAttribute('aria-current', 'true'));
  },
});

/**
 * The filmstrip follows the wheel and comes to rest on a picture. A light touch falls back to the
 * picture it started on; a push carries on to the next one.
 */
export const FilmstripFollowsTheWheel = meta.story({
  args: { initial: { project: 0, shot: 4 } },
  play: async ({ canvas }) => {
    const fifth = canvas.getByRole('button', { name: /picture 5 of 12/ });
    await expect(fifth).toHaveAttribute('aria-current', 'true');
    await fireEvent.wheel(fifth, { deltaY: 20 });
    await new Promise((resolve) => setTimeout(resolve, 500));
    await expect(fifth).toHaveAttribute('aria-current', 'true');
    for (let i = 0; i < 6; i++) await fireEvent.wheel(fifth, { deltaY: 40 });
    await waitFor(() => expect(canvas.getByRole('button', { name: /picture 6 of 12/ })).toHaveAttribute('aria-current', 'true'));
  },
});

/** In the mosaic one scroll gesture moves one project, however long the gesture runs on. */
export const OneProjectPerScroll = meta.story({
  args: { initial: { project: 1 } },
  play: async ({ canvas }) => {
    const panel = canvas.getByRole('region', { name: 'Pawlicy Advisor details' });
    for (let i = 0; i < 12; i++) await fireEvent.wheel(panel, { deltaY: 60 });
    await waitFor(() => expect(canvas.getByRole('region', { name: 'Cheers Cash details' })).toBeVisible());
    await new Promise((resolve) => setTimeout(resolve, 700));
    await expect(canvas.getByRole('region', { name: 'Cheers Cash details' })).toBeVisible();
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

/** Escape closes the Resume overlay, the same step back as About. */
export const ResumeClosesOnEscape = meta.story({
  args: { initial: { resume: true } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Resume' })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Resume' })).toHaveAttribute('aria-pressed', 'false'));
  },
});

/** Without a resume to show, the left of the bar can be a plain link. */
export const ResumeAsLink = meta.story({
  args: { resume: undefined, leftLink: { label: 'Resume', href: '#/resume' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Resume' })).toHaveAttribute('href', '#/resume');
  },
});

/** A link straight to one picture: TowerIQ, picture 4. */
export const DeepLinkToPicture = meta.story({
  args: { location: { project: 'toweriq', shot: 4, overlay: null } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'TowerIQ details' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: /^TowerIQ, picture 4 of 15/ })).toHaveAttribute('aria-current', 'true');
  },
});

/** A link to a project that does not exist lands on the covers. */
export const DeepLinkUnknownProject = meta.story({
  args: { location: { project: 'not-a-project', shot: 2, overlay: null } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button', { name: /picture 2 of/ })).not.toBeInTheDocument();
    await expect(canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ })).toBeVisible();
  },
});

/** Stands in for the browser: keeps the location and shows the address it would have. */
function WithAddressBar(props: ShowcaseProps) {
  const [location, setLocation] = useState<ShowcaseLocation>(props.location ?? SHOWCASE_HOME);
  return (
    <div className="flex h-svh flex-col">
      <p className="flex items-center gap-3 border-b border-border bg-muted px-4 py-2 font-mono text-xs text-muted-foreground">
        <output aria-label="Address">#{showcasePath(location)}</output>
        <button type="button" className="ml-auto underline" onClick={() => setLocation({ project: 'one-bite', shot: 2, overlay: null })}>
          Follow a link to One Bite, picture 2
        </button>
      </p>
      <div className="relative flex-1">
        <Showcase
          {...props}
          fill="container"
          location={location}
          onLocationChange={(next, mode) => {
            props.onLocationChange?.(next, mode);
            setLocation(next);
          }}
        />
      </div>
    </div>
  );
}

/**
 * Every place has its own address. Opening a project or a picture adds a step to the browser's
 * history; moving to the next picture replaces the address, so Back leaves the filmstrip in one step.
 */
export const AddressFollowsYou = meta.story({
  args: { onLocationChange: fn() },
  render: (args) => <WithAddressBar {...args} />,
  play: async ({ canvas, args }) => {
    const address = canvas.getByRole('status', { name: 'Address' });
    await expect(address).toHaveTextContent('#/showcase');

    await userEvent.click(canvas.getByRole('img', { name: /Printed mailer box|Pawlicy Advisor comparison/ }));
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/pawlicy-advisor'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'pawlicy-advisor', shot: null, overlay: null }, 'push');

    await userEvent.click(canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 3 of 13/ }));
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/pawlicy-advisor/3'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'pawlicy-advisor', shot: 3, overlay: null }, 'push');

    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/pawlicy-advisor/4'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'pawlicy-advisor', shot: 4, overlay: null }, 'replace');

    // A link arriving from outside (browser back or forward, a pasted URL) moves the Showcase.
    await userEvent.click(canvas.getByRole('button', { name: 'Follow a link to One Bite, picture 2' }));
    await waitFor(() => expect(canvas.getByRole('button', { name: /^One Bite, picture 2 of 8/ })).toHaveAttribute('aria-current', 'true'));
    await expect(address).toHaveTextContent('#/showcase/one-bite/2');

    await userEvent.click(canvas.getByRole('button', { name: 'Resume' }));
    await waitFor(() => expect(address).toHaveTextContent('#/showcase/resume'));
  },
});

const phone = (Story: () => React.ReactNode) => (
  <div className="relative mx-auto h-[844px] w-[390px] max-w-full overflow-hidden border-x border-border">
    <Story />
  </div>
);

/** Phone width (390px): covers become a two-column grid that scrolls. */
export const HomeOnPhone = meta.story({ args: { fill: 'container' }, decorators: [phone] });

/** A link to a project, opened on a phone, lands on its first picture: there is no mosaic at this width. */
export const DeepLinkOnPhone = meta.story({
  args: { fill: 'container', location: { project: 'tablelist', shot: null, overlay: null }, onLocationChange: fn() },
  decorators: [phone],
  play: async ({ canvas, args }) => {
    await waitFor(() => expect(canvas.getByRole('button', { name: /^Tablelist, picture 1 of 12/ })).toHaveAttribute('aria-current', 'true'));
    await expect(args.onLocationChange).toHaveBeenLastCalledWith({ project: 'tablelist', shot: 1, overlay: null }, 'replace');
  },
});

/** The resume at phone width. */
export const ResumeOnPhone = meta.story({ args: { fill: 'container', initial: { resume: true } }, decorators: [phone] });

/** On a phone a cover opens straight into the filmstrip; swipe to move, "Close" to leave. */
export const ProjectOnPhone = meta.story({
  args: { fill: 'container', initial: { project: 4, shot: 0 } },
  decorators: [phone],
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Close' })).toBeVisible();
  },
});

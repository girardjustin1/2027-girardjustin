import { useState } from 'react';
import { expect, fireEvent, userEvent, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LEGACY_SHOWCASE } from '@/content/showcase-legacy';

import { Showcase } from './showcase';
import { SHOWCASE_HOME, type ShowcaseLocation } from './showcase-location';

/** How the Showcase moves: opening and closing a project, the wheel, the keyboard. Each story plays the interaction and checks it. */
const meta = preview.meta({
  title: 'Showcase (new base)/Motion and Scrolling',
  component: Showcase,
  parameters: { layout: 'fullscreen' },
  args: LEGACY_SHOWCASE,
});

/**
 * A cover's name sits on a pill at the foot of the card. It is hidden until the cover is hovered or
 * reached with the keyboard (checked here with focus); on touch screens and phones it always shows.
 */
export const CoverNameOnHover = meta.story({
  play: async ({ canvas }) => {
    const cover = canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ }).closest('button')!;
    const pill = within(cover).getByText('Fusion Worldwide').parentElement!;
    await waitFor(() => expect(getComputedStyle(cover).opacity).toBe('1'));
    await expect(getComputedStyle(pill).opacity).toBe('0');
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await expect(cover).toHaveFocus();
    await waitFor(() => expect(getComputedStyle(pill).opacity).toBe('1'));
  },
});

/**
 * The cover under the pointer grows wide, showing more of its picture, and the others narrow to make
 * room, so the row keeps its length. The wide cover's pill adds the kind of work. Keyboard focus does
 * the same. Off for touch, phones and reduced motion.
 */
export const CoverGrowsOnHover = meta.story({
  play: async ({ canvas }) => {
    const cover = canvas.getByRole('img', { name: /Printed mailer box/ }).closest('button')!;
    const first = canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ }).closest('button')!;
    await waitFor(() => expect(getComputedStyle(cover).opacity).toBe('1'));
    const before = cover.getBoundingClientRect().width;
    const firstBefore = first.getBoundingClientRect().width;
    await userEvent.hover(cover);
    await waitFor(() => expect(cover.getBoundingClientRect().width).toBeGreaterThan(before * 2), { timeout: 3000 });
    await expect(first.getBoundingClientRect().width).toBeLessThan(firstBefore * 0.85);
    await expect(within(cover).getByText('Pet Insurance')).toBeInTheDocument();
    await userEvent.unhover(cover);
    await waitFor(() => expect(Math.abs(cover.getBoundingClientRect().width - before)).toBeLessThan(1), { timeout: 3000 });
    await expect(within(cover).queryByText('Pet Insurance')).toBeNull();
  },
});

/**
 * A pointer that only passes over the covers moves nothing: a cover grows once the pointer has
 * stayed on it for a moment, and the row waits a moment before it relaxes.
 */
export const PointerPassingThrough = meta.story({
  play: async ({ canvas }) => {
    const covers = [/Angled collage of Fusion Worldwide/, /Printed mailer box/].map(
      (name) => canvas.getByRole('img', { name }).closest('button')!,
    );
    await waitFor(() => expect(getComputedStyle(covers[0]).opacity).toBe('1'));
    const before = covers.map((el) => el.getBoundingClientRect().width);
    // Across two covers and off again, well inside the wait.
    await userEvent.hover(covers[0]);
    await userEvent.hover(covers[1]);
    await userEvent.unhover(covers[1]);
    await new Promise((resolve) => setTimeout(resolve, 500));
    covers.forEach((el, i) => expect(Math.abs(el.getBoundingClientRect().width - before[i])).toBeLessThan(1));
  },
});

/**
 * Seven covers sit as four and three. The second row shows below the first and the covers scroll
 * down to it; the pictures folded under each cover ride along, so a project in the second row still
 * opens from under its own cover.
 */
export const SecondRowScrollsDown = meta.story({
  play: async ({ canvas }) => {
    const first = canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ }).closest('button')!;
    const covers = [...first.closest('ul')!.querySelectorAll('button')];
    await expect(covers).toHaveLength(7);
    const box = (i: number) => covers[i].getBoundingClientRect();
    await expect(box(3).top).toBe(box(0).top);
    await expect(box(4).top).toBeGreaterThan(box(0).bottom);
    // The short row is centred under the full one.
    await expect(Math.abs((box(4).left + box(6).right) / 2 - (box(0).left + box(3).right) / 2)).toBeLessThan(1);
    await expect(box(4).left).toBeGreaterThan(box(0).left + 20);
    const scroller = first.closest('ul')!.parentElement!;
    await expect(scroller.scrollHeight).toBeGreaterThan(scroller.clientHeight);
    const before = box(4).top;
    scroller.scrollTop = 200;
    await waitFor(() => expect(box(4).top).toBeLessThan(before - 100));
    const picture = canvas.getAllByRole('button', { name: /^Placeholder, picture/, hidden: true })[0];
    await waitFor(() => expect(new DOMMatrixReadOnly(getComputedStyle(picture.parentElement!).transform).m42).toBeLessThan(-100));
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

/** Escape closes the Resume overlay, the same step back as About. */
export const ResumeClosesOnEscape = meta.story({
  args: { initial: { resume: true } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Resume' })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Resume' })).toHaveAttribute('aria-pressed', 'false'));
  },
});

/** A stand-in for the landing page: one project card on a page, with the Showcase laid over it when the card is clicked. */
function PageWithACard() {
  const project = LEGACY_SHOWCASE.projects[1];
  const [location, setLocation] = useState<ShowcaseLocation>(SHOWCASE_HOME);
  const [up, setUp] = useState(false);
  return (
    <div className="min-h-svh bg-background p-16 font-sans text-foreground">
      <p className="m-0 text-sm text-muted-foreground">A page with one project card. Click it; Escape closes the project.</p>
      <button
        type="button"
        data-cover-id={project.id}
        aria-label={`Open ${project.name}`}
        onClick={() => {
          setLocation({ project: project.id, shot: null, overlay: null });
          setUp(true);
        }}
        className="mt-8 block h-[420px] w-[300px] cursor-zoom-in overflow-hidden rounded-[48px] bg-muted"
        style={{ visibility: up ? 'hidden' : undefined }}
      >
        <img src={project.cover.src} alt="" className="size-full object-cover" style={{ objectPosition: project.cover.position }} />
      </button>
      {up ? (
        <Showcase
          {...LEGACY_SHOWCASE}
          fill="fixed"
          location={location}
          onLocationChange={setLocation}
          outside={{
            animateIn: true,
            onClosed: () => setUp(false),
            coverRect: (id) => {
              const card = document.querySelector<HTMLElement>(`[data-cover-id="${id}"]`);
              if (!card) return null;
              const box = card.getBoundingClientRect();
              return { x: box.left, y: box.top, w: box.width, h: box.height, radius: 48 };
            },
          }}
        />
      ) : null}
    </div>
  );
}

/**
 * Over a page (how the landing page uses it): the Showcase has no covers of its own. A project's
 * pictures fly out of the card on the page underneath and fold back onto it, and the page shows
 * through while they do. When they have landed, the Showcase is taken away and the card is back.
 * A project here has no top bar: a small button in the corner (or Escape) closes it.
 */
export const OpensOverAPage = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <PageWithACard />,
  play: async ({ canvas }) => {
    const card = canvas.getByRole('button', { name: 'Open Pawlicy Advisor' });
    await userEvent.click(card);
    await waitFor(() => expect(canvas.getByRole('region', { name: 'Pawlicy Advisor details' })).toBeVisible(), { timeout: 4000 });
    await expect(getComputedStyle(card).visibility).toBe('hidden');
    // Over a page a project has no top bar, only a close button.
    await expect(canvas.queryByRole('navigation', { name: 'Primary' })).toBeNull();
    const close = canvas.getByRole('button', { name: 'Close Pawlicy Advisor' });
    await expect(close).toBeVisible();
    await userEvent.click(close);
    // The pictures fold back, then the Showcase goes and the card returns.
    await waitFor(() => expect(canvas.queryByRole('region', { name: 'Pawlicy Advisor details' })).toBeNull(), { timeout: 5000 });
    await expect(getComputedStyle(card).visibility).toBe('visible');
  },
});

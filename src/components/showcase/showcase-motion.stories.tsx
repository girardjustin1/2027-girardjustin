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

/** True once a cover has risen in: the entrance animation eases out, so its last frames sit a hair under 1. */
const risen = (cover: Element) => parseFloat(getComputedStyle(cover).opacity) > 0.99;

/**
 * A cover's name sits on a pill at the foot of the card. It is hidden until the cover is hovered or
 * reached with the keyboard (checked here with focus); on touch screens and phones it always shows.
 */
export const CoverNameOnHover = meta.story({
  play: async ({ canvas }) => {
    const cover = canvas.getByRole('img', { name: /Angled collage of Fusion Worldwide/ }).closest('button')!;
    const pill = within(cover).getByText('Fusion Worldwide').parentElement!;
    await waitFor(() => expect(risen(cover)).toBe(true), { timeout: 3000 });
    await expect(getComputedStyle(pill).opacity).toBe('0');
    const before = cover.getBoundingClientRect().width;
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await userEvent.tab();
    await expect(cover).toHaveFocus();
    await waitFor(() => expect(parseFloat(getComputedStyle(pill).opacity)).toBeGreaterThan(0.99));
    // The focused cover grows wide, the same as under the pointer.
    await waitFor(() => expect(cover.getBoundingClientRect().width).toBeGreaterThan(before * 2), { timeout: 3000 });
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
    await waitFor(() => expect(risen(cover)).toBe(true), { timeout: 3000 });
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
    await waitFor(() => expect(covers.every(risen)).toBe(true), { timeout: 3000 });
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
    // Folded pictures are hidden from screen readers, so they are found by their label, not by role.
    const picture = canvas.getAllByLabelText(/^Placeholder, picture/)[0];
    await waitFor(() => expect(new DOMMatrixReadOnly(getComputedStyle(picture.parentElement!).transform).m42).toBeLessThan(-100));
  },
});

/** Opening a cover sends its pictures out into the mosaic, with the "Scroll for details" button underneath. */
export const ProjectOpens = meta.story({
  play: async ({ canvas }) => {
    const cover = canvas.getByRole('img', { name: /Pawlicy Advisor comparison|Printed mailer box/ });
    await userEvent.click(cover);
    const panel = await canvas.findByRole('region', { name: 'Pawlicy Advisor details' });
    await waitFor(() => expect(panel).toBeVisible());
    const button = within(panel).getByRole('button', { name: 'Scroll for details' });
    await waitFor(() => expect(button).toBeVisible());
    // Keyboard users land on the button; the details sheet stays shut until it is pressed.
    await expect(button).toHaveFocus();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.queryByRole('dialog')).toBeNull();
    const pictures = canvas.getAllByRole('button', { name: /^Pawlicy Advisor, picture/ });
    await expect(pictures).toHaveLength(13);
    for (const picture of pictures) await expect(picture).toBeVisible();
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
    // The Showcase starts in place without motion and moves from its second frame on: closing before
    // that would be instant, so let it settle first.
    await waitFor(() => expect(coverPicture.getBoundingClientRect().width).toBeGreaterThan(0));
    await new Promise((resolve) => setTimeout(resolve, 150));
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

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * With all of a project's pictures in view, scrolling leads to the next project, and back up to the
 * one before: one project for each gesture, stopping at the first and the last. The down and up
 * arrows do the same. A click on a picture is the way in among the pictures. The words under the
 * pictures are a button that opens the details. There is no row of dots to jump between projects.
 */
export const ScrollLeadsToTheNextProject = meta.story({
  args: { initial: { project: 1 } },
  play: async ({ canvas }) => {
    const panel = canvas.getByRole('region', { name: 'Pawlicy Advisor details' });
    // The words under the pictures, with an arrow that hops.
    const hint = canvas.getByRole('button', { name: 'Scroll for details' });
    await expect(hint).toBeVisible();
    await expect(hint.querySelector('svg')).toHaveClass('animate-bounce');
    // A small nudge changes nothing.
    await fireEvent.wheel(panel, { deltaY: 20 });
    await expect(canvas.getByRole('region', { name: 'Pawlicy Advisor details' })).toBeInTheDocument();
    // A scroll down goes to the next project, and the rest of that push does not run on to the one after.
    await pause(400);
    for (let i = 0; i < 6; i++) await fireEvent.wheel(panel, { deltaY: 60 });
    await canvas.findByRole('region', { name: 'Cheers Cash details' });
    await pause(300);
    await expect(canvas.getByRole('region', { name: 'Cheers Cash details' })).toBeInTheDocument();
    // No picture is singled out, and nothing has opened.
    await expect(canvas.getByRole('button', { name: /^Cheers Cash, picture 1 of 9/ })).not.toHaveAttribute('aria-current');
    await expect(canvas.queryByRole('dialog')).toBeNull();
    await expect(canvas.queryAllByLabelText(/^Go to /)).toHaveLength(0);
    // Scrolling up, in new gestures, goes back to the one before, and stops at the first project.
    for (const name of ['Pawlicy Advisor details', 'Fusion Worldwide details', 'Fusion Worldwide details']) {
      await pause(800);
      for (let i = 0; i < 3; i++) await fireEvent.wheel(canvas.getByRole('region', { name: /details$/ }), { deltaY: -60 });
      await canvas.findByRole('region', { name });
    }
    // The arrows: down to the next project, up to the one before.
    await pause(800);
    await userEvent.keyboard('{ArrowDown}');
    await canvas.findByRole('region', { name: 'Pawlicy Advisor details' });
    // A click on a picture leads in among the pictures.
    await userEvent.click(canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 1 of 13/ }));
    await waitFor(() => expect(canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 1 of 13/ })).toHaveAttribute('aria-current', 'true'));
  },
});

/**
 * `showDetails={false}` (the landing page's setting for now): there is no "Scroll for details", and
 * from the last picture a further scroll, or a click on the right half of the row, goes back to all
 * the project's pictures.
 */
export const WithoutTheDetailsSheet = meta.story({
  args: { showDetails: false, initial: { project: 1, shot: 12 } },
  play: async ({ canvas }) => {
    const last = canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 13 of 13/ });
    await expect(last).toHaveAttribute('aria-current', 'true');
    await expect(canvas.queryByRole('button', { name: 'Scroll for details' })).toBeNull();
    // A real push past the end goes back to all the pictures; nothing opens.
    await pause(400);
    for (let i = 0; i < 3; i++) await fireEvent.wheel(last, { deltaY: 60 });
    await waitFor(() => expect(last).not.toHaveAttribute('aria-current'));
    await expect(canvas.queryByRole('dialog')).toBeNull();
    await expect(canvas.getByRole('region', { name: 'Pawlicy Advisor' })).toBeInTheDocument();
    // In among the pictures again, at the last one: the right half of the row leads back out.
    await pause(900);
    await userEvent.click(last);
    await waitFor(() => expect(last).toHaveAttribute('aria-current', 'true'));
    await pause(700);
    await userEvent.click(canvas.getByRole('button', { name: 'Back to all pictures' }));
    await waitFor(() => expect(last).not.toHaveAttribute('aria-current'));
  },
});

/**
 * Past the last picture, a further scroll down opens the project's details; scrolling up from the
 * top of the details comes back to that picture.
 */
export const ScrollPastTheLastPictureOpensTheDetails = meta.story({
  args: { initial: { project: 1, shot: 12 } },
  play: async ({ canvas }) => {
    const last = canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 13 of 13/ });
    await expect(last).toHaveAttribute('aria-current', 'true');
    // A small nudge is not enough.
    await pause(400);
    await fireEvent.wheel(last, { deltaY: 30 });
    await expect(canvas.queryByRole('dialog')).toBeNull();
    // A real push past the end opens the details.
    await pause(400);
    for (let i = 0; i < 3; i++) await fireEvent.wheel(last, { deltaY: 60 });
    const sheet = await canvas.findByRole('dialog', { name: 'Pawlicy Advisor: Project details' });
    await waitFor(() => expect(sheet).toBeVisible());
    // What is left of that same gesture does not close it again.
    await fireEvent.wheel(sheet, { deltaY: -200 });
    await expect(canvas.getByRole('dialog', { name: 'Pawlicy Advisor: Project details' })).toBeVisible();
    // A new gesture, scrolling up from the very top of the sheet, comes back to the last picture.
    await pause(800);
    for (let i = 0; i < 3; i++) await fireEvent.wheel(sheet, { deltaY: -60 });
    await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    await expect(canvas.getByRole('button', { name: /^Pawlicy Advisor, picture 13 of 13/ })).toHaveAttribute('aria-current', 'true');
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
 * A project here has no top bar. A click on the empty ground (or Escape) closes it; the small close
 * button in the corner is for touch and the keyboard, so with a mouse it stays out of sight.
 */
export const OpensOverAPage = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <PageWithACard />,
  play: async ({ canvas }) => {
    const card = canvas.getByRole('button', { name: 'Open Pawlicy Advisor' });
    await userEvent.click(card);
    await waitFor(() => expect(canvas.getByRole('region', { name: 'Pawlicy Advisor details' })).toBeVisible(), { timeout: 4000 });
    await expect(getComputedStyle(card).visibility).toBe('hidden');
    await expect(canvas.getByRole('button', { name: 'Scroll for details' })).toBeVisible();
    await expect(canvas.getAllByRole('button', { name: /^Pawlicy Advisor, picture/ })).toHaveLength(13);
    await expect(canvas.queryByRole('dialog')).toBeNull();
    // Over a page a project has no top bar.
    await expect(canvas.queryByRole('navigation', { name: 'Primary' })).toBeNull();
    // The close button is there for touch and the keyboard; with a mouse it is not shown.
    const close = canvas.getByRole('button', { name: 'Close Pawlicy Advisor' });
    if (window.matchMedia('(hover: none)').matches) await expect(close).toBeVisible();
    else await expect(close).not.toBeVisible();
    // A click on the empty ground steps back out.
    const ground = canvas.getByRole('button', { name: 'Back' });
    await expect(ground).toHaveAttribute('data-cursor', 'close');
    await userEvent.click(ground);
    // The pictures fold back, then the Showcase goes and the card returns.
    await waitFor(() => expect(canvas.queryByRole('region', { name: 'Pawlicy Advisor details' })).toBeNull());
    await waitFor(() => expect(getComputedStyle(card).visibility).toBe('visible'), { timeout: 5000 });
    await expect(canvas.queryByRole('button', { name: 'Back' })).toBeNull();
    await expect(canvas.queryByLabelText(/^Pawlicy Advisor, picture/)).toBeNull();
  },
});

/** A page whose card for one project lies below the bottom edge of the window, with that project open over it. */
function PageWithACardBelowTheWindow() {
  const [location, setLocation] = useState<ShowcaseLocation>({ project: 'tablelist', shot: null, overlay: null });
  const [up, setUp] = useState(true);
  return (
    <div className="relative min-h-[200svh] bg-background">
      <div data-cover-id="tablelist" data-testid="card" className="absolute top-[105svh] left-[60%] h-[420px] w-[300px] rounded-[48px] bg-muted" style={{ visibility: up ? 'hidden' : 'visible' }} />
      {up ? (
        <Showcase
          {...LEGACY_SHOWCASE}
          fill="fixed"
          location={location}
          onLocationChange={setLocation}
          outside={{
            animateIn: false,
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
 * Over a page, a project folds back onto its card where the card is, even when that is below the
 * bottom edge of the window. (The Showcase's own row of covers, unseen here, has this project on
 * its second row; it once scrolled itself to bring that cover into view, which carried the folding
 * pictures well above the card. Found with Tablelist and One Bite, Dec 3 2026.)
 */
export const FoldsBackOntoACardBelowTheWindow = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <PageWithACardBelowTheWindow />,
  play: async ({ canvas, canvasElement }) => {
    const card = canvas.getByTestId('card');
    const first = await canvas.findByRole('button', { name: /^Tablelist, picture 1 of 12/ }, { timeout: 4000 });
    await waitFor(() => expect(canvas.getByRole('region', { name: 'Tablelist details' })).toBeVisible(), { timeout: 4000 });
    const target = card.getBoundingClientRect();
    await expect(target.top).toBeGreaterThan(window.innerHeight);
    await pause(600);
    await userEvent.keyboard('{Escape}');
    // Folded: the cover's picture stands on the card, and nothing inside the Showcase has scrolled.
    await waitFor(() => expect(Math.abs(first.getBoundingClientRect().top - target.top)).toBeLessThan(3), { timeout: 4000 });
    const showcase = canvasElement.querySelector('.fixed.inset-0')!;
    await expect([showcase, ...showcase.querySelectorAll('*')].every((el) => el.scrollTop === 0)).toBe(true);
    await waitFor(() => expect(getComputedStyle(card).visibility).toBe('visible'), { timeout: 5000 });
  },
});

/** A page with a project's card in view, and the Resume overlay open over it (no project opened). */
function PageWithTheResumeOverIt() {
  const [location, setLocation] = useState<ShowcaseLocation>({ project: null, shot: null, overlay: 'resume' });
  return (
    <div className="relative min-h-svh bg-background">
      {LEGACY_SHOWCASE.projects.slice(0, 3).map((project, i) => (
        <div key={project.id} data-cover-id={project.id} className="absolute top-[30svh] h-[420px] w-[300px] rounded-[48px] bg-muted" style={{ left: `${4 + i * 32}%` }} />
      ))}
      <Showcase
        {...LEGACY_SHOWCASE}
        fill="fixed"
        location={location}
        onLocationChange={setLocation}
        outside={{
          animateIn: false,
          onClosed: () => {},
          coverRect: (id) => {
            const card = document.querySelector<HTMLElement>(`[data-cover-id="${id}"]`);
            if (!card) return null;
            const box = card.getBoundingClientRect();
            return { x: box.left, y: box.top, w: box.width, h: box.height, radius: 48 };
          },
        }}
      />
    </div>
  );
}

/**
 * Over a page, with About or Resume open and no project opened, none of a project's pictures show.
 * (A project's stack stands on its card on the page while that project folds back; the first
 * project's stack once showed beside the Resume overlay too, wherever its card happened to be.
 * Found by Justin on the resume, Dec 3 2026.)
 */
export const NoPicturesUnderTheResume = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <PageWithTheResumeOverIt />,
  play: async ({ canvas, canvasElement }) => {
    await waitFor(() => expect(canvas.getByRole('region', { name: 'Resume' })).toBeVisible(), { timeout: 4000 });
    await pause(600);
    const pictures = [...canvasElement.querySelectorAll<HTMLElement>('button[aria-label*=", picture "]')];
    await expect(pictures.length).toBeGreaterThan(10);
    await expect(pictures.every((picture) => getComputedStyle(picture).opacity === '0')).toBe(true);
  },
});

/**
 * In a project's mosaic the empty ground is one large "Back" button. The cursor follower reads its
 * hint and shows a cross there: a click closes the project.
 */
export const MosaicCursorHint = meta.story({
  args: { initial: { project: 3 } },
  play: async ({ canvas }) => {
    const ground = canvas.getByRole('button', { name: 'Back' });
    await expect(ground).toHaveAttribute('data-cursor', 'close');
    // No picture is in view, so there is nothing to step through.
    await expect(canvas.queryByRole('button', { name: 'Previous picture' })).toBeNull();
    await expect(canvas.queryByRole('button', { name: 'Next picture' })).toBeNull();
    await userEvent.click(ground);
    await waitFor(() => expect(canvas.queryByRole('region', { name: 'TowerIQ details' })).toBeNull());
  },
});

/**
 * With one picture in view the hints change. The band the row of pictures takes is two halves, lying
 * over the pictures: the left half steps to the picture before (an arrow left), the right half to the
 * one after (an arrow right). Above and below the band the ground steps back to the mosaic (a
 * returning arrow). At the first picture the left half does nothing, so quick clicks never fall out
 * of the row.
 */
export const FilmstripCursorHints = meta.story({
  args: { initial: { project: 0, shot: 4 } },
  play: async ({ canvas }) => {
    const picture = (n: number) => canvas.getByRole('button', { name: new RegExp(`picture ${n} of 12`) });
    const ground = canvas.getByRole('button', { name: 'Back' });
    const previous = () => canvas.getByRole('button', { name: 'Previous picture' });
    const next = () => canvas.getByRole('button', { name: 'Next picture' });
    await expect(picture(5)).toHaveAttribute('aria-current', 'true');
    await expect(ground).toHaveAttribute('data-cursor', 'back');
    await expect(previous()).toHaveAttribute('data-cursor', 'left');
    await expect(previous()).toHaveAttribute('aria-disabled', 'false');
    await expect(next()).toHaveAttribute('data-cursor', 'right');
    await expect(next()).toHaveAttribute('aria-disabled', 'false');
    // Over a picture the sign is drawn solid.
    await expect(previous()).toHaveAttribute('data-cursor-solid');
    await expect(next()).toHaveAttribute('data-cursor-solid');

    // Each half is half the screen wide and as tall as the row, and lies over the pictures.
    const whole = ground.getBoundingClientRect();
    const left = previous().getBoundingClientRect();
    const right = next().getBoundingClientRect();
    const inView = picture(5).getBoundingClientRect();
    await expect(Math.abs(left.width - whole.width / 2)).toBeLessThan(1);
    await expect(Math.abs(right.width - whole.width / 2)).toBeLessThan(1);
    await expect(Math.abs(left.left - whole.left)).toBeLessThan(1);
    await expect(Math.abs(right.left - (whole.left + whole.width / 2))).toBeLessThan(1);
    await expect(right.top).toBe(left.top);
    await expect(right.height).toBe(left.height);
    await expect(left.top).toBeLessThanOrEqual(inView.top + 1);
    await expect(left.bottom).toBeGreaterThanOrEqual(inView.bottom - 1);
    // A click on the picture in view lands on a half, not on the picture.
    const middle = { x: whole.left + whole.width / 2, y: inView.top + inView.height / 2 };
    await expect(document.elementFromPoint(middle.x - 10, middle.y)).toBe(previous());
    await expect(document.elementFromPoint(middle.x + 10, middle.y)).toBe(next());
    // The pictures themselves give no hint of their own.
    for (const n of [4, 5, 6]) await expect(picture(n)).toHaveAttribute('data-cursor', 'dot');

    // The right half steps one picture on.
    await userEvent.click(next());
    await waitFor(() => expect(picture(6)).toHaveAttribute('aria-current', 'true'));
    await expect(picture(5)).not.toHaveAttribute('aria-current');

    // Back to the first picture, one step per click.
    for (let n = 5; n >= 1; n--) {
      await userEvent.click(previous());
      await waitFor(() => expect(picture(n)).toHaveAttribute('aria-current', 'true'));
    }
    await expect(previous()).toHaveAttribute('aria-disabled', 'true');
    await expect(previous()).toHaveAttribute('data-cursor', 'dot');
    await expect(next()).toHaveAttribute('data-cursor', 'right');

    // At the end of the row that half does nothing: same picture, and the row stays open.
    await userEvent.click(previous());
    await new Promise((resolve) => setTimeout(resolve, 300));
    await expect(picture(1)).toHaveAttribute('aria-current', 'true');
    await expect(ground).toHaveAttribute('data-cursor', 'back');
    await expect(next()).toBeInTheDocument();
  },
});

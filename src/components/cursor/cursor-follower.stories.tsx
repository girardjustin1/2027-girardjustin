import { expect, fireEvent, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { BotAvatar } from 'bot-avatars';

import { CursorFollower } from './cursor-follower';

const follower = (root: HTMLElement) => root.ownerDocument.querySelector<HTMLElement>('[data-cursor-follower]')!;
const centre = (el: Element) => {
  const box = el.getBoundingClientRect();
  return { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 };
};
const moveOver = (el: Element) => fireEvent.pointerMove(el, { ...centre(el), pointerType: 'mouse' });
const at = (dot: HTMLElement) => {
  const m = new DOMMatrixReadOnly(getComputedStyle(dot).transform);
  return { x: m.m41, y: m.m42 };
};

const AVATAR = (
  <BotAvatar type="circle" state="working" size="100%" color="#000000" brightness={0.5} saturation={0.5} shading="crisp" shadow={0} highlight={0} light={0} rim={0} depth={0.2} jumpEvery={0} />
);

const page = (home: false | 'dot' | 'keep' | 'avatar') => (Story: () => React.ReactNode) => (
  <div className="min-h-[220svh] bg-background p-16 font-sans text-foreground">
    {home ? (
      <p className="m-0 font-display text-[160px] leading-none uppercase">
        Home
        <span
          data-cursor-home={home === 'dot' ? '' : home}
          data-testid="home"
          className={
            home === 'keep'
              ? 'ml-[0.03em] inline-block size-[0.3em] rounded-[30%] bg-[var(--color-brand)]'
              : home === 'avatar'
                ? 'ml-[0.03em] inline-flex size-[0.6em] items-center justify-center data-[cursor-taken]:invisible'
                : 'ml-[0.03em] inline-block size-[0.19em] rounded-full bg-foreground data-[cursor-taken]:invisible'
          }
        >
          {home === 'avatar' ? AVATAR : null}
        </span>
      </p>
    ) : null}
    <p className="mt-10 max-w-[40ch] text-lg text-muted-foreground">Plain page: the small dot. Move fast and it stretches along its path.</p>
    <p className="mt-10 text-[40px] leading-none font-medium">
      <a href="#link">A text link</a>
    </p>
    <button type="button" className="mt-8 rounded-full border border-foreground/25 px-6 py-3">
      A button
    </button>
    <a href="#card" data-testid="card" className="mt-10 block h-64 w-80 rounded-[48px] bg-[color-mix(in_oklab,var(--color-brand)_30%,var(--background))] p-8">
      A project card
    </a>
    <div data-cursor="none" data-testid="quiet" className="mt-10 h-32 w-80 rounded-3xl bg-muted p-8">
      Hidden here
    </div>
    <div className="dark mt-10 h-48 w-80 rounded-3xl bg-background p-8 text-foreground">On a dark ground the dot turns white.</div>
    <Story />
  </div>
);

/**
 * A dot that follows the pointer (interaction reference: cuberto.com). It trails and stretches with
 * speed, and over a link it becomes a circle with an arrow pointing up and to the right: large and
 * solid over a card or picture, smaller over a text link. Buttons leave it a dot. Mouse and trackpad
 * only; off with reduced motion. In the prototype it is mounted once, over every page.
 */
const meta = preview.meta({
  title: 'Shared Parts/Cursor Follower',
  component: CursorFollower,
  parameters: { layout: 'fullscreen' },
  decorators: [page(false)],
});

/** Each kind of element sets the follower's state as the pointer crosses it. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    await moveOver(canvas.getByText(/Plain page/));
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'dot'));
    await expect(dot).toHaveAttribute('data-on');
    await moveOver(canvas.getByRole('button', { name: 'A button' }));
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'dot'));
    // A link takes you somewhere: the arrow. Small and inverting over text, large and solid over a card.
    await moveOver(canvas.getByRole('link', { name: 'A text link' }));
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'arrow'));
    await expect(dot).not.toHaveAttribute('data-solid');
    await moveOver(canvas.getByTestId('card'));
    await waitFor(() => expect(dot).toHaveAttribute('data-solid'));
    await expect(dot.firstElementChild).toHaveStyle({ width: '112px' });
    await moveOver(canvas.getByTestId('quiet'));
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'none'));
  },
});

/** It follows the pointer, arriving a moment after it. */
export const FollowsThePointer = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const card = canvas.getByTestId('card');
    await moveOver(canvas.getByText(/Plain page/));
    await moveOver(card);
    const want = centre(card);
    await waitFor(() => {
      expect(Math.abs(at(dot).x - want.clientX)).toBeLessThan(2);
      expect(Math.abs(at(dot).y - want.clientY)).toBeLessThan(2);
    });
  },
});

/** A touch does not bring it out: there is no hover on a touch screen. */
export const IgnoresTouch = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const text = canvas.getByText(/Plain page/);
    await fireEvent.pointerMove(text, { clientX: 100, clientY: 100, pointerType: 'touch' });
    await new Promise((resolve) => setTimeout(resolve, 200));
    await expect(dot).not.toHaveAttribute('data-on');
  },
});

/**
 * With a home (here the full stop of a headline, as on the landing page) the dot starts as part of
 * the page: it sits on its home at the home's size, and the home's own dot steps aside. When the
 * page scrolls past, it flies to the pointer and follows it; scrolled back, it returns.
 */
export const HomeAndAway = meta.story({
  decorators: [page('dot')],
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const home = canvas.getByTestId('home');
    // At home: on the full stop, at its size, and the page's own dot hidden.
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'home'));
    await waitFor(() => expect(Math.abs(at(dot).x - centre(home).clientX)).toBeLessThan(2));
    await expect(home).toHaveAttribute('data-cursor-taken');
    await expect(getComputedStyle(home).visibility).toBe('hidden');
    await expect(Math.abs(parseFloat((dot.firstElementChild as HTMLElement).style.width) - home.getBoundingClientRect().width)).toBeLessThan(1);
    // A pointer elsewhere does not pull it off while its home is on screen.
    await moveOver(canvas.getByText(/Plain page/));
    await new Promise((resolve) => setTimeout(resolve, 300));
    await expect(dot).toHaveAttribute('data-mode', 'home');
    // Scrolled past: it leaves for the pointer and becomes the small dot.
    window.scrollTo({ top: window.innerHeight * 1.1 });
    await fireEvent.pointerMove(document.body, { clientX: 300, clientY: 240, pointerType: 'mouse' });
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'dot'));
    await waitFor(() => expect(Math.abs(at(dot).x - 300) + Math.abs(at(dot).y - 240)).toBeLessThan(3), { timeout: 3000 });
    // Back at the top: it returns to its home.
    window.scrollTo({ top: 0 });
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'home'));
    await waitFor(() => expect(Math.abs(at(dot).x - centre(home).clientX) + Math.abs(at(dot).y - centre(home).clientY)).toBeLessThan(3), { timeout: 3000 });
  },
});

/**
 * A home that draws itself (marked `data-cursor-home="keep"`, as the avatar on the landing page is):
 * it stays as it is, and the dot is unseen while on it. Scrolled past, the dot comes out of it for
 * the pointer.
 */
export const HomeThatDrawsItself = meta.story({
  decorators: [page('keep')],
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const home = canvas.getByTestId('home');
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'home'));
    await expect(dot).not.toHaveAttribute('data-on');
    await expect(home).not.toHaveAttribute('data-cursor-taken');
    await expect(getComputedStyle(home).visibility).toBe('visible');
    window.scrollTo({ top: window.innerHeight * 1.1 });
    await fireEvent.pointerMove(document.body, { clientX: 300, clientY: 240, pointerType: 'mouse' });
    await waitFor(() => expect(dot).toHaveAttribute('data-on'));
    await expect(dot).toHaveAttribute('data-mode', 'dot');
  },
});

/**
 * With an avatar (as on the landing page): the follower plays the avatar. At home it is the avatar
 * and the page's own copy steps aside; scrolled past, the avatar shrinks into the dot and flies to
 * the pointer; scrolled back, the dot grows into the avatar again.
 */
export const AvatarBecomesTheDot = meta.story({
  args: { avatar: AVATAR },
  argTypes: { avatar: { control: false } },
  decorators: [page('avatar')],
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const face = canvasElement.ownerDocument.querySelector<HTMLElement>('[data-cursor-avatar]')!;
    const home = canvas.getByTestId('home');
    // At home: the follower's avatar is shown at full size where the page's own (now hidden) one is.
    await waitFor(() => expect(face).toHaveAttribute('data-home'));
    await expect(face).toHaveAttribute('data-on');
    await expect(getComputedStyle(home).visibility).toBe('hidden');
    await expect((face.firstElementChild as HTMLElement).style.scale).toBe('1');
    await waitFor(() => expect(dot.firstElementChild).toHaveAttribute('data-away'));
    // Away: the avatar is gone, shrunk to the dot's size, and the dot is at the pointer.
    window.scrollTo({ top: window.innerHeight * 1.1 });
    await fireEvent.pointerMove(document.body, { clientX: 300, clientY: 240, pointerType: 'mouse' });
    await waitFor(() => expect(face).not.toHaveAttribute('data-on'));
    await expect(Number((face.firstElementChild as HTMLElement).style.scale)).toBeLessThan(0.3);
    await expect(dot.firstElementChild).not.toHaveAttribute('data-away');
    await waitFor(() => expect(Math.abs(at(dot).x - 300) + Math.abs(at(dot).y - 240)).toBeLessThan(3), { timeout: 3000 });
    // Back: the avatar again.
    window.scrollTo({ top: 0 });
    await waitFor(() => expect(face).toHaveAttribute('data-home'), { timeout: 3000 });
  },
});

/** Tighter and with no stretch, for comparison. */
export const TightNoStretch = meta.story({ args: { speed: 28, stretch: 0 } });

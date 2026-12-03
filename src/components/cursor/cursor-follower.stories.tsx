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

type Home = false | 'dot' | 'keep' | 'avatar';

/** The four signs, each with a zone to show over. */
const ZONES = [
  { sign: 'close', label: 'Close', icon: 'x' },
  { sign: 'left', label: 'Previous', icon: 'arrow-left' },
  { sign: 'right', label: 'Next', icon: 'arrow-right' },
  { sign: 'back', label: 'Back', icon: 'undo-2' },
] as const;
/** A flat grey picture, for a zone that lies over one. */
const PICTURE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='%238d9a92'/%3E%3C/svg%3E";

/**
 * The page the follower is shown on. A story picks its parts with parameters: `home` puts a headline
 * with a home for the dot at the top, `signs` a row of zones that each ask for a sign.
 */
function Page({ home = false, signs = false, children }: { home?: Home; signs?: boolean; children: React.ReactNode }) {
  return (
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
      {signs ? (
        <div className="mb-10 flex flex-wrap gap-4">
          {ZONES.map((zone) => (
            <div key={zone.sign} data-cursor={zone.sign} data-testid={`sign-${zone.sign}`} className="flex h-40 w-56 items-end rounded-3xl bg-muted p-6">
              {zone.label}
            </div>
          ))}
          <div data-cursor="right" data-testid="sign-over-picture" className="relative h-40 w-56 overflow-hidden rounded-3xl">
            <img src={PICTURE} alt="" className="size-full object-cover" />
            <span className="absolute bottom-6 left-6 text-white">Next, over a picture</span>
          </div>
        </div>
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
      {children}
    </div>
  );
}

/**
 * A dot that follows the pointer (interaction reference: cuberto.com). It trails and stretches with
 * speed, and over a link it becomes a circle with an arrow pointing up and to the right: large and
 * solid over a card or picture, smaller over a text link. Buttons leave it a dot. An element can ask
 * for a sign with `data-cursor` (see Signs). Mouse and trackpad only; off with reduced motion. In the
 * prototype it is mounted once, over every page.
 */
const meta = preview.meta({
  title: 'Shared Parts/Cursor Follower',
  component: CursorFollower,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story, { parameters }) => (
      <Page home={parameters.home} signs={parameters.signs}>
        <Story />
      </Page>
    ),
  ],
});

/** Each kind of element sets the follower's state as the pointer crosses it. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    await moveOver(canvas.getByText(/Plain page/));
    // The follower draws on the next frame, so every state is waited for.
    await waitFor(() => expect(dot).toHaveAttribute('data-on'));
    await expect(dot).toHaveAttribute('data-mode', 'dot');
    await moveOver(canvas.getByRole('button', { name: 'A button' }));
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'dot'));
    // A link takes you somewhere: the arrow. Small and inverting over text, large and solid over a card.
    await moveOver(canvas.getByRole('link', { name: 'A text link' }));
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'arrow'));
    await expect(dot).not.toHaveAttribute('data-solid');
    await moveOver(canvas.getByTestId('card'));
    await waitFor(() => expect(dot).toHaveAttribute('data-solid'));
    await waitFor(() => expect(dot.firstElementChild).toHaveStyle({ width: '112px' }));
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
 * Where a click closes something or steps through a set, the element asks for a sign with
 * `data-cursor`: a cross, an arrow left or right, or a returning arrow, in a 64px circle. On plain
 * ground the circle inverts what is under it; over a picture it is solid.
 */
export const Signs = meta.story({
  parameters: { signs: true },
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const body = dot.firstElementChild as HTMLElement;
    for (const zone of ZONES) {
      await moveOver(canvas.getByTestId(`sign-${zone.sign}`));
      await waitFor(() => expect(dot).toHaveAttribute('data-mode', zone.sign));
      await expect(dot).toHaveAttribute('data-on');
      await expect(dot).not.toHaveAttribute('data-solid');
      // The circle is 64px across and shows this sign's icon, and no other.
      await waitFor(() => expect(body).toHaveStyle({ width: '64px' }));
      await waitFor(() => {
        const shown = [...body.querySelectorAll('svg')].filter((icon) => getComputedStyle(icon).opacity === '1');
        expect(shown).toHaveLength(1);
        expect(shown[0]).toHaveClass(`lucide-${zone.icon}`);
      });
    }
    // Over a picture the same sign is a solid circle.
    await moveOver(canvas.getByTestId('sign-over-picture'));
    await waitFor(() => expect(dot).toHaveAttribute('data-solid'));
    await expect(dot).toHaveAttribute('data-mode', 'right');
    // Back on plain page it is the small dot again.
    await moveOver(canvas.getByText(/Plain page/));
    await waitFor(() => expect(dot).toHaveAttribute('data-mode', 'dot'));
    await expect(dot).not.toHaveAttribute('data-solid');
  },
});

/**
 * With a home (here the full stop of a headline, as on the landing page) the dot starts as part of
 * the page: it sits on its home at the home's size, and the home's own dot steps aside. When the
 * page scrolls past, it flies to the pointer and follows it; scrolled back, it returns.
 */
export const HomeAndAway = meta.story({
  parameters: { home: 'dot' },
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
 * A home that draws itself (marked `data-cursor-home="keep"`): it stays as it is, and the dot is
 * unseen while on it. Scrolled past, the dot comes out of it for the pointer.
 */
export const HomeThatDrawsItself = meta.story({
  parameters: { home: 'keep' },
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
 * the pointer. Scrolled back, the dot does not fly home: it goes out where it is, and the avatar
 * slides out at its home from behind the letter to its left.
 */
export const AvatarBecomesTheDot = meta.story({
  args: { avatar: AVATAR },
  argTypes: { avatar: { control: false } },
  parameters: { home: 'avatar' },
  play: async ({ canvas, canvasElement }) => {
    const dot = follower(canvasElement);
    const body = dot.firstElementChild as HTMLElement;
    const face = canvasElement.ownerDocument.querySelector<HTMLElement>('[data-cursor-avatar]')!;
    const slider = face.firstElementChild as HTMLElement;
    const figure = slider.firstElementChild as HTMLElement;
    const home = canvas.getByTestId('home');
    const off = (el: HTMLElement, to: { clientX: number; clientY: number }) => Math.abs(at(el).x - to.clientX) + Math.abs(at(el).y - to.clientY);
    // At rest (it slides out on load too): the follower's avatar stands at full size where the page's
    // own, now hidden, one is.
    await waitFor(
      () => {
        expect(face).toHaveAttribute('data-home');
        expect(face).not.toHaveAttribute('data-slide');
      },
      { timeout: 4000 },
    );
    await expect(face).toHaveAttribute('data-on');
    await expect(getComputedStyle(home).visibility).toBe('hidden');
    await expect(figure.style.scale).toBe('1');
    await expect(off(face, centre(home))).toBeLessThan(2);
    await expect(Math.abs(figure.getBoundingClientRect().width - home.getBoundingClientRect().width)).toBeLessThan(1);
    // The dot waits behind it, unseen.
    await waitFor(() => expect(body).toHaveAttribute('data-away'));
    await expect(dot).toHaveAttribute('data-mode', 'home');
    await expect(getComputedStyle(body).visibility).toBe('hidden');
    // Away: the avatar is gone, shrunk to the dot's size, and the dot is at the pointer.
    const pointer = { clientX: 300, clientY: 240 };
    window.scrollTo({ top: window.innerHeight * 1.1 });
    await fireEvent.pointerMove(document.body, { ...pointer, pointerType: 'mouse' });
    await waitFor(() => {
      expect(face).not.toHaveAttribute('data-on');
      expect(dot).toHaveAttribute('data-on');
      expect(dot).toHaveAttribute('data-mode', 'dot');
    });
    await expect(face).not.toHaveAttribute('data-home');
    await expect(Number(figure.style.scale)).toBeLessThan(0.3);
    await expect(body).not.toHaveAttribute('data-away');
    await waitFor(() => expect(off(dot, pointer)).toBeLessThan(3), { timeout: 3000 });
    // Back: the dot goes out where it is, at the pointer, while the avatar slides out at its home,
    // cut off at the edge it comes from (the home's left edge, its margin included).
    window.scrollTo({ top: 0 });
    await waitFor(() => {
      expect(dot).not.toHaveAttribute('data-on');
      expect(off(dot, pointer)).toBeLessThan(3);
      expect(face).toHaveAttribute('data-on');
      expect(face).toHaveAttribute('data-slide');
      expect(slider.getAnimations()).toHaveLength(1);
      const edge = home.getBoundingClientRect().width / 2 + parseFloat(getComputedStyle(home).marginLeft);
      expect(face.style.clipPath).toMatch(/^inset\(/);
      expect(Math.abs(parseFloat(face.style.clipPath.split(' ').pop()!) + edge)).toBeLessThan(0.5);
    });
    // The slide over, it stands at home as before, the dot unseen behind it.
    await waitFor(() => expect(face).not.toHaveAttribute('data-slide'), { timeout: 3000 });
    await expect(face).toHaveAttribute('data-on');
    await expect(face).toHaveAttribute('data-home');
    await expect(face.style.clipPath).toBe('');
    await expect(off(face, centre(home))).toBeLessThan(2);
    await waitFor(() => expect(body).toHaveAttribute('data-away'));
    await expect(dot).toHaveAttribute('data-mode', 'home');
  },
});

/** Tighter and with no stretch, for comparison. */
export const TightNoStretch = meta.story({ args: { speed: 28, stretch: 0 } });

import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { AppDock } from './app-dock';

const meta = preview.meta({
  title: 'Shared Parts/App Dock',
  component: AppDock,
  parameters: { layout: 'fullscreen' },
  args: {
    theme: 'dark',
    position: 'bottom',
    baseItemSize: 56,
    magnification: 84,
    running: true,
    linkOut: false,
  },
  argTypes: {
    theme: { control: 'inline-radio', options: ['dark', 'light'] },
    position: { control: 'inline-radio', options: ['bottom', 'top', 'left', 'right'] },
    baseItemSize: { control: { type: 'range', min: 32, max: 96, step: 2 } },
    magnification: { control: { type: 'range', min: 32, max: 140, step: 2 } },
  },
  decorators: [
    (Story, { args }) => (
      <div
        className={
          args.theme === 'light'
            ? 'h-[420px] w-full bg-[radial-gradient(120%_120%_at_20%_0%,#e0ecff_0%,#f6e7ff_45%,#ffffff_100%)]'
            : 'h-[420px] w-full bg-[radial-gradient(120%_120%_at_20%_0%,#1d3b8a_0%,#3a1550_45%,#0b0b12_100%)]'
        }
      >
        <Story />
      </div>
    ),
  ],
});

export const Dark = meta.story();

export const Light = meta.story({ args: { theme: 'light' } });

export const WithBadges = meta.story({
  args: { badges: { slack: 3, linear: 12, granola: 1 } },
});

export const LeftSide = meta.story({ args: { position: 'left' } });

/**
 * With `scrollWave`, a swell runs along the dock as the page scrolls it up the window, each icon
 * showing its name as it peaks. When the scrolling stops with the dock in view, the icon it has
 * reached stays swollen with its name up; the dock settles once it has left the window.
 */
export const FollowsTheScroll = meta.story({
  args: { scrollWave: true, baseItemSize: 56, magnification: 130, distance: 220, running: false },
  decorators: [
    (Story) => (
      <div className="dark bg-background">
        <div className="h-[110vh]" />
        <div className="relative mx-auto h-[240px] max-w-[900px]">
          <Story />
        </div>
        <div className="h-[110vh]" />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const dock = canvasElement.querySelector<HTMLElement>('[role="toolbar"]')!;
    const icons = () => [...dock.querySelectorAll<HTMLElement>('[aria-label]')];
    await waitFor(() => expect(icons().length).toBeGreaterThan(5));
    const rest = icons()[0].getBoundingClientRect().width;
    // Scrolled so that the dock is on its way up the window: one icon is marked and swollen.
    window.scrollTo(0, window.scrollY + dock.getBoundingClientRect().top - window.innerHeight * 0.55);
    await waitFor(() => expect(dock.querySelectorAll('[data-swell]')).toHaveLength(1));
    await waitFor(() => expect(Math.max(...icons().map((icon) => icon.getBoundingClientRect().width))).toBeGreaterThan(rest * 1.5), { timeout: 3000 });
    // The scrolling over, the dock still in view: the icon stays swollen, its name up.
    await new Promise((done) => setTimeout(done, 1500));
    await expect(dock.querySelectorAll('[data-swell]')).toHaveLength(1);
    // Scrolled out of the window, it settles: nothing marked, every icon back to its size.
    window.scrollTo(0, document.documentElement.scrollHeight);
    await waitFor(() => expect(dock.querySelectorAll('[data-swell]')).toHaveLength(0), { timeout: 3000 });
    await waitFor(() => expect(Math.max(...icons().map((icon) => icon.getBoundingClientRect().width))).toBeLessThan(rest * 1.05), { timeout: 4000 });
  },
});

/**
 * Scrolled past in one go, the swell does not jump to where the scroll has got to: it follows at a
 * few icons a second from the end it came in by, so each name stays up long enough to read.
 */
export const NamesStayUpWhenScrolledFast = meta.story({
  args: FollowsTheScroll.input.args,
  decorators: FollowsTheScroll.input.decorators,
  play: async ({ canvasElement }) => {
    const dock = canvasElement.querySelector<HTMLElement>('[role="toolbar"]')!;
    const icons = () => [...dock.querySelectorAll<HTMLElement>('[aria-label]')];
    await waitFor(() => expect(icons().length).toBeGreaterThan(5));
    const names = icons().map((icon) => icon.getAttribute('aria-label'));
    // One jump, from the dock below the window to the dock most of the way up it.
    window.scrollTo(0, window.scrollY + dock.getBoundingClientRect().top - window.innerHeight * 0.3);
    const seen: (string | null)[] = [];
    const began = performance.now();
    while (performance.now() - began < 3600) {
      const marked = dock.querySelector('[data-swell]')?.getAttribute('aria-label') ?? null;
      if (marked && seen[seen.length - 1] !== marked) seen.push(marked);
      await new Promise((done) => setTimeout(done, 40));
    }
    // It began at the first icon and went through them in order, one at a time.
    await expect(seen[0]).toBe(names[0]);
    await expect(seen.length).toBeGreaterThanOrEqual(5);
    await expect(seen).toEqual(names.slice(0, seen.length));
    // Two and a half a second at most: in 3.6 seconds it cannot have named more than ten.
    await expect(seen.length).toBeLessThanOrEqual(10);
  },
});

export const AutoHide = meta.story({
  args: { autoHide: true },
  parameters: {
    docs: { description: { story: 'Hidden until the pointer nears the bottom edge, like macOS.' } },
  },
});


/**
 * The home page's dock on a phone (Justin, Dec 4 2026: from four samples on his phone he chose a tap
 * that grows the icon 2.5x, with its neighbours swelling too, "C2 · Wider"). A 390px window, the dock's
 * box 350px wide and icons sized as the page sizes them: a tapped icon grows to about 53px, its
 * neighbours to about 40px.
 */
const PHONE_BOX = 350;
const PHONE_BASE = Math.round((PHONE_BOX * 0.8) / 11.1);
export const OnAPhone = meta.story({
  args: { baseItemSize: PHONE_BASE, magnification: Math.round(PHONE_BASE * 2.5), distance: PHONE_BASE * 3.2, running: false, labelSize: 13 },
  decorators: [
    (Story) => (
      <div className="dark mx-auto w-[390px] bg-[#0d0d0f] px-5 pt-10 pb-6">
        <div className="relative mx-auto" style={{ width: PHONE_BOX, height: Math.round(PHONE_BASE * 2.5) + 56 }}>
          <Story />
        </div>
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('[role="toolbar"]')!;
    const icons = [...root.querySelectorAll<HTMLElement>('button')];
    await expect(icons.length).toBeGreaterThan(5);
    // A finger on the third icon: the first move wakes the dock, the next one swells it.
    const at = icons[2].getBoundingClientRect();
    const touch = () => root.dispatchEvent(new PointerEvent('pointermove', { clientX: at.left + at.width / 2, clientY: at.top + at.height / 2, bubbles: true }));
    touch();
    await new Promise((done) => setTimeout(done, 100));
    touch();
    // The tapped icon grows well past its neighbours, and they grow past the rest.
    await waitFor(() => expect(icons[2].getBoundingClientRect().width).toBeGreaterThan(PHONE_BASE * 2));
    await waitFor(() => expect(icons[1].getBoundingClientRect().width).toBeGreaterThan(PHONE_BASE * 1.3));
    await expect(icons[6].getBoundingClientRect().width).toBeLessThan(PHONE_BASE * 1.1);
    // A finger on the icon shows its name above it; a touch anywhere else puts it away.
    const name = (icon: HTMLElement) => icon.querySelector<HTMLElement>('span[aria-hidden="true"]')!;
    icons[2].dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true }));
    await waitFor(() => expect(getComputedStyle(name(icons[2])).opacity).toBe('1'));
    await expect(name(icons[2]).textContent).toBe(icons[2].getAttribute('aria-label'));
    await expect(name(icons[2]).getBoundingClientRect().bottom).toBeLessThanOrEqual(icons[2].getBoundingClientRect().top + 1);
    document.body.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true }));
    await waitFor(() => expect(getComputedStyle(name(icons[2])).opacity).toBe('0'));
  },
});

import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING } from '@/content/landing';

import { OfferingList } from './offering-list';

/** How large a heading is drawn: the `scale` it has been given (1 at rest). */
const grown = (el: Element) => {
  const scale = getComputedStyle(el).scale;
  return scale === 'none' ? 1 : parseFloat(scale);
};

/**
 * "What I do" as a centred list in the site's typeface (layout reference: "Explore our offering"
 * on klarna.com/us). The heading at the middle of the window grows and turns dark and is the open
 * one, with its sentence and a pill link to a project that shows that kind of work.
 */
const meta = preview.meta({
  title: 'Showcase (new base)/Drafts/Offering List',
  component: OfferingList,
  parameters: { layout: 'fullscreen' },
  args: { title: LANDING.design.title, items: LANDING.design.items },
  decorators: [
    (Story) => (
      <div className="bg-background px-[clamp(20px,5vw,80px)] py-[60svh] font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** Before the list reaches the middle of the window, its first item is the one picked out and open. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    const first = canvas.getByRole('button', { name: 'Product design' });
    await expect(first).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getAllByRole('button', { expanded: false })).toHaveLength(9);
    // The size follows on the next frame and eases over 150ms, so both are waited for.
    await waitFor(() => expect(grown(first)).toBeGreaterThan(1.4));
    await waitFor(() => expect(grown(canvas.getByRole('button', { name: 'Branding' }))).toBeLessThan(1.01));
  },
});

/** Scrolling walks down the list: the heading at the middle of the window is the large, open one. */
export const FollowsTheScroll = meta.story({
  play: async ({ canvas }) => {
    const item = canvas.getByRole('button', { name: 'Mobile apps' });
    const box = item.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + box.top + box.height / 2 - window.innerHeight / 2 });
    await waitFor(() => expect(item).toHaveAttribute('aria-expanded', 'true'));
    await waitFor(() => expect(grown(item)).toBeGreaterThan(1.3));
    await waitFor(() => expect(canvas.getByRole('link', { name: 'See One Bite' })).toBeVisible());
    await waitFor(() => expect(grown(canvas.getByRole('button', { name: 'Product design' }))).toBeLessThan(1.01));
  },
});

/** Clicking a heading brings it to the middle, which opens it and closes the one that was open. */
export const ClickAHeading = meta.story({
  play: async ({ canvas, userEvent }) => {
    const branding = canvas.getByRole('button', { name: 'Branding' });
    await userEvent.click(branding);
    await waitFor(() => expect(branding).toHaveAttribute('aria-expanded', 'true'), { timeout: 4000 });
    await waitFor(
      () => {
        const box = branding.getBoundingClientRect();
        expect(Math.abs((box.top + box.bottom) / 2 - window.innerHeight / 2)).toBeLessThan(60);
      },
      { timeout: 4000 },
    );
    await expect(canvas.getByRole('link', { name: 'See TowerIQ' })).toHaveAttribute('href', '#/showcase/toweriq');
  },
});

/** An item with no project to point at shows its sentence without a pill. */
export const ItemWithoutALink = meta.story({
  play: async ({ canvas }) => {
    const item = canvas.getByRole('button', { name: 'Full applications' });
    const box = item.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + box.top + box.height / 2 - window.innerHeight / 2 });
    await waitFor(() => expect(item).toHaveAttribute('aria-expanded', 'true'));
    await waitFor(() => expect(canvas.getByText(/Working apps I build myself with AI assistance/)).toBeVisible());
  },
});

/** Dark theme. */
export const Dark = meta.story({ globals: { theme: 'dark' } });

/** Phone width (390px). */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full border-x border-border">
        <Story />
      </div>
    ),
  ],
});

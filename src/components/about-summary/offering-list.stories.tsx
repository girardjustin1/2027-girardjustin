import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { HOME_DRAFT } from '@/content/home-draft';

import { OfferingList } from './offering-list';

/**
 * "What I design" as a centred list (layout reference: klarna.com/us). One heading is open at a
 * time, with its sentence and a pill link to a case study that shows that kind of work.
 */
const meta = preview.meta({
  title: 'Showcase (new base)/Drafts/Offering List',
  component: OfferingList,
  parameters: { layout: 'fullscreen' },
  args: { title: HOME_DRAFT.design.title, items: HOME_DRAFT.design.items },
  decorators: [
    (Story) => (
      <div className="bg-background px-[clamp(20px,5vw,80px)] py-[30svh] font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** The first item is open. Scroll, and the heading nearest the middle of the window opens. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Design systems' })).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByRole('link', { name: 'See TenFore Golf' })).toBeVisible();
    await expect(canvas.getAllByRole('button', { expanded: false })).toHaveLength(3);
  },
});

/** Clicking a heading opens it and closes the one that was open. */
export const ClickAHeading = meta.story({
  play: async ({ canvas, userEvent }) => {
    const mobile = canvas.getByRole('button', { name: 'Mobile apps' });
    await userEvent.click(mobile);
    await expect(mobile).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByRole('button', { name: 'Design systems' })).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(canvas.getByRole('link', { name: 'See One Bite' })).toBeVisible());
    await expect(canvas.getByRole('link', { name: 'See One Bite' })).toHaveAttribute('href', '#/showcase/one-bite');
  },
});

/** Scrolled so the last heading is nearest the middle: it opens by itself. */
export const FollowsTheScroll = meta.story({
  play: async ({ canvas }) => {
    const last = canvas.getByRole('button', { name: 'New products' });
    const box = last.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + box.top + box.height / 2 - window.innerHeight / 2 });
    await waitFor(() => expect(last).toHaveAttribute('aria-expanded', 'true'));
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

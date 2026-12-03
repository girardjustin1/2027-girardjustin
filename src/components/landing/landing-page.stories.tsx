import { expect, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING } from '@/content/landing';

import { LandingPage } from './landing-page';

/**
 * The landing page, as it runs at the prototype's `#/`. Header with a headline as wide as the page;
 * project cards; "How I work" as cards that turn dark; twelve logos; "What I design"; "Why Justin";
 * client quotes (placeholders until Justin sends the real ones); then a dark close with the FAQs
 * and his booking calendar. Copy by the GJ Copywriter Agent and the GJ Resume Agent.
 */
const meta = preview.meta({
  title: 'Landing Page/Page',
  component: LandingPage,
  parameters: { layout: 'fullscreen' },
  args: LANDING,
});

/** The whole page. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Product Designer' })).toBeVisible();
    await expect(within(canvas.getByRole('list', { name: 'Selected work' })).getAllByRole('link')).toHaveLength(7);
    // Sections in order, light first, then the dark close.
    const ids = [...canvasElement.querySelectorAll('section[aria-labelledby]')].map((section) => section.getAttribute('aria-labelledby'));
    await expect(ids).toEqual([
      'landing-title',
      'about-work',
      'about-process',
      'about-logos',
      'about-design',
      'about-why',
      'about-quotes',
      'about-faq',
      'about-booking',
    ]);
    await expect(canvas.getAllByRole('img', { name: /TenFore Golf|EventPipe|Nimbus|Fusion Worldwide|Pawlicy Advisor|Barstool Sports|DraftKings|Tablelist|TowerIQ|Korn Ferry|WebMD|Scholastic/ }).length).toBeGreaterThanOrEqual(12);
    // No numbers in the page copy apart from "20 years in technology".
    const text = canvasElement.querySelector('main')!.textContent ?? '';
    await expect(text).not.toMatch(/1,149|employee number|raised funding/);
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Understand' })).toBeVisible());
  },
});

/** Without client quotes the section is simply absent. */
export const WithoutQuotes = meta.story({
  args: { quotes: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('heading', { name: 'What clients say' })).toBeNull();
  },
});

/** Phone width (390px). */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
});

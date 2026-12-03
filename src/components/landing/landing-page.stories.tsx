import { expect, fn, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING } from '@/content/landing';

import { LandingPage } from './landing-page';
import { LANDING_SECTIONS, landingSectionElement } from './landing-sections';

/**
 * The landing page, as it runs at the prototype's `#/`. Header with a headline as wide as the page;
 * project cards; "How I work" as cards that turn dark; twelve logos; "What I do"; "Why Justin";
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

/**
 * Each section has a name for an address (work, process, clients, what-i-do, why, quotes, faq,
 * contact). As the page scrolls, `onSection` reports the section in view, and `null` back in the
 * header: the prototype puts that in the address bar (`#/faq`), and scrolls to a section it is given.
 */
export const ReportsTheSectionInView = meta.story({
  args: { onSection: fn() },
  play: async ({ args, canvasElement }) => {
    // Every section named is on the page.
    for (const { slug } of LANDING_SECTIONS) await expect(landingSectionElement(slug, canvasElement)).not.toBeNull();
    await waitFor(() => expect(landingSectionElement('faq', canvasElement)!.getBoundingClientRect().height).toBeGreaterThan(0));
    await expect(args.onSection).not.toHaveBeenCalled();
    landingSectionElement('faq', canvasElement)!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('faq'), { timeout: 4000 });
    landingSectionElement('work', canvasElement)!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('work'), { timeout: 4000 });
    window.scrollTo(0, 0);
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith(null), { timeout: 4000 });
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

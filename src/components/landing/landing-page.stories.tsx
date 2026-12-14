import { expect, fn, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING, LANDING_QUOTES, LANDING_STEPS, WORK_TABS } from '@/content/landing';

import { LandingPage } from './landing-page';
import { LANDING_SECTIONS, landingSectionElement } from './landing-sections';

/**
 * The landing page, as it runs at the prototype's `#/`. Header with a headline as wide as the page;
 * "What I do" as a dark sheet of six cards; project cards; "Why Justin"; twelve logos in cards;
 * then a dark close with the questions and answers and his booking calendar. Copy by the GJ
 * Copywriter Agent and the GJ Resume Agent.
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
    // The bar fixed to the top of the window: initials that open into the name, and the page's links, once.
    const bar = canvasElement.querySelector<HTMLElement>('[data-landing-nav]')!;
    await expect(getComputedStyle(bar).position).toBe('fixed');
    await expect(within(bar).getByRole('link', { name: 'Justin Girard' })).toHaveTextContent(/^GJ$/);
    await expect(canvas.getAllByRole('link', { name: 'Resume' })).toHaveLength(1);
    // Ten projects, four across (4, 4, 2): EventPipe joined and Cheers Cash came off on Dec 8 2026. No tabs above them for now (off since Dec 8 2026).
    const work = within(canvas.getByRole('list', { name: 'Selected work' })).getAllByRole('link');
    await expect(work).toHaveLength(10);
    await expect(work.map((card) => card.getAttribute('href'))).not.toContain('#/showcase/cheers-cash');
    // Only the personal project carries a tag: ROAR.
    await expect([...canvasElement.querySelectorAll('[data-cover-badge]')].map((tag) => tag.closest('a')!.getAttribute('data-cover-id'))).toEqual(['roar']);
    await expect(canvas.queryByRole('list', { name: 'Show projects' })).toBeNull();
    // The "What I do" cards carry no links since Dec 13 2026 (Justin: "remove the links from these cards").
    await expect(canvas.queryAllByRole('link', { name: /^See / })).toHaveLength(0);
    if (window.innerWidth >= 1100) {
      await waitFor(() => expect(work[0].getBoundingClientRect().width).toBeGreaterThan(0));
      await expect(new Set(work.map((card) => Math.round(card.getBoundingClientRect().top))).size).toBe(3);
    }
    // Sections in order: the work straight under the hero, then light and dark alternating (Dec 14 2026).
    const ids = [...canvasElement.querySelectorAll('section[aria-labelledby]')].map((section) => section.getAttribute('aria-labelledby'));
    await expect(ids).toEqual([
      'landing-title',
      'about-work',
      'about-why',
      'about-design',
      'about-tools',
      'about-logos',
      'about-faq',
      'about-booking',
    ]);
    await expect(canvas.getAllByRole('img', { name: /TenFore Golf|EventPipe|Nimbus|Fusion Worldwide|Pawlicy Advisor|Barstool Sports|DraftKings|Netflix|Puma|Korn Ferry|WebMD|Scholastic/ }).length).toBeGreaterThanOrEqual(12);
    // No numbers in the page copy ("over a decade in design and technology" since Dec 4 2026).
    const text = canvasElement.querySelector('main')!.textContent ?? '';
    await expect(text).not.toMatch(/1,149|employee number|raised funding/);
    // "How I work" and the client quotes are off the page for now.
    await expect(canvas.queryByRole('heading', { name: 'How I work' })).toBeNull();
    await expect(canvas.queryByRole('heading', { name: 'What clients say' })).toBeNull();
    await expect(canvas.getByRole('heading', { level: 3, name: 'Feel the difference' })).toBeInTheDocument();
    // At the foot of "What I do": the dock of the tools he works in, each named for a pointer or a screen reader.
    const tools = within(canvas.getByRole('group', { name: 'Tools I use' }));
    await expect(tools.getByRole('button', { name: 'Adobe Creative Cloud' })).toBeInTheDocument();
    await expect(tools.getByRole('button', { name: 'Slack' })).toBeInTheDocument();
    await expect(tools.getByRole('button', { name: 'Figma' })).toBeInTheDocument();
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
    // Every section named is on the page, except the two the page leaves out for now.
    for (const { slug } of LANDING_SECTIONS) {
      if (slug === 'process' || slug === 'quotes') await expect(landingSectionElement(slug, canvasElement)).toBeNull();
      else await expect(landingSectionElement(slug, canvasElement)).not.toBeNull();
    }
    await waitFor(() => expect(landingSectionElement('faq', canvasElement)!.getBoundingClientRect().height).toBeGreaterThan(0));
    await expect(args.onSection).not.toHaveBeenCalled();
    landingSectionElement('faq', canvasElement)!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('faq'), { timeout: 4000 });
    landingSectionElement('work', canvasElement)!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('work'), { timeout: 4000 });
    // The dock of tools has an address of its own, inside "What I do".
    landingSectionElement('tools', canvasElement)!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('tools'), { timeout: 4000 });
    landingSectionElement('what-i-do', canvasElement)!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('what-i-do'), { timeout: 4000 });
    // The work comes first, straight after the header (since Dec 14 2026).
    landingSectionElement('work', canvasElement)!.scrollIntoView({ block: 'start' });
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith('work'), { timeout: 4000 });
    window.scrollTo(0, 0);
    await waitFor(() => expect(args.onSection).toHaveBeenLastCalledWith(null), { timeout: 4000 });
  },
});

/**
 * Tabs above the project cards narrow them to one kind of work (websites, applications, branding);
 * "All projects" brings them all back. The kinds come from what each project covered. (Hidden from
 * Dec 3 2026, back on the page Dec 7 with the four new projects, off again since Dec 8: shown here only.)
 */
export const WorkTabsNarrowTheProjects = meta.story({
  args: { work: { ...LANDING.work, filters: WORK_TABS } },
  play: async ({ canvas, userEvent }) => {
    const tabs = within(canvas.getByRole('list', { name: 'Show projects' }));
    const cards = () => within(canvas.getByRole('list', { name: 'Selected work' })).getAllByRole('link');
    await expect(tabs.getAllByRole('button').map((tab) => tab.textContent)).toEqual(['All projects', 'Websites', 'Applications', 'Branding']);
    await expect(tabs.getByRole('button', { name: 'All projects' })).toHaveAttribute('aria-pressed', 'true');
    await expect(cards()).toHaveLength(10);
    await userEvent.click(tabs.getByRole('button', { name: 'Websites' }));
    await expect(tabs.getByRole('button', { name: 'Websites' })).toHaveAttribute('aria-pressed', 'true');
    await waitFor(() => expect(cards()).toHaveLength(5));
    await expect(cards()[0]).toHaveAttribute('href', '#/showcase/nimbus-design-systems');
    await userEvent.click(tabs.getByRole('button', { name: 'Applications' }));
    await waitFor(() => expect(cards()).toHaveLength(8));
    await userEvent.click(tabs.getByRole('button', { name: 'Branding' }));
    await waitFor(() => expect(cards()).toHaveLength(4));
    // Branding since Dec 8 2026: ROAR, Meraki, Rollin' Asia and Fusion Worldwide (not TowerIQ or Cheers Cash).
    await expect(new Set(cards().map((card) => card.getAttribute('href')))).toEqual(
      new Set(['#/showcase/roar', '#/showcase/meraki-spa', '#/showcase/rollin-asia', '#/showcase/fusion-worldwide']),
    );
    await userEvent.click(tabs.getByRole('button', { name: 'All projects' }));
    await waitFor(() => expect(cards()).toHaveLength(10));
  },
});

/** The two parked sections put back: "How I work" after the work, the client quotes after the logos. */
export const WithParkedSections = meta.story({
  args: { steps: LANDING_STEPS, quotes: LANDING_QUOTES },
  play: async ({ canvasElement }) => {
    const ids = [...canvasElement.querySelectorAll('section[aria-labelledby]')].map((section) => section.getAttribute('aria-labelledby'));
    await expect(ids).toEqual(['landing-title', 'about-work', 'about-process', 'about-why', 'about-design', 'about-tools', 'about-logos', 'about-quotes', 'about-faq', 'about-booking']);
  },
});

/** Phone width (390px). */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      // The transform keeps the page's fixed bar inside this frame (it then scrolls away with the page, here only).
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border [transform:translateZ(0)]">
        <Story />
      </div>
    ),
  ],
});

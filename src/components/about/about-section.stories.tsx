import preview from '../../../.storybook/preview';

import { pageContainer, SiteFooter, SiteNav } from '@/components/site/site-shell';
import { aboutWithOption } from '@/content/about-options';
import { JUSTIN_ABOUT, JUSTIN_ABOUT_PHOTO_BW } from '@/content/justin-about';

import { ABOUT_BACKDROP_CLEARANCE, AboutPageBackdrop } from './about-page-backdrop';
import { AboutSection } from './about-section';

const nav = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about', active: true },
  { label: 'Resume', href: '#resume' },
];

const meta = preview.meta({
  title: 'Pages/About',
  component: AboutSection,
  parameters: { layout: 'fullscreen' },
  // Default: Option B (copywriter's recommendation). Justin picks the live option.
  args: { content: aboutWithOption('B') },
});

const contained = (Story: () => React.ReactNode) => (
  <div className={`${pageContainer} py-16`}>
    <Story />
  </div>
);

export const Default = meta.story({ decorators: [contained] });

/** Option A: short (hero or intro block). */
export const OptionAShort = meta.story({ args: { content: aboutWithOption('A') }, decorators: [contained] });

/** Option B: story (full About page). Recommended. */
export const OptionBStory = meta.story({ args: { content: aboutWithOption('B') }, decorators: [contained] });

/** Option C: family first. */
export const OptionCFamilyFirst = meta.story({ args: { content: aboutWithOption('C') }, decorators: [contained] });

/** Option D: one line (footer, card or meta description). */
export const OptionDOneLine = meta.story({ args: { content: aboutWithOption('D') }, decorators: [contained] });

/** Option E: three-paragraph story, no company names. */
export const OptionEStoryNoCompanies = meta.story({ args: { content: aboutWithOption('E') }, decorators: [contained] });

/** Superseded: the LinkedIn-style draft with results (replaced by Justin's personal direction). */
export const LinkedInDraftSuperseded = meta.story({ args: { content: JUSTIN_ABOUT }, decorators: [contained] });

export const BlackAndWhitePhoto = meta.story({
  args: { content: { ...aboutWithOption('B'), photo: JUSTIN_ABOUT_PHOTO_BW } },
  decorators: [contained],
});

export const WithoutHighlights = meta.story({
  args: { content: { ...JUSTIN_ABOUT, highlights: [], outro: [] } }, // layout check: intro only
  decorators: [contained],
});

const pageNav = (
  <SiteNav brand="JG" links={nav} onToggleTheme={() => document.documentElement.classList.toggle('dark')} />
);
const pageFooter = (
  <SiteFooter
    note="© 2026 Justin Girard"
    links={[{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/girardjustin/' }]}
  />
);

const pageWithTide = (Story: () => React.ReactNode) => (
  <div className="flex min-h-svh flex-col bg-background text-foreground">
    {pageNav}
    <AboutPageBackdrop>
      <main className={`${pageContainer} flex-1 pt-16 sm:pt-20 ${ABOUT_BACKDROP_CLEARANCE}`}>
        <Story />
      </main>
    </AboutPageBackdrop>
    {pageFooter}
  </div>
);

/**
 * The section inside the site shell, as the About page would render, with the Contour Tide waves
 * (soft tone) sitting low on the page: pinned above the footer, below the copy.
 */
export const AsPage = meta.story({ decorators: [pageWithTide] });

/** Same page with Option E (the longest copy), to check the text stays clear of the waves. */
export const AsPageOptionE = meta.story({
  args: { content: aboutWithOption('E') },
  decorators: [pageWithTide],
});

/** The page without the backdrop, for comparison. */
export const AsPagePlain = meta.story({
  decorators: [
    (Story) => (
      <div className="flex min-h-svh flex-col bg-background text-foreground">
        {pageNav}
        <main className={`${pageContainer} flex-1 pt-16 pb-24 sm:pt-20`}>
          <Story />
        </main>
        {pageFooter}
      </div>
    ),
  ],
});

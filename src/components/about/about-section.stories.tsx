import preview from '../../../.storybook/preview';

import { pageContainer, SiteFooter, SiteNav } from '@/components/site/site-shell';
import { aboutWithOption } from '@/content/about-options';
import { JUSTIN_ABOUT, JUSTIN_ABOUT_PHOTO_BW } from '@/content/justin-about';

import { AboutSection } from './about-section';

const nav = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about', active: true },
  { label: 'Resume', href: '#resume' },
];

const meta = preview.meta({
  title: 'Sections/About',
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

/** The section inside the site shell, as the About page would render. */
export const AsPage = meta.story({
  decorators: [
    (Story) => (
      <div className="flex min-h-svh flex-col bg-background text-foreground">
        <SiteNav
          brand="JG"
          links={nav}
          onToggleTheme={() => document.documentElement.classList.toggle('dark')}
        />
        <main className={`${pageContainer} flex-1 pt-16 pb-24 sm:pt-20`}>
          <Story />
        </main>
        <SiteFooter
          note="© 2026 Justin Girard"
          links={[{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/girardjustin/' }]}
        />
      </div>
    ),
  ],
});

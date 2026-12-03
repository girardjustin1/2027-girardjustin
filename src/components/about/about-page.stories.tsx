import preview from '../../../.storybook/preview';

import { pageContainer, SiteFooter } from '@/components/site/site-shell';
import { StoryNav } from '@/components/site/story-nav';
import { aboutWithOption } from '@/content/about-options';

import { ABOUT_BACKDROP_CLEARANCE, AboutPageBackdrop } from './about-page-backdrop';
import { AboutSection } from './about-section';

/** The About page as it runs at `#/about`: the section inside the site shell. */
const meta = preview.meta({
  title: 'Scrolling Site (first build)/About/Page',
  component: AboutSection,
  parameters: { layout: 'fullscreen' },
  // Option B (copywriter's recommendation). Justin picks the live option.
  args: { content: aboutWithOption('B') },
});

const pageNav = <StoryNav active="about" />;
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
export const Default = meta.story({ decorators: [pageWithTide] });

/** Same page with Option E (the longest copy), to check the text stays clear of the waves. */
export const LongestCopy = meta.story({
  args: { content: aboutWithOption('E') },
  decorators: [pageWithTide],
});

/** The page without the backdrop, for comparison. */
export const WithoutWaves = meta.story({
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

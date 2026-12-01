import preview from '../../../.storybook/preview';

import { pageContainer, SiteFooter, SiteNav } from '@/components/site/site-shell';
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
  args: { content: JUSTIN_ABOUT },
});

const contained = (Story: () => React.ReactNode) => (
  <div className={`${pageContainer} py-16`}>
    <Story />
  </div>
);

export const Default = meta.story({ decorators: [contained] });

export const BlackAndWhitePhoto = meta.story({
  args: { content: { ...JUSTIN_ABOUT, photo: JUSTIN_ABOUT_PHOTO_BW } },
  decorators: [contained],
});

export const WithoutHighlights = meta.story({
  args: { content: { ...JUSTIN_ABOUT, highlights: [], outro: [] } },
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

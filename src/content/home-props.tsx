import type { HomePageProps } from '@/components/home/home-page';

import { INTRO_STATEMENTS } from './intro-statements';
import { FEATURED_PROJECTS } from './projects';

/** Justin picked intro 4 (first person) on Dec 1 2026. */
export const HOME_STATEMENT = INTRO_STATEMENTS[3];

/** Shared home page content, used by the app, the Scrolling Site / Home stories and the Effects Lab. */
export const HOME_PROPS: HomePageProps = {
  name: 'Justin Girard',
  statement: HOME_STATEMENT,
  cipher: true,
  currently: (
    <>
      Freelance
      <br />
      in Greater Boston
    </>
  ),
  previously: <>Designed @ EventPipe, Scholastic and Pawlicy Advisor, and more.</>,
  projects: FEATURED_PROJECTS,
  nav: [
    { label: 'Work', href: '#/', active: true },
    { label: 'About', href: '#/about' },
    { label: 'Resume', href: '#/first-build/resume' },
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/girardjustin/' },
    { label: 'GitHub', href: 'https://github.com/girardjustin1' },
  ],
};

/**
 * Recommended motion for the home page (Scrolling Site / Home / Layouts → Recommended): the cipher headline Justin picked,
 * captions that decode the same way, and thumbnails that resolve from pixels as they scroll in.
 * Spread after HOME_PROPS: `<HomePage {...HOME_PROPS} {...HOME_MOTION} />`.
 */
export const HOME_MOTION = {
  statementEffect: 'cipher',
  cardReveal: 'pixelate',
  captionEffect: 'auto',
  backdrop: 'contour-tide',
} as const satisfies Partial<HomePageProps>;

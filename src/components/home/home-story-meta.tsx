import type { ComponentProps } from 'react';

import { CASE_STUDY_STORY, STORY_LINKS, storyNavLinks } from '@/components/site/story-nav';
import { HOME_PROPS } from '@/content/home-props';
import { INTRO_STATEMENTS } from '@/content/intro-statements';

import { CARD_REVEALS, type HomePage, STATEMENT_EFFECTS, TEXT_REVEALS } from './home-page';

/**
 * Shared by the four Home story files (Layouts, Intro Copy, Intro Effects, Card Reveals),
 * so each group shows the same page with the same Controls.
 */
export const HOME_STORY_ARGS = {
  // Shared content (src/content/home-props.tsx): intro 4, Justin's pick.
  ...HOME_PROPS,
  // First card opens the Nimbus case study so the flow can be clicked through.
  projects: HOME_PROPS.projects.map((p, i) => (i === 0 ? { ...p, href: CASE_STUDY_STORY } : p)),
  // Global top bar; links open the matching stories.
  nav: storyNavLinks('work'),
  homeHref: STORY_LINKS.work,
  linkTarget: '_top',
  onToggleTheme: () => document.documentElement.classList.toggle('dark'),
} satisfies Partial<ComponentProps<typeof HomePage>>;

export const HOME_STORY_ARG_TYPES = {
  // Options from the GJ Copywriter Agent (src/content/intro-statements.ts); pick one in Controls.
  statement: { control: 'select', options: [...INTRO_STATEMENTS] },
  statementEffect: {
    control: 'select',
    options: [...STATEMENT_EFFECTS],
    description: 'Intro animation for the statement (React Bits text effects). Unset = cipher.',
  },
  cardReveal: {
    control: 'select',
    options: [...CARD_REVEALS],
    description: 'How project thumbnails enter on scroll (staggered, once).',
  },
  captionEffect: {
    control: 'select',
    options: ['auto', ...TEXT_REVEALS],
    description: "Caption / list title intro. 'auto' follows the statement effect.",
  },
  workLayout: { control: 'inline-radio', options: ['grid', 'list'] },
  navStyle: { control: 'inline-radio', options: ['top', 'side'] },
  backdrop: { control: 'inline-radio', options: ['none', 'contour-tide'] },
} as const;

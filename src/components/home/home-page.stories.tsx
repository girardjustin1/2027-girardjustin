import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { DEFAULT_INTRO, INTRO_STATEMENTS } from '@/content/intro-statements';
import { FEATURED_PROJECTS } from '@/content/projects';

import { HomePage } from './home-page';

const CASE_STUDY_STORY = '/?path=/story/components-case-study--nimbus';

const meta = preview.meta({
  component: HomePage,
  parameters: { layout: 'fullscreen' },
  args: {
    name: 'Justin Girard',
    // Options from the GJ Copywriter Agent (src/content/intro-statements.ts); pick one in Controls.
    statement: DEFAULT_INTRO,
    cipher: true,
    currently: (
      <>
        Freelance
        <br />
        in Greater Boston
      </>
    ),
    previously: <>Designed @ EventPipe, Scholastic and Pawlicy Advisor, and more.</>,
    // First card opens the case study template so the flow can be clicked through.
    projects: FEATURED_PROJECTS.map((p, i) => (i === 0 ? { ...p, href: CASE_STUDY_STORY } : p)),
    nav: [
      { label: 'Work', href: '#', active: true },
      { label: 'About', href: '#about' },
      { label: 'Resume', href: '#resume' },
    ],
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/girardjustin/' },
      { label: 'GitHub', href: 'https://github.com/girardjustin1' },
    ],
    onToggleTheme: () => document.documentElement.classList.toggle('dark'),
  },
  argTypes: {
    statement: { control: 'select', options: [...INTRO_STATEMENTS] },
  },
});

export const NoCipher = meta.story({ args: { cipher: false } });

/** Subtle white React Bits Contour Tide ocean behind the hero. Waves are random per load. */
export const WithContourTide = meta.story({ args: { backdrop: 'contour-tide' } });

/** Same backdrop with fixed, non-random waves (for comparison). */
export const WithContourTideFixed = meta.story({ args: { backdrop: 'contour-tide', randomWaves: false } });

/** Contour Tide + the numbered list. */
export const WithContourTideList = meta.story({ args: { backdrop: 'contour-tide', workLayout: 'list' } });

/** Case studies as a numbered list with mockup thumbnails (carlthomasiv.com). */
export const WorkAsList = meta.story({ args: { workLayout: 'list' } });

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(canvas.getByRole('link', { name: /Nimbus/ })).toHaveAttribute('href', CASE_STUDY_STORY);
  },
});

export const Intro1DesignSystems = meta.story({ args: { statement: INTRO_STATEMENTS[0] } });
export const Intro2LovesMakingThings = meta.story({ args: { statement: INTRO_STATEMENTS[1] } });
export const Intro3Founders = meta.story({ args: { statement: INTRO_STATEMENTS[2] } });
export const Intro4FirstPerson = meta.story({ args: { statement: INTRO_STATEMENTS[3] } });
export const Intro5WhateverApp = meta.story({ args: { statement: INTRO_STATEMENTS[4] } });

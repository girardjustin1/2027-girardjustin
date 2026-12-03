import preview from '../../../.storybook/preview';

import { INTRO_STATEMENTS } from '@/content/intro-statements';

import { HomePage } from './home-page';
import { HOME_STORY_ARG_TYPES, HOME_STORY_ARGS } from './home-story-meta';

/** The five headline options from the GJ Copywriter Agent, each on the real home page. Intro 4 is the current pick. */
const meta = preview.meta({
  title: 'Scrolling Site (first build)/Home/Intro Copy',
  component: HomePage,
  parameters: { layout: 'fullscreen' },
  args: HOME_STORY_ARGS,
  argTypes: HOME_STORY_ARG_TYPES,
});

export const Intro1DesignSystems = meta.story({ args: { statement: INTRO_STATEMENTS[0] } });
export const Intro2LovesMakingThings = meta.story({ args: { statement: INTRO_STATEMENTS[1] } });
export const Intro3Founders = meta.story({ args: { statement: INTRO_STATEMENTS[2] } });
export const Intro4FirstPerson = meta.story({ args: { statement: INTRO_STATEMENTS[3] } });
export const Intro5WhateverApp = meta.story({ args: { statement: INTRO_STATEMENTS[4] } });

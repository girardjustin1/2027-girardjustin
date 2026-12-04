import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { CASE_STUDY_STORY } from '@/components/site/story-nav';
import { HOME_MOTION } from '@/content/home-props';

import { HomePage } from './home-page';
import { HOME_STORY_ARG_TYPES, HOME_STORY_ARGS } from './home-story-meta';

/** The scrolling home page and its layout choices: grid or list, top bar or side nav, with or without the waves. */
const meta = preview.meta({
  title: 'Scrolling Site (first build)/Home/Layouts',
  component: HomePage,
  parameters: { layout: 'fullscreen' },
  args: HOME_STORY_ARGS,
  argTypes: HOME_STORY_ARG_TYPES,
});

/** The page as it runs at `#/` today. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(canvas.getByRole('link', { name: /Nimbus/ })).toHaveAttribute('href', CASE_STUDY_STORY);
  },
});

/**
 * Best combination: cipher headline, captions that decode the same way, thumbnails that resolve
 * from pixels in a stagger, Contour Tide behind the hero. Scroll to see the lower cards arrive.
 */
export const Recommended = meta.story({
  args: { ...HOME_MOTION },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
    // The caption is real text (and the link's name) before, during and after its decode.
    await expect(canvas.getByRole('link', { name: /Nimbus/ })).toHaveAttribute('href', CASE_STUDY_STORY);
  },
});

/** Recommended motion with the numbered list: thumbnails resolve, titles decode. */
export const RecommendedList = meta.story({ args: { ...HOME_MOTION, workLayout: 'list' } });

/** Case studies as a numbered list with mockup thumbnails (carlthomasiv.com). */
export const WorkAsList = meta.story({ args: { workLayout: 'list' } });

/** The earlier layout: name at the top left and the links down the left edge. */
export const SideNavLayout = meta.story({ args: { navStyle: 'side', backdrop: 'contour-tide' } });

/** Subtle white React Bits Contour Tide ocean behind the hero. Waves are random per load. */
export const WithContourTide = meta.story({ args: { backdrop: 'contour-tide' } });

/** Same backdrop with fixed, non-random waves (for comparison). */
export const WithContourTideFixed = meta.story({ args: { backdrop: 'contour-tide', randomWaves: false } });

/** Contour Tide + the numbered list. */
export const WithContourTideList = meta.story({ args: { backdrop: 'contour-tide', workLayout: 'list' } });

/** The headline as plain text, without the decode. */
export const NoCipher = meta.story({ args: { cipher: false } });

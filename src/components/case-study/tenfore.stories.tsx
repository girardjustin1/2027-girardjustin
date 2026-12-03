import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { CASE_STUDY_BAR, STORY_LINKS, StoryNav } from '@/components/site/story-nav';
import { TENFORE_CASE_STUDY } from '@/content/case-studies/tenfore';

import { CaseStudyPage } from './case-study';

/**
 * TenFore Golf case study, built around Birdie v2. Copy is from the GJ Copywriter Agent
 * (Profile and Team/tenfore-case-study-copy-2026-12-01.md). The clubhouse scenes are illustrative:
 * generated people and rooms, with real Birdie v2 screens composited onto the displays.
 */
const meta = preview.meta({
  title: 'Scrolling Site (first build)/Case Studies/TenFore',
  component: CaseStudyPage,
  parameters: { layout: 'fullscreen' },
  args: {
    study: TENFORE_CASE_STUDY,
    workHref: STORY_LINKS.work,
    topBar: <StoryNav active="work" className={CASE_STUDY_BAR} />,
  },
});

/** Birdie v2: a point of sale for the clubhouse counter. */
export const BirdieV2 = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: /Birdie v2/ })).toBeVisible();
    await expect(canvas.getByText('Illustrative scene with the Birdie v2 card payment screen.')).toBeVisible();
  },
});

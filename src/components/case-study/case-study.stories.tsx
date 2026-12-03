import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { SAMPLE_CASE_STUDY } from '@/content/sample-case-study';

import { CASE_STUDY_BAR, STORY_LINKS, StoryNav } from '@/components/site/story-nav';

import { CaseStudyPage } from './case-study';

const meta = preview.meta({
  title: 'Scrolling Site (first build)/Case Studies/Template',
  component: CaseStudyPage,
  parameters: { layout: 'fullscreen' },
  args: { study: SAMPLE_CASE_STUDY, workHref: STORY_LINKS.work, topBar: <StoryNav active="work" className={CASE_STUDY_BAR} /> },
});

/** Placeholder case study: each section's text says what belongs there. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(canvas.getByRole('navigation', { name: 'On this page' })).toBeInTheDocument();
  },
});

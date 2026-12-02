import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { SAMPLE_CASE_STUDY } from '@/content/sample-case-study';

import { CASE_STUDY_BAR, StoryNav } from '@/components/site/story-nav';

import { CaseStudyPage } from './case-study';

export const HOME_STORY = '/?path=/story/pages-home--default';

const meta = preview.meta({
  title: 'Case Studies/Template',
  component: CaseStudyPage,
  parameters: { layout: 'fullscreen' },
  args: { study: SAMPLE_CASE_STUDY, workHref: HOME_STORY, topBar: <StoryNav active="work" className={CASE_STUDY_BAR} /> },
});

/** Placeholder case study: each section's text says what belongs there. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(canvas.getByRole('navigation', { name: 'On this page' })).toBeInTheDocument();
  },
});

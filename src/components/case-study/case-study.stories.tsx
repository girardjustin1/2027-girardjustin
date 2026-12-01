import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { NIMBUS_CASE_STUDY } from '@/content/case-studies/nimbus';
import { SAMPLE_CASE_STUDY } from '@/content/sample-case-study';

import { CaseStudyPage } from './case-study';

const meta = preview.meta({
  component: CaseStudyPage,
  parameters: { layout: 'fullscreen' },
  args: {
    study: SAMPLE_CASE_STUDY,
    // Back to the home page story inside Storybook.
    workHref: '/?path=/story/components-home-home-page--default',
  },
});

/** Placeholder case study: each section's text says what belongs there. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(canvas.getByRole('navigation', { name: 'On this page' })).toBeInTheDocument();
  },
});

/** Nimbus: design system + DAS and Performance Insights (draft; new numbers pending Justin's OK). */
export const Nimbus = meta.story({ args: { study: NIMBUS_CASE_STUDY } });

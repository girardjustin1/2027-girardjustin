import preview from '../../../.storybook/preview';

import { DAS_MOTION_TABS, DAS_ROUND_TABS, NIMBUS_CASE_STUDY } from '@/content/case-studies/nimbus';

import { CASE_STUDY_BAR, STORY_LINKS, StoryNav } from '@/components/site/story-nav';

import { CaseStudyPage } from './case-study';
import { LiveCarousel } from './live-carousel';

const meta = preview.meta({
  title: 'Scrolling Site (first build)/Case Studies/Nimbus',
  component: CaseStudyPage,
  parameters: { layout: 'fullscreen' },
  args: { study: NIMBUS_CASE_STUDY, workHref: STORY_LINKS.work, topBar: <StoryNav active="work" className={CASE_STUDY_BAR} /> },
});

/** Nimbus: design system + DAS and Performance Insights (draft; new numbers pending Justin's OK). */
export const CaseStudy = meta.story();

/** Carousel of live DAS rounds (ideation cycles). */
export const DasRoundsCarousel = meta.story({
  render: () => (
    <div className="mx-auto max-w-5xl p-10">
      <LiveCarousel slides={DAS_ROUND_TABS} />
    </div>
  ),
});

/** Carousel of the live animated SVG ad formats and DAS Studio previews. */
export const DasMotionCarousel = meta.story({
  render: () => (
    <div className="mx-auto max-w-5xl p-10">
      <LiveCarousel slides={DAS_MOTION_TABS} />
    </div>
  ),
});

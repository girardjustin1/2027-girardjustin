import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import {
  EP_JOURNEY_SLIDES,
  EVENTPIPE_PROCESS,
  EVENTPIPE_SPEED,
  EVENTPIPE_SYSTEM,
} from '@/content/case-studies/eventpipe';

import { CASE_STUDY_BAR, STORY_LINKS, StoryNav } from '@/components/site/story-nav';

import { CaseStudyPage } from './case-study';
import { LiveCarousel } from './live-carousel';

/**
 * EventPipe case study in three variations. Copy is from the GJ Copywriter Agent
 * (Profile and Team/eventpipe-case-study-copy-2026-12-01.md); pick one, or mix sections.
 */
const meta = preview.meta({
  title: 'Scrolling Site (first build)/Case Studies/EventPipe',
  component: CaseStudyPage,
  parameters: { layout: 'fullscreen' },
  args: { study: EVENTPIPE_SPEED, workHref: STORY_LINKS.work, topBar: <StoryNav active="work" className={CASE_STUDY_BAR} /> },
});

/** A · Speed-led: five timed requests, 43 minutes to about 24 hours. The copywriter's pick. */
export const ASpeedLed = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: /43 minutes/ })).toBeVisible();
    await expect(canvas.getByText('Full bar = 24 hours')).toBeVisible();
  },
});

/** B · System-led: foundations, components, journey, edge cases and requests across two Storybooks. */
export const BSystemLed = meta.story({ args: { study: EVENTPIPE_SYSTEM } });

/** C · Process-led: Labs, then Design Requests, then Approved, and what each team gets. */
export const CProcessLed = meta.story({ args: { study: EVENTPIPE_PROCESS } });

/** The guest journey carousel on its own: live Presto screens with sample data. */
export const JourneyCarousel = meta.story({
  render: () => (
    <div className="mx-auto max-w-5xl p-10">
      <LiveCarousel slides={EP_JOURNEY_SLIDES} />
    </div>
  ),
});

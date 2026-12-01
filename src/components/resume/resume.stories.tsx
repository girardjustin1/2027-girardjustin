import preview from '../../../.storybook/preview';

import {
  ExperienceItem,
  ExperienceTimeline,
  PublicationList,
  ResumeHeader,
  SectionLabel,
  SkillTags,
} from './resume';
import { SAMPLE_RESUME } from './sample-resume';

const meta = preview.meta({
  title: 'Resume/Parts',
  component: ResumeHeader,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-5xl p-6">
        <Story />
      </div>
    ),
  ],
});

export const Header = meta.story({
  args: {
    name: SAMPLE_RESUME.name,
    headline: SAMPLE_RESUME.headline,
    contact: SAMPLE_RESUME.contact,
    pdfHref: '#',
  },
});

export const HeaderWithoutPdf = meta.story({
  args: { ...Header.input.args, pdfHref: undefined },
});

export const SingleRole = meta.story({
  render: () => (
    <ol>
      <ExperienceItem role={SAMPLE_RESUME.experience[0]} last />
    </ol>
  ),
});

export const Timeline = meta.story({
  render: () => (
    <section className="flex flex-col gap-10">
      <SectionLabel>Experience</SectionLabel>
      <ExperienceTimeline roles={SAMPLE_RESUME.experience} />
    </section>
  ),
});

export const Publications = meta.story({
  render: () => (
    <section className="flex flex-col gap-6">
      <SectionLabel>Publications</SectionLabel>
      <PublicationList items={SAMPLE_RESUME.publications ?? []} />
    </section>
  ),
});

export const Skills = meta.story({
  render: () => (
    <section className="flex flex-col gap-6">
      <SectionLabel>Skills</SectionLabel>
      <SkillTags skills={SAMPLE_RESUME.skills ?? []} />
    </section>
  ),
});

import type { ResumeData } from './resume';

/**
 * PLACEHOLDER content for the resume template stories.
 * Not real work history: swap in real data from the master resume before publishing.
 */
export const SAMPLE_RESUME: ResumeData = {
  name: 'Justin Girard',
  headline: 'Product Designer',
  contact: ['hello@example.com', 'City, ST'],
  pdfHref: '#',
  experience: [
    {
      company: 'Company One',
      title: 'Senior Product Designer',
      start: 'Jan 2025',
      end: 'Present',
      location: 'Remote',
      bullets: [
        'Result-first bullet with the real number, then how it was done, kept to one sentence.',
        'Second bullet showing scope or scale: teams, screens, components or customers.',
        'Third bullet for a shipped feature and what it changed for users or the business.',
      ],
    },
    {
      company: 'Company Two',
      title: 'Product Designer',
      start: 'Mar 2022',
      end: 'Dec 2024',
      location: 'City, ST',
      bullets: [
        'Longer bullet to check wrapping: designed and shipped a multi-step flow that touched onboarding, settings and billing across web and mobile surfaces.',
        'Built and documented a component library used by every product squad.',
        'Partnered with engineering and product on research, prototypes and launch.',
      ],
    },
    {
      company: 'Company Three',
      title: 'UX/UI Designer',
      start: 'Jun 2019',
      end: 'Feb 2022',
      location: 'Hybrid',
      bullets: [
        'Redesigned the core dashboard and cut the steps to complete the main task.',
        'Ran usability tests with customers and turned findings into a prioritized roadmap.',
      ],
    },
  ],
  publications: [
    { title: 'Article title goes here', href: 'https://example.com/article-1', role: 'Author', outlet: 'Medium' },
    { title: 'Talk or case study title', href: 'https://example.com/article-2', role: 'Speaker', outlet: 'Event' },
  ],
  skills: [
    'Product Design',
    'Design Systems',
    'Figma',
    'Prototyping',
    'UX Research',
    'Interaction Design',
    'Front-end (React)',
    'AI-assisted Workflows',
  ],
};

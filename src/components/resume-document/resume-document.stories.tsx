import { Printer } from 'lucide-react';

import preview from '../../../.storybook/preview';

import { Button } from '@/components/ui/button';
import { SAMPLE_RESUME } from '@/components/resume/sample-resume';
import { JUSTIN_RESUME_PLAIN as JUSTIN_RESUME } from '@/content/justin-resume-sheets';

import { ResumeDocument, type DocContact } from './resume-document';

// Public links only. Phone and email stay out of the repo (it is public); add them at export time.
const JUSTIN_CONTACTS: DocContact[] = [
  { kind: 'link', label: 'girardjustin.com', href: 'https://www.girardjustin.com/' },
  { kind: 'link', label: 'linkedin.com/in/girardjustin', href: 'https://www.linkedin.com/in/girardjustin/' },
  { kind: 'location', label: 'Everett, MA' },
];

const meta = preview.meta({
  title: 'Shared Parts/Resume PDF (Letter)',
  component: ResumeDocument,
  parameters: { layout: 'fullscreen' },
  args: {
    data: JUSTIN_RESUME,
    contacts: JUSTIN_CONTACTS,
    accent: '#56637a',
    boldNumbers: true,
    skillsTitle: 'Skills & Tools',
  },
  argTypes: {
    accent: { control: 'color' },
  },
  decorators: [
    (Story) => (
      <div className="min-h-svh bg-neutral-200 px-4 py-10 print:bg-white print:p-0">
        <div className="mx-auto mb-6 flex w-[816px] max-w-full justify-end print:hidden">
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer data-icon="inline-start" />
            Print / Save as PDF
          </Button>
        </div>
        <Story />
      </div>
    ),
  ],
});

/** Justin's verified experience (Resume-Master/master-experience.md), auto-paginated. */
export const Default = meta.story();

export const WithoutBoldNumbers = meta.story({ args: { boldNumbers: false } });

export const Placeholder = meta.story({
  args: {
    data: {
      ...SAMPLE_RESUME,
      summary:
        'Placeholder summary: two or three sentences on who you are, what you do best and one proof point with a real number.',
      education: [
        { school: 'School Name', credential: 'Degree, Field of Study', location: 'City, ST', date: 'Year' },
      ],
    },
    contacts: [
      { kind: 'phone', label: '(555) 555-5555' },
      { kind: 'email', label: 'hello@example.com' },
      { kind: 'link', label: 'example.com' },
      { kind: 'location', label: 'City, ST' },
    ],
  },
});

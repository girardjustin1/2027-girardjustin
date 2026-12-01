import { Mail } from 'lucide-react';

import preview from '../../../.storybook/preview';

import { ResumePage } from './resume-page';
import { SAMPLE_RESUME } from './sample-resume';

const meta = preview.meta({
  title: 'Templates/Resume Page',
  component: ResumePage,
  parameters: { layout: 'fullscreen' },
  args: {
    data: SAMPLE_RESUME,
    brand: 'JG',
    nav: [
      { label: 'Work', href: '#work' },
      { label: 'About', href: '#about' },
      { label: 'Resume', href: '#resume', active: true },
    ],
    footerLinks: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
      { label: 'Email', href: 'mailto:hello@example.com', icon: <Mail /> },
    ],
    onToggleTheme: () => document.documentElement.classList.toggle('dark'),
  },
});

export const Default = meta.story();

export const WithoutPublications = meta.story({
  args: { data: { ...SAMPLE_RESUME, publications: [] } },
});

export const Mobile = meta.story({
  globals: { viewport: { value: 'mobile2', isRotated: false } },
});

import preview from '../../../.storybook/preview';

import { ResumePage } from './resume-page';
import { Toolkit } from '@/components/app-dock/toolkit';
import { JUSTIN_RESUME_PLAIN as JUSTIN_RESUME } from '@/content/justin-resume-sheets';

import { SAMPLE_RESUME } from './sample-resume';

const meta = preview.meta({
  title: 'Scrolling Site (first build)/Resume',
  component: ResumePage,
  parameters: { layout: 'fullscreen' },
  args: {
    data: JUSTIN_RESUME,
    tools: <Toolkit />,
    brand: 'JG',
    nav: [
      { label: 'Work', href: '#work' },
      { label: 'About', href: '#about' },
      { label: 'Resume', href: '#resume', active: true },
    ],
    footerLinks: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/girardjustin/' },
    ],
    onToggleTheme: () => document.documentElement.classList.toggle('dark'),
  },
});

export const Default = meta.story();

export const Placeholder = meta.story({ args: { data: SAMPLE_RESUME, tools: undefined } });

export const WithoutTools = meta.story({ args: { tools: undefined } });

export const Mobile = meta.story({
  globals: { viewport: { value: 'mobile2', isRotated: false } },
});

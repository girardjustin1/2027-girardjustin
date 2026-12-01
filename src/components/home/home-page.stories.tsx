import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { PROJECTS } from '@/content/projects';

import { HomePage } from './home-page';

const CASE_STUDY_STORY = '/?path=/story/components-case-study--default';

const meta = preview.meta({
  component: HomePage,
  parameters: { layout: 'fullscreen' },
  args: {
    name: 'Justin Girard',
    // DRAFT statement (built from master-profile positioning); final copy pending Justin + Walter.
    statement: 'Justin Girard is a product designer who builds design systems in code.',
    currently: (
      <>
        Design systems @ TenFore Golf, EventPipe and Nimbus
        <br />
        in Greater Boston
      </>
    ),
    previously: (
      <>
        Principal designer @ Pawlicy Advisor, art director @ Barstool Sports, product designer @
        DraftKings, and more.
      </>
    ),
    // First card opens the case study template so the flow can be clicked through.
    projects: PROJECTS.map((p, i) => (i === 0 ? { ...p, href: CASE_STUDY_STORY } : p)),
    nav: [
      { label: 'Work', href: '#', active: true },
      { label: 'About', href: '#about' },
      { label: 'Resume', href: '#resume' },
    ],
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/girardjustin/' },
      { label: 'GitHub', href: 'https://github.com/girardjustin1' },
    ],
    onToggleTheme: () => document.documentElement.classList.toggle('dark'),
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(canvas.getByRole('link', { name: /Nimbus/ })).toHaveAttribute('href', CASE_STUDY_STORY);
  },
});

import { Mail } from 'lucide-react';

import preview from '../../../.storybook/preview';

import { SiteFooter, SiteNav } from './site-shell';

const meta = preview.meta({
  title: 'Sections/Site Shell',
  component: SiteNav,
  parameters: { layout: 'fullscreen' },
});

export const Nav = meta.story({
  args: {
    brand: 'JG',
    links: [
      { label: 'Work', href: '#work' },
      { label: 'About', href: '#about' },
      { label: 'Resume', href: '#resume', active: true },
    ],
    onToggleTheme: () => document.documentElement.classList.toggle('dark'),
  },
});

export const Footer = meta.story({
  render: () => (
    <SiteFooter
      note="© 2027 Justin Girard"
      links={[
        { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
        { label: 'Email', href: 'mailto:hello@example.com', icon: <Mail /> },
      ]}
    />
  ),
});

import { Mail } from 'lucide-react';
import { expect, userEvent, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { SiteFooter, SiteNav } from './site-shell';

const meta = preview.meta({
  title: 'Shared Parts/Site Shell',
  component: SiteNav,
  parameters: { layout: 'fullscreen' },
  args: {
    brand: 'JG',
    brandName: 'Justin Girard',
    links: [
      { label: 'Work', href: '#work' },
      { label: 'About', href: '#about', active: true },
      { label: 'Resume', href: '#resume' },
    ],
    onToggleTheme: () => document.documentElement.classList.toggle('dark'),
  },
});

/** The global nav. Hover or tab to "JG" and it decodes into the full name. */
export const Nav = meta.story({
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await expect(brand).toHaveTextContent('JG');
    await expect(canvas.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
  },
});

/** Hovering the initials: they scramble, then resolve into the name, like the home headline. */
export const NavBrandHovered = meta.story({
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await userEvent.hover(brand);
    await waitFor(() => expect(brand).toHaveTextContent('Justin Girard'), { timeout: 3000 });
  },
});

/** Leaving the brand folds the name back into the initials. */
export const NavBrandFoldsBack = meta.story({
  play: async ({ canvas }) => {
    const brand = canvas.getByRole('link', { name: 'Justin Girard' });
    await userEvent.hover(brand);
    await waitFor(() => expect(brand).toHaveTextContent('Justin Girard'), { timeout: 3000 });
    await userEvent.unhover(brand);
    await waitFor(() => expect(brand).toHaveTextContent(/^JG$/), { timeout: 3000 });
  },
});

/** The bar at phone width (390px). Hover does not exist on touch, so the initials stay. */
export const NavOnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full border-x border-border">
        <Story />
      </div>
    ),
  ],
});

/** Plain brand without a name to reveal (any node works as the brand). */
export const NavPlainBrand = meta.story({ args: { brandName: undefined } });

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

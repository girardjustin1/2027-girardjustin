import { expect, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING } from '@/content/landing';

import { BookingFooter } from './booking-footer';

/**
 * The dark close of the page: a heading, one sentence and Justin's Cal.com booking calendar (the
 * same booking page girardjustin.com embeds), his email address as the call to action with his
 * profiles under it, then the footer line and links. The calendar loads from cal.com when the
 * section comes near the window.
 */
const meta = preview.meta({
  title: 'Landing Page/Booking Footer',
  component: BookingFooter,
  parameters: { layout: 'fullscreen' },
  args: LANDING.booking,
  decorators: [
    (Story) => (
      <div className="dark min-h-svh bg-background font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** The calendar frame points at his booking page; under it, his email is the call to action, with four profiles. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Have a role in mind?' })).toBeVisible();
    await waitFor(() => expect(canvas.getByTitle('Booking calendar for a call with Justin Girard')).toHaveAttribute('src', expect.stringContaining('cal.com/girardjustin/30min')));
    // The email is written out and opens a new message; there is no separate calendar button.
    await expect(canvas.getByRole('link', { name: 'hello@girardjustin.com' })).toHaveAttribute('href', 'mailto:hello@girardjustin.com');
    await expect(canvas.queryByRole('link', { name: 'Open the calendar' })).toBeNull();
    const elsewhere = within(canvas.getByRole('list', { name: 'Elsewhere' }));
    const profiles = elsewhere.getAllByRole('link');
    await expect(profiles.map((link) => link.textContent)).toEqual(['LinkedIn', 'Instagram', 'X', 'GitHub']);
    await expect(profiles.map((link) => link.getAttribute('href'))).toEqual([
      'https://www.linkedin.com/in/girardjustin/',
      'https://www.instagram.com/girardjustin',
      'https://x.com/girardjustin',
      'https://github.com/girardjustin1',
    ]);
    for (const link of profiles) await expect(link).toHaveAttribute('target', '_blank');
  },
});

/** Without an email or profiles, the calendar is followed by the footer line alone. */
export const CalendarOnly = meta.story({
  args: { email: undefined, socials: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('link', { name: /@/ })).toBeNull();
    await expect(canvas.queryByRole('list', { name: 'Elsewhere' })).toBeNull();
  },
});

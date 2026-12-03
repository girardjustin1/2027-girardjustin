import { expect, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING } from '@/content/landing';

import { BookingFooter } from './booking-footer';

/**
 * The dark close of the page: a heading, one sentence and Justin's Cal.com booking calendar (the
 * same booking page girardjustin.com embeds), then the footer line and links. The calendar loads
 * from cal.com when the section comes near the window.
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

/** The calendar frame points at his booking page, and a plain link opens the same page. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Have a role in mind?' })).toBeVisible();
    await waitFor(() => expect(canvas.getByTitle('Booking calendar for a call with Justin Girard')).toHaveAttribute('src', expect.stringContaining('cal.com/girardjustin/30min')));
    await expect(canvas.getByRole('link', { name: 'Open the calendar' })).toHaveAttribute('href', 'https://cal.com/girardjustin/30min');
  },
});

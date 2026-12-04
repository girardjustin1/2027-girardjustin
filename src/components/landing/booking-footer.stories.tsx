import { expect, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LANDING } from '@/content/landing';

import { BookingFooter } from './booking-footer';

/**
 * The dark close of the page, and its foot: a heading, one sentence and Justin's Cal.com booking
 * calendar (the same booking page girardjustin.com embeds), then his email address in very large
 * type and round buttons to his profiles. The calendar loads from cal.com when the section comes
 * near the window. Layout reference for the email and buttons: outcrowd.io's footer.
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

/** The calendar frame points at his booking page; under it, his email in very large type and four round buttons. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('heading', { name: 'Have a role in mind?' })).toBeVisible();
    await waitFor(() => expect(canvas.getByTitle('Booking calendar for a call with Justin Girard')).toHaveAttribute('src', expect.stringContaining('cal.com/girardjustin/30min')));
    // His avatar stands above the email, turned white for the dark ground, in the middle of the page.
    const mark = canvasElement.querySelector<HTMLElement>('[data-footer-mark]')!;
    await waitFor(() => expect(mark.querySelector('canvas')).not.toBeNull());
    await expect(getComputedStyle(mark.firstElementChild!).filter).toBe('invert(1)');
    const middle = mark.getBoundingClientRect().left + mark.getBoundingClientRect().width / 2;
    const page = canvasElement.getBoundingClientRect();
    await expect(Math.abs(middle - (page.left + page.width / 2))).toBeLessThan(2);
    // The email is written out, large, on one line, and opens a new message.
    const email = canvas.getByRole('link', { name: 'hello@girardjustin.com' });
    await expect(email).toHaveAttribute('href', 'mailto:hello@girardjustin.com');
    await expect(parseFloat(getComputedStyle(email).fontSize)).toBeGreaterThan(56);
    await expect(email.getBoundingClientRect().width).toBeLessThanOrEqual(canvasElement.getBoundingClientRect().width);
    await expect(mark.getBoundingClientRect().bottom).toBeLessThanOrEqual(email.getBoundingClientRect().top + 1);
    // Four profiles, each a round button named for its service, with the service's mark inside.
    const profiles = within(canvas.getByRole('list', { name: 'Elsewhere' })).getAllByRole('link');
    await expect(profiles.map((link) => link.getAttribute('aria-label'))).toEqual(['LinkedIn', 'Instagram', 'X', 'GitHub']);
    await expect(profiles.map((link) => link.getAttribute('href'))).toEqual([
      'https://www.linkedin.com/in/girardjustin/',
      'https://www.instagram.com/girardjustin',
      'https://x.com/girardjustin',
      'https://github.com/girardjustin1',
    ]);
    for (const link of profiles) {
      const box = link.getBoundingClientRect();
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link.querySelector('svg path')).not.toBeNull();
      await expect(box.width).toBeGreaterThanOrEqual(64);
      await expect(Math.abs(box.width - box.height)).toBeLessThan(1);
      await expect(parseFloat(getComputedStyle(link).borderTopLeftRadius)).toBeGreaterThanOrEqual(box.width / 2);
    }
    // Nothing follows: no footer line, no other links.
    await expect(canvas.queryByRole('link', { name: 'Open the calendar' })).toBeNull();
    await expect(canvas.queryByRole('link', { name: 'Work' })).toBeNull();
    await expect(canvas.queryByRole('link', { name: 'Resume' })).toBeNull();
    await expect(canvas.queryByText(/product designer in the Boston area/)).toBeNull();
  },
});

/**
 * The calendar's frame would swallow the wheel and stop a page that is scrolling past, so it takes
 * the pointer only once the pointer has really moved over it, and gives it back when the pointer leaves.
 */
export const CalendarLetsThePageScroll = meta.story({
  play: async ({ canvas }) => {
    const frame = await canvas.findByTitle('Booking calendar for a call with Justin Girard');
    const box = frame.parentElement!;
    const at = box.getBoundingClientRect();
    const move = (dx: number) => box.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse', clientX: at.left + 200 + dx, clientY: at.top + 200 }));
    // Untouched, the pointer passes through it to the page.
    await expect(getComputedStyle(frame).pointerEvents).toBe('none');
    // A pointer that turns up over it without moving (the page scrolled under it) changes nothing.
    move(0);
    move(0);
    await expect(getComputedStyle(frame).pointerEvents).toBe('none');
    // Moved over it: the calendar can be used.
    move(12);
    await waitFor(() => expect(getComputedStyle(frame).pointerEvents).toBe('auto'));
    // And it lets go when the pointer leaves it.
    frame.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse' }));
    await waitFor(() => expect(getComputedStyle(frame).pointerEvents).toBe('none'));
  },
});

/** Without an email or profiles, the calendar ends the page. */
export const CalendarOnly = meta.story({
  args: { mark: undefined, email: undefined, socials: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('link', { name: /@/ })).toBeNull();
    await expect(canvas.queryByRole('list', { name: 'Elsewhere' })).toBeNull();
  },
});

/** A profile without a mark shows the first letter of its name instead. */
export const ProfileWithoutAMark = meta.story({
  args: { socials: [{ label: 'Dribbble', href: 'https://dribbble.com/' }] },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Dribbble' });
    await expect(link).toHaveTextContent('D');
    await expect(link.querySelector('svg')).toBeNull();
  },
});

/** Phone width (390px): the address still sits on one line, sized to the width. */
export const OnPhone = meta.story({
  decorators: [
    (Story) => (
      <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const email = canvas.getByRole('link', { name: 'hello@girardjustin.com' });
    await waitFor(() => expect(email.getBoundingClientRect().width).toBeGreaterThan(0));
    await expect(email.getBoundingClientRect().width).toBeLessThanOrEqual(390);
  },
});

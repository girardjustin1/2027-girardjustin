import { expect, fn, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { AVATAR } from '@/content/landing';

import { AvatarCrew } from './avatar-crew';

/**
 * Five avatars in a row: Justin's in the middle, there from the start, and four friends who pop out
 * from behind it, two to each side, each a different shape and colour in the same flat style. On
 * the site the four are picked afresh on every visit. Used above the About page's headline.
 */
const meta = preview.meta({
  title: 'Landing Page/Avatar Crew',
  component: AvatarCrew,
  parameters: { layout: 'centered' },
  args: {
    lead: AVATAR,
    // Fixed here, so the story looks the same each time.
    friends: [
      { type: 'star', color: '#21bd78' },
      { type: 'blob', color: '#ffc83d' },
      { type: 'drop', color: '#8b7bff' },
      { type: 'cloud', color: '#ff6b4a' },
    ],
  },
  decorators: [
    (Story) => (
      <div className="w-[min(92vw,720px)] bg-background py-16 font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** The lead and its four friends, once they have popped out. One picture, with one name, for a screen reader. */
export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    const crew = canvas.getByRole('img', { name: /four friends/ });
    await expect(crew.querySelectorAll('canvas')).toHaveLength(5);
    const friends = [...canvasElement.querySelectorAll<HTMLElement>('[data-crew-friend]')];
    await expect(friends).toHaveLength(4);
    // They come out from behind the lead, one after another, to full size.
    await waitFor(() => expect(crew).toHaveAttribute('data-out'), { timeout: 2000 });
    await waitFor(() => expect(friends.every((friend) => getComputedStyle(friend).opacity === '1' && getComputedStyle(friend).scale === '1')).toBe(true), { timeout: 4000 });
    // Two stand on each side of the lead.
    const middle = (el: Element) => {
      const box = el.getBoundingClientRect();
      return box.left + box.width / 2;
    };
    const lead = crew.querySelectorAll('canvas')[2];
    await waitFor(
      () => {
        expect(friends.filter((friend) => middle(friend) < middle(lead))).toHaveLength(2);
        expect(friends.filter((friend) => middle(friend) > middle(lead))).toHaveLength(2);
      },
      { timeout: 3000 },
    );
  },
});

/** With no friends given, four are picked at random: a shape and a colour each, no two alike. */
export const PickedAtRandom = meta.story({
  args: { friends: undefined },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-crew-friend]')).toHaveLength(4), { timeout: 3000 });
    await expect(canvasElement.querySelectorAll('canvas')).toHaveLength(5);
  },
});

/**
 * Cheered: all five jump, the lead first and then outwards, each going higher than its everyday hop,
 * and then they are back in their places. (On the About page the cheer comes from the word "team" in
 * the headline.) The crew also says who the four are, so their colours can be used elsewhere.
 */
export const Cheered = meta.story({
  args: { cheer: 1, onCrew: fn() },
  play: async ({ canvas, canvasElement, args }) => {
    const crew = canvas.getByRole('img', { name: /four friends/ });
    await expect(args.onCrew).toHaveBeenCalledWith(args.friends);
    await waitFor(() => expect(crew).toHaveAttribute('data-leaping'), { timeout: 2000 });
    const friends = [...canvasElement.querySelectorAll<HTMLElement>('[data-crew-friend]')];
    await expect(friends.every((friend) => getComputedStyle(friend).animationName === 'leap')).toBe(true);
    // The lead leaves the ground first, the outermost last.
    const delay = (el: Element) => parseFloat(getComputedStyle(el).animationDelay);
    const lead = crew.querySelectorAll('canvas')[2].parentElement!;
    await expect(delay(lead)).toBeLessThan(delay(friends[1]));
    await expect(delay(friends[1])).toBeLessThan(delay(friends[2]));
    await expect(delay(friends[2])).toBeLessThan(delay(friends[0]));
    await expect(delay(friends[0])).toBeLessThan(delay(friends[3]));
    // And it is over: they stand where they stood.
    await waitFor(() => expect(crew).not.toHaveAttribute('data-leaping'), { timeout: 5000 });
    await expect(friends.every((friend) => getComputedStyle(friend).animationName === 'none')).toBe(true);
  },
});

import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { checkTake, type RehearsalCard } from './rehearsal';
import { TakeChecksView } from './take-recorder';

/**
 * The instant checks on one spoken answer: length against the target, words a minute, filler words, whether the
 * first sentence makes a point, the card's terms and the never-say list. The take here is a made-up placeholder.
 */
const CARD: RehearsalCard = { id: 'sample', question: 'Placeholder question', terms: ['placeholder system', 'trade-off'] };
const LOOSE = 'So, um, basically I think it went well. We secured the placeholder system and it was, like, fine.';
const TIGHT = 'I cut the placeholder review from weeks to days. I chose the trade-off of fewer screens so the team could ship the placeholder system first.';

const meta = preview.meta({
  component: TakeChecksView,
  parameters: { layout: 'padded' },
});

/** A loose take: a run-up opening, fillers and a never-say phrase. */
export const Loose = meta.story({
  args: { transcript: LOOSE, checks: checkTake(LOOSE, 28, 20, CARD, [{ pattern: '\\bsecured\\b', why: 'Placeholder rule' }]) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Opens with a run-up')).toBeVisible();
    await expect(canvas.getByText(/Never say “secured”/)).toBeVisible();
    await expect(canvas.getByText(/8 s over/)).toBeVisible();
  },
});

/** A tight take: a point first, in time, with both terms. */
export const Tight = meta.story({
  args: { transcript: TIGHT, checks: checkTake(TIGHT, 11, 20, CARD) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Opens with a point')).toBeVisible();
    await expect(canvas.getByText('Terms 2 of 2')).toBeVisible();
  },
});

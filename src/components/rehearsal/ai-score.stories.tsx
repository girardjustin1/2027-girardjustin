import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { checkTake, type AiResult, type Take } from './rehearsal';
import { AiResultView, CardTrack } from './ai-score';

/**
 * The AI scorer's verdict on one spoken answer, and a card's score history. Every verdict and take here is a made-up
 * placeholder: the real ones stay on Justin's machine, in his local resume tool.
 */
const AI: AiResult = {
  scores: { clarity: 7, specificity: 5, structure: 8, seniority: 6, length: 9 },
  overall: 7,
  strengths: ['Placeholder: opens with the result.'],
  cut: ['Placeholder: "basically"'],
  missing: ['Placeholder: the trade-off.'],
  factRisks: ['Placeholder: a figure that is not in the story.'],
  rewrite: 'Placeholder rewrite: the point, the proof, the trade-off and the lesson, in his own words.',
  nextFocus: 'Placeholder: name the trade-off.',
  trend: 'Placeholder: up one from the last take.',
};

const take = (overall: number, date: string): Take => ({
  cardId: 'sample',
  interview: 'General',
  date,
  mode: '20s',
  seconds: 20,
  transcript: 'Placeholder transcript.',
  checks: checkTake('Placeholder transcript.', 20, 20, { id: 'sample', question: 'Placeholder' }),
  ai: { ...AI, overall, scores: { clarity: overall, specificity: overall, structure: overall, seniority: overall, length: overall } },
});

const meta = preview.meta({ component: AiResultView, parameters: { layout: 'padded' }, args: { ai: AI } });

/** A verdict: the overall score and the five, fact risks in red, keep, cut, missing, the rewrite, the next focus and the trend. */
export const Verdict = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Overall 7 out of 10')).toBeVisible();
    await expect(canvas.getByText('Fact risks')).toBeVisible();
    await expect(canvas.getByText(/Placeholder rewrite/)).toBeVisible();
  },
});

/** A clean verdict has no fact-risk box. */
export const NoFactRisks = meta.story({
  args: { ai: { ...AI, factRisks: [] } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText('Fact risks')).toBeNull();
  },
});

/** A card's history: practised, last and best, a sparkline of the overall score, and the five scores per take. */
export const History = meta.story({
  render: () => <CardTrack takes={[take(4, '2026-01-02T10:00'), take(6, '2026-01-03T10:00'), take(8, '2026-01-04T10:00')]} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Overall score by take: 4, 6, 8' })).toBeVisible();
    await expect(canvas.getByText('Best')).toBeVisible();
  },
});

/** Before any take. */
export const NotPractised = meta.story({
  render: () => <CardTrack takes={[]} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Not practised yet/)).toBeVisible();
  },
});

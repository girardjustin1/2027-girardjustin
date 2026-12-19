import { expect, fn } from 'storybook/test';

import preview from '../../../.storybook/preview';

import type { RehearsalCard, RehearsalStory, ScoreEntry } from './rehearsal';
import { RehearsalDeck } from './rehearsal-deck';

/**
 * Interview flash cards for rehearsing answers out loud: the question on the front; outlines, the proof story, terms,
 * follow-ups and the trap on the back; a timer and five self-scores. Every card here is a made-up placeholder: the
 * real deck stays on Justin's machine and is shown only in his local resume tool (#/resume/tool/rehearse).
 */

const STORIES: RehearsalStory[] = [
  {
    id: 'sample-story',
    title: 'Sample story: a launch that slipped',
    situation: 'Placeholder: a team ships a feature two weeks late.',
    myRole: 'Placeholder: the designer on a team of four.',
    decision: 'Placeholder: cut scope to the one flow that mattered.',
    tradeoff: 'Placeholder: two secondary screens waited a release.',
    outcome: 'Placeholder: the main flow shipped on the new date.',
    learned: 'Placeholder: agree the smallest useful scope first.',
    themes: ['prioritisation', 'collaboration'],
  },
];

const CARDS: RehearsalCard[] = [
  {
    id: 'sample-1',
    ref: 'Q1',
    round: ['hiring-manager'],
    question: 'Placeholder question: tell me about a time you changed a plan halfway through.',
    tests: 'judgement under change',
    priority: true,
    storyId: 'sample-story',
    short: ['Placeholder point', 'Placeholder proof'],
    long: ['Placeholder point', 'Placeholder proof', 'Placeholder trade-off', 'Placeholder result', 'Placeholder lesson'],
    terms: ['scope', 'trade-off'],
    followUps: ['Placeholder follow-up: what would you do differently?'],
    trap: 'Placeholder trap: blaming the team.',
    market: { signal: 'high', evidence: 'placeholder' },
    status: 'ready',
  },
  {
    id: 'sample-2',
    ref: 'Q2',
    round: ['recruiter'],
    question: 'Placeholder question: why this role?',
    short: ['Placeholder point'],
    status: 'needs-input',
    needs: ['[NEEDS INPUT] placeholder detail'],
  },
  {
    id: 'sample-3',
    ref: 'Q3',
    round: ['exec'],
    question: 'Placeholder landmine: a question with a tempting overclaim.',
    landmine: true,
    trap: 'Placeholder trap: claiming a result that is not on record.',
    private: true,
    status: 'draft',
  },
  { id: 'sample-term', kind: 'glossary', question: 'Placeholder term', short: ['Placeholder meaning in one line.'], status: 'ready' },
];

const SCORES: ScoreEntry[] = [
  { cardId: 'sample-1', date: '2026-01-02T10:00', mode: '20s', seconds: 24, scores: { clarity: 8, specificity: 8, structure: 8, seniority: 8, length: 7 }, note: '' },
];

const meta = preview.meta({
  component: RehearsalDeck,
  parameters: { layout: 'padded' },
  args: { cards: CARDS, stories: STORIES, scores: SCORES, onScore: fn() },
});

/** All questions, weakest first: the unpractised ones come before the card already scored 8. The term card waits for the terms quiz. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Card 1 of 3/)).toBeVisible();
    // sample-1 has a good score already, so it is not first.
    await expect(canvas.queryByText(/tell me about a time you changed a plan/)).toBeNull();
  },
});

/** The back of a card: outlines, the proof story, terms, follow-ups and the trap. Then a self-score is saved. */
export const FlipAndScore = meta.story({
  args: { scores: [], initialFilters: { priorityOnly: true } },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show the answer' }));
    await expect(canvas.getByText('20 seconds')).toBeVisible();
    await expect(canvas.getByText(/Proof: Sample story/)).toBeVisible();
    await expect(canvas.getByText(/blaming the team/)).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Save score' }));
    await expect(args.onScore).toHaveBeenCalledOnce();
    await expect(await canvas.findByText(/Saved: average 5.0/)).toBeVisible();
  },
});

/** A card that still needs Justin's input carries a banner saying what is missing. */
export const NeedsInput = meta.story({
  args: { initialFilters: { status: 'needs-input' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Still needs your input/)).toBeVisible();
  },
});

/** Gotcha mode: landmines only. A private card shows its lock. */
export const Gotcha = meta.story({
  args: { initialMode: 'gotcha' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/Card 1 of 1/)).toBeVisible();
    await expect(canvas.getByText('Private')).toBeVisible();
  },
});

/** The terms quiz: glossary cards only. */
export const TermsQuiz = meta.story({
  args: { initialMode: 'terms' },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Placeholder term')).toBeVisible();
  },
});

/** Without a save handler there is no score panel: the timer and the cards only. */
export const ReadOnly = meta.story({
  args: { onScore: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('region', { name: 'Score yourself' })).toBeNull();
  },
});

/** A deep link opens its own card first, shows its id and offers its link. */
export const DeepLink = meta.story({
  args: { focusId: 'sample-1', linkFor: (id: string) => `https://example.com/#/rehearse/${id}`, onCardChange: fn() },
  play: async ({ canvas, args }) => {
    await expect(canvas.getByText(/tell me about a time you changed a plan/)).toBeVisible();
    await expect(canvas.getByText('sample-1')).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Copy link' })).toBeVisible();
    await expect(args.onCardChange).toHaveBeenCalledWith('sample-1');
  },
});

/** With a transcriber the card offers to record the answer. (Recording itself needs a microphone, so it isn't run here.) */
export const WithRecording = meta.story({
  args: { transcribe: fn(), onTake: fn(), mirrorTerms: ['placeholder term one', 'placeholder term two'] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: /Record your answer/ })).toBeVisible();
    await expect(canvas.getByText("The posting's words to mirror:")).toBeVisible();
  },
});

/** With AI scoring the self-score sliders go, and the card shows its score history instead. */
export const AiScoring = meta.story({
  args: { transcribe: fn(), onTake: fn(), scoreTake: fn(), takes: [] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('region', { name: 'Score yourself' })).toBeNull();
    await expect(canvas.getByRole('region', { name: 'Your scores on this card' })).toBeVisible();
  },
});

/** An empty deck says who fills it. */
export const Empty = meta.story({
  args: { cards: [], stories: [], scores: [] },
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/The deck is empty/)).toBeVisible();
  },
});

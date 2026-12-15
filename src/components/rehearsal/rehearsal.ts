/**
 * Interview rehearsal flash cards (Dec 15 2026; spec: Profile and Team/Interview Prep/rehearsal-tool-spec.md, outside
 * this repo). The shapes the GJ Interview Prep Agent writes, and the rules for which card comes up next. Pure: no
 * fetching, no content. The cards themselves live in Justin's workspace and reach the page through the dev server only.
 */

export type RehearsalStory = {
  id: string;
  title: string;
  situation?: string;
  myRole?: string;
  decision?: string;
  tradeoff?: string;
  outcome?: string;
  learned?: string;
  themes?: string[];
  private?: boolean;
  needs?: string[];
};

export type CardStatus = 'needs-input' | 'draft' | 'ready';

export type RehearsalCard = {
  id: string;
  /** Handbook reference ("V1 Q145"). */
  ref?: string;
  round?: string[];
  question: string;
  /** What the question tests. */
  tests?: string;
  market?: { signal?: string; evidence?: string };
  priority?: boolean;
  storyId?: string;
  /** The 20-second answer, as points. */
  short?: string[];
  /** The 60–90-second answer, as points. */
  long?: string[];
  terms?: string[];
  followUps?: string[];
  trap?: string;
  landmine?: boolean;
  /** A glossary card (terms quiz): the question is the term, `long` or `short` the meaning. */
  kind?: string;
  private?: boolean;
  status?: CardStatus | string;
  needs?: string[];
  /** On a company card: the deck card it stands in for. */
  baseId?: string;
  /** Set when the card comes from an application folder. */
  company?: string;
};

export type RehearsalDeckData = { version?: number; updated?: string; stories?: RehearsalStory[]; cards?: RehearsalCard[] };

export const SCORE_KEYS = ['clarity', 'specificity', 'structure', 'seniority', 'length'] as const;
export type ScoreKey = (typeof SCORE_KEYS)[number];

export type ScoreEntry = {
  cardId: string;
  /** Local time, YYYY-MM-DDTHH:MM. */
  date: string;
  mode: '20s' | '90s';
  seconds: number;
  scores: Record<ScoreKey, number>;
  note?: string;
};

/** The ways to practise (the Prep Agent's Phase 8). */
export const MODES = [
  { id: 'all', label: 'All cards' },
  { id: 'round', label: 'By round' },
  { id: 'gotcha', label: 'Gotcha' },
  { id: 'terms', label: 'Terms quiz' },
  { id: 'theme', label: 'By theme' },
] as const;
export type Mode = (typeof MODES)[number]['id'];

export const ROUNDS = ['recruiter', 'hiring-manager', 'portfolio', 'whiteboard', 'cross-functional', 'exec', 'ai'] as const;

export const isGlossary = (card: RehearsalCard) => card.kind === 'glossary' || card.kind === 'term';

/** Company cards over the deck: one with a baseId replaces that deck card; the rest are added. */
export function mergeCompanyCards(deck: RehearsalCard[], company: RehearsalCard[]): RehearsalCard[] {
  const replaced = new Map(company.filter((card) => card.baseId).map((card) => [card.baseId!, card]));
  return [...deck.map((card) => replaced.get(card.id) ?? card), ...company.filter((card) => !card.baseId || !deck.some((base) => base.id === card.baseId))];
}

/** Reads a deck file, keeping only cards and stories it can show. */
export function readDeck(value: unknown): { stories: RehearsalStory[]; cards: RehearsalCard[]; updated?: string } {
  const data = (value && typeof value === 'object' ? value : {}) as RehearsalDeckData;
  const cards = Array.isArray(data.cards) ? data.cards.filter((card) => card && typeof card.id === 'string' && typeof card.question === 'string') : [];
  const stories = Array.isArray(data.stories) ? data.stories.filter((story) => story && typeof story.id === 'string') : [];
  return { stories, cards, updated: data.updated };
}

export const average = (entry: Pick<ScoreEntry, 'scores'>) => SCORE_KEYS.reduce((sum, key) => sum + (Number(entry.scores[key]) || 0), 0) / SCORE_KEYS.length;

/** How a card has gone so far: its practice count, latest average and when it was last practised. */
export function historyOf(cardId: string, scores: ScoreEntry[]) {
  const mine = scores.filter((entry) => entry.cardId === cardId).sort((a, b) => a.date.localeCompare(b.date));
  const last = mine.at(-1);
  return { count: mine.length, last, lastAverage: last ? average(last) : null };
}

const DAY = 24 * 60 * 60 * 1000;
/**
 * How much a card needs practice, higher first: never practised comes first, then a low latest average, then a long
 * time since the last go. Priority cards get a lift.
 */
export function need(card: RehearsalCard, scores: ScoreEntry[], now = Date.now()) {
  const { last, lastAverage } = historyOf(card.id, scores);
  const lift = card.priority ? 2 : 0;
  if (!last || lastAverage == null) return 100 + lift;
  const days = Math.max(0, (now - new Date(last.date).getTime()) / DAY);
  return (10 - lastAverage) * 6 + Math.min(days, 14) * 2 + lift;
}

export type Filters = { round: string | null; theme: string | null; status: string | null; company: string | null; priorityOnly: boolean };
export const NO_FILTERS: Filters = { round: null, theme: null, status: null, company: null, priorityOnly: false };

/** The cards a mode and filters leave, weakest first. */
export function queue(cards: RehearsalCard[], stories: RehearsalStory[], scores: ScoreEntry[], mode: Mode, filters: Filters, now = Date.now()) {
  const themesOf = (card: RehearsalCard) => stories.find((story) => story.id === card.storyId)?.themes ?? [];
  return cards
    .filter((card) => (mode === 'terms' ? isGlossary(card) : !isGlossary(card) || mode === 'all'))
    .filter((card) => mode !== 'gotcha' || card.landmine)
    .filter((card) => !filters.round || (card.round ?? []).includes(filters.round))
    .filter((card) => !filters.theme || themesOf(card).includes(filters.theme))
    .filter((card) => !filters.status || (card.status ?? 'draft') === filters.status)
    .filter((card) => !filters.company || card.company === filters.company)
    .filter((card) => !filters.priorityOnly || card.priority)
    .map((card) => ({ card, need: need(card, scores, now) }))
    .sort((a, b) => b.need - a.need || a.card.id.localeCompare(b.card.id))
    .map((row) => row.card);
}

/** The local time as the scores file keeps it. */
export function localStamp(date = new Date()) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** "[NEEDS INPUT]" or "[NEEDS NUMBER]" anywhere on a card: it can't be answered as written yet. */
export const needsInput = (card: RehearsalCard) =>
  card.status === 'needs-input' || (card.needs?.length ?? 0) > 0 || [card.question, ...(card.short ?? []), ...(card.long ?? [])].some((text) => /\[NEEDS (INPUT|NUMBER)\]/.test(text ?? ''));

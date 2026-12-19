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
  /** question | gotcha | askThem | pitch | term (a glossary card: the question is the term, `short` or `long` the meaning). */
  kind?: string;
  /** A behavioral question, and its category (conflict, failure, influence, ambiguity, prioritization…). */
  behavioral?: boolean;
  category?: string;
  /** Words this card must not be answered with, beyond the deck's own list. */
  neverSay?: NeverSay[];
  private?: boolean;
  status?: CardStatus | string;
  needs?: string[];
  /** Why this answer works (the Prep Agent's note). */
  note?: string;
  /** On a company card: the deck card it stands in for. */
  baseId?: string;
  /** Set when the card comes from an application folder. */
  company?: string;
};

/** A phrase never to say (a regular expression, case ignored) and why. */
export type NeverSay = { pattern: string; why?: string };

export type RehearsalDeckData = { version?: number; updated?: string; stories?: RehearsalStory[]; cards?: RehearsalCard[]; neverSay?: NeverSay[]; fillers?: string[] };

/** What the instant checks found in one spoken answer (no AI, no network). */
export type TakeChecks = {
  seconds: number;
  target: number;
  words: number;
  wpm: number;
  fillers: { word: string; count: number }[];
  firstSentence: string;
  opensWithPoint: boolean;
  termsUsed: string[];
  termsMissed: string[];
  neverSay: { said: string; why?: string }[];
};

/** What a take can be flagged for, so the agents pick it up (v3). */
export const FLAG_TYPES = [
  { id: 'new-fact', label: 'New fact' },
  { id: 'wording', label: 'Wording' },
  { id: 'correction', label: 'Correction' },
  { id: 'gap', label: 'Gap' },
] as const;
export type FlagType = (typeof FLAG_TYPES)[number]['id'];
export type TakeFlag = { type: FlagType; note: string; on?: string };

/** An answer Justin approved for a card (my-answers.json), with the ones it replaced. */
export type MyAnswer = { text: string; takeId?: string; interview?: string; approvedOn?: string; history?: Omit<MyAnswer, 'history'>[] };

/** The AI scorer's verdict on one take (v4; the rubric is the Prep Agent's scoring-prompt.md). */
export type AiResult = {
  scores: Record<ScoreKey, number>;
  overall: number;
  strengths?: string[];
  cut?: string[];
  missing?: string[];
  factRisks?: string[];
  rewrite?: string;
  nextFocus?: string;
  trend?: string;
  scoredAt?: string;
  cost?: number;
};

/** Scores a logged take (or one of its follow-ups) and gives back the verdict. */
export type ScoreTake = (takeId: string, input: Record<string, unknown>, followUp?: number) => Promise<AiResult>;

/** One recorded answer, as rehearsal-log.json keeps it. */
export type Take = {
  /** Given when it is logged: <date>-<cardId>-<n>. */
  id?: string;
  /** Where the take came from when it isn't a recording on a card: "voice-mock" for the voice interviewer (v5). */
  source?: string;
  flags?: TakeFlag[];
  cardId: string;
  question?: string;
  /** "General", or the application folder he was preparing for. */
  interview: string;
  date: string;
  mode: string;
  seconds: number;
  audio?: string;
  transcript: string;
  checks: TakeChecks;
  scores?: Record<ScoreKey, number>;
  note?: string;
  storyId?: string;
  followUps?: { question: string; seconds: number; audio?: string; transcript: string; checks: TakeChecks; ai?: AiResult; aiError?: string }[];
  ai?: AiResult;
  aiError?: string;
};

/** What the AI scorer is told about one take (v4 spec): the card, its story, the rules, earlier scores and the words. */
export function scoreInput({
  card,
  story,
  question,
  mode,
  target,
  seconds,
  transcript,
  neverSay,
  interview,
  postingTerms,
  takes,
}: {
  card: RehearsalCard;
  story?: RehearsalStory;
  question?: string;
  mode: string;
  target: number;
  seconds: number;
  transcript: string;
  neverSay: NeverSay[];
  interview: string;
  postingTerms: string[];
  takes: Take[];
}) {
  const previous = takes
    .filter((take) => take.cardId === card.id && take.ai)
    .slice(-5)
    .map((take) => ({ date: take.date, interview: take.interview, overall: take.ai!.overall, scores: take.ai!.scores }));
  return {
    mode,
    targetSeconds: target,
    seconds,
    card: { question: question ?? card.question, tests: card.tests, short: card.short, long: card.long, terms: card.terms, followUps: card.followUps, trap: card.trap },
    story: story ?? null,
    neverSay: [...neverSay, ...(card.neverSay ?? [])],
    interview,
    postingTerms,
    previous,
    transcript,
  };
}

/** What a page passes in to record: it sends the audio off and gets the words back. */
export type Transcribe = (audio: Blob, cardId: string) => Promise<{ transcript: string; file?: string }>;

export const DEFAULT_FILLERS = ['um', 'uh', 'like', 'you know', 'kind of', 'sort of', 'basically', 'actually', 'i mean'];
/** Openers that run up to a point instead of making one. */
const RUN_UPS = /^(so|well|um+|uh+|okay|ok|yeah|right|great question|good question|that's a (great|good) question|let me (think|start)|i think|i guess|basically|honestly|it depends|first of all|to be honest)\b/i;

/** The instant checks on a transcript: length, pace, fillers, the opening, the card's terms and the never-say list. */
export function checkTake(transcript: string, seconds: number, target: number, card: RehearsalCard, deckNeverSay: NeverSay[] = [], fillers: string[] = DEFAULT_FILLERS): TakeChecks {
  const text = transcript.trim();
  const lower = text.toLowerCase();
  const words = (text.match(/[A-Za-z0-9’']+/g) ?? []).length;
  const count = (phrase: string) => (lower.match(new RegExp(`\\b${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')}\\b`, 'g')) ?? []).length;
  const found = fillers.map((word) => ({ word, count: count(word.toLowerCase()) })).filter((row) => row.count > 0).sort((a, b) => b.count - a.count);
  const firstSentence = (text.match(/^.*?[.!?](\s|$)/)?.[0] ?? text).trim();
  const firstWords = (firstSentence.match(/[A-Za-z0-9’']+/g) ?? []).length;
  const terms = card.terms ?? [];
  const neverSay: TakeChecks['neverSay'] = [];
  for (const rule of [...deckNeverSay, ...(card.neverSay ?? [])]) {
    try {
      const hit = new RegExp(rule.pattern, 'i').exec(text);
      if (hit) neverSay.push({ said: hit[0], why: rule.why });
    } catch {
      // A pattern that isn't a valid regular expression is skipped.
    }
  }
  return {
    seconds,
    target,
    words,
    wpm: seconds > 0 ? Math.round((words / seconds) * 60) : 0,
    fillers: found,
    firstSentence,
    opensWithPoint: !!firstSentence && firstWords <= 30 && !RUN_UPS.test(firstSentence),
    termsUsed: terms.filter((term) => count(term.toLowerCase()) > 0),
    termsMissed: terms.filter((term) => count(term.toLowerCase()) === 0),
    neverSay,
  };
}

/** How often each story has been told across takes: one story shouldn't answer everything. */
export function storyUse(takes: Take[], cards: RehearsalCard[]) {
  const counts = new Map<string, number>();
  for (const take of takes) {
    const storyId = take.storyId ?? cards.find((card) => card.id === take.cardId)?.storyId;
    if (storyId) counts.set(storyId, (counts.get(storyId) ?? 0) + 1);
  }
  return counts;
}

export const SCORE_KEYS = ['clarity', 'specificity', 'structure', 'seniority', 'length'] as const;
export type ScoreKey = (typeof SCORE_KEYS)[number];

export type ScoreEntry = {
  cardId: string;
  /** "ai" for a score from the AI scorer (v4); a self-score has none. */
  source?: string;
  overall?: number;
  takeId?: string;
  /** Local time, YYYY-MM-DDTHH:MM. */
  date: string;
  mode: '20s' | '90s';
  seconds: number;
  scores: Record<ScoreKey, number>;
  note?: string;
};

/** The ways to practise (the Prep Agent's Phase 8). */
export const MODES = [
  { id: 'all', label: 'All questions' },
  { id: 'daily', label: 'Daily 10' },
  { id: 'behavioral', label: 'Behavioral' },
  { id: 'gotcha', label: 'Gotcha' },
  { id: 'mock', label: 'Mock' },
  { id: 'askThem', label: 'Questions for them' },
  { id: 'pitch', label: 'Pitch' },
  { id: 'terms', label: 'Terms quiz' },
  { id: 'round', label: 'By round' },
  { id: 'theme', label: 'By theme' },
] as const;
export type Mode = (typeof MODES)[number]['id'];

export const ROUNDS = ['recruiter', 'hiring-manager', 'portfolio', 'whiteboard', 'cross-functional', 'exec', 'ai'] as const;

export const isGlossary = (card: RehearsalCard) => card.kind === 'glossary' || card.kind === 'term';
const isQuestion = (card: RehearsalCard) => !card.kind || card.kind === 'question' || card.kind === 'gotcha';

/** Company cards over the deck: one with a baseId replaces that deck card; the rest are added. */
export function mergeCompanyCards(deck: RehearsalCard[], company: RehearsalCard[]): RehearsalCard[] {
  const replaced = new Map(company.filter((card) => card.baseId).map((card) => [card.baseId!, card]));
  return [...deck.map((card) => replaced.get(card.id) ?? card), ...company.filter((card) => !card.baseId || !deck.some((base) => base.id === card.baseId))];
}

/** Reads a deck file, keeping only cards and stories it can show. */
export function readDeck(value: unknown): { stories: RehearsalStory[]; cards: RehearsalCard[]; updated?: string; neverSay: NeverSay[]; fillers?: string[] } {
  const data = (value && typeof value === 'object' ? value : {}) as RehearsalDeckData;
  const cards = Array.isArray(data.cards) ? data.cards.filter((card) => card && typeof card.id === 'string' && typeof card.question === 'string') : [];
  const stories = Array.isArray(data.stories) ? data.stories.filter((story) => story && typeof story.id === 'string') : [];
  const neverSay = Array.isArray(data.neverSay) ? data.neverSay.filter((rule) => rule && typeof rule.pattern === 'string') : [];
  const fillers = Array.isArray(data.fillers) ? data.fillers.filter((word): word is string => typeof word === 'string' && !!word.trim()) : undefined;
  return { stories, cards, updated: data.updated, neverSay, fillers };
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

export type Filters = { round: string | null; theme: string | null; status: string | null; company: string | null; category: string | null; priorityOnly: boolean };
export const NO_FILTERS: Filters = { round: null, theme: null, status: null, company: null, category: null, priorityOnly: false };

/** The cards a mode and filters leave, weakest first. */
export function queue(cards: RehearsalCard[], stories: RehearsalStory[], scores: ScoreEntry[], mode: Mode, filters: Filters, now = Date.now()) {
  const themesOf = (card: RehearsalCard) => stories.find((story) => story.id === card.storyId)?.themes ?? [];
  const inMode = (card: RehearsalCard) => {
    if (mode === 'terms') return isGlossary(card);
    if (mode === 'askThem') return card.kind === 'askThem';
    if (mode === 'pitch') return card.kind === 'pitch';
    if (mode === 'gotcha') return !!card.landmine || card.kind === 'gotcha';
    if (mode === 'behavioral') return !!card.behavioral && isQuestion(card);
    return isQuestion(card);
  };
  const list = cards
    .filter(inMode)
    .filter((card) => !filters.category || card.category === filters.category)
    .filter((card) => !filters.round || (card.round ?? []).includes(filters.round))
    .filter((card) => !filters.theme || themesOf(card).includes(filters.theme))
    .filter((card) => !filters.status || (card.status ?? 'draft') === filters.status)
    .filter((card) => !filters.company || card.company === filters.company)
    .filter((card) => !filters.priorityOnly || card.priority)
    .map((card) => ({ card, need: need(card, scores, now) }))
    .sort((a, b) => b.need - a.need || a.card.id.localeCompare(b.card.id))
    .map((row) => row.card);
  if (mode === 'daily') return list.slice(0, 10);
  if (mode === 'mock') return shuffle(list);
  return list;
}

/** A fresh random order (mock interviews). */
function shuffle<T>(items: T[]) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** The local time as the scores file keeps it. */
export function localStamp(date = new Date()) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** "[NEEDS INPUT]" or "[NEEDS NUMBER]" anywhere on a card: it can't be answered as written yet. */
export const needsInput = (card: RehearsalCard) =>
  card.status === 'needs-input' || (card.needs?.length ?? 0) > 0 || [card.question, ...(card.short ?? []), ...(card.long ?? [])].some((text) => /\[NEEDS (INPUT|NUMBER)\]/.test(text ?? ''));

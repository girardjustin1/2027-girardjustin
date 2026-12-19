import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Lock, Pause, Play, RotateCcw, Star } from 'lucide-react';

import { cn } from '@/lib/utils';

import {
  average,
  historyOf,
  isGlossary,
  localStamp,
  MODES,
  needsInput,
  NO_FILTERS,
  queue,
  ROUNDS,
  SCORE_KEYS,
  scoreInput,
  storyUse,
  type Filters,
  type NeverSay,
  type Mode,
  type RehearsalCard,
  type RehearsalStory,
  type ScoreEntry,
  type ScoreKey,
  type AiResult,
  type FlagType,
  type MyAnswer,
  type ScoreTake,
  type Take,
  type Transcribe,
} from './rehearsal';
import { AiResultView, CardTrack } from './ai-score';
import { TakeActions, TakeChecksView, TakeRecorder, type TakeResult } from './take-recorder';

export type RehearsalDeckProps = {
  cards: RehearsalCard[];
  stories?: RehearsalStory[];
  /** Earlier self-scores: they decide which cards come up first. */
  scores?: ScoreEntry[];
  /** Saves one self-score. Left out: the score panel is hidden. */
  onScore?: (entry: ScoreEntry) => Promise<void> | void;
  /** A heading over the deck. */
  title?: string;
  initialMode?: Mode;
  initialFilters?: Partial<Filters>;
  /** v2: turns a spoken answer into words (Justin's tool: whisper-cli on his Mac). Left out: no recording. */
  transcribe?: Transcribe;
  /** v2: logs one take (the words, the checks, the scores and any follow-up); v3: answers with the id it was given. */
  onTake?: (take: Take) => Promise<string | void> | string | void;
  /** v3: the answers Justin approved, by card. */
  answers?: Record<string, MyAnswer>;
  /** v3: makes a take's (edited) words his answer for its card. */
  onUseAnswer?: (cardId: string, takeId: string, text: string) => Promise<void> | void;
  /** v3: flags a take for the agents. */
  onFlag?: (takeId: string, type: FlagType, note: string) => Promise<void> | void;
  /**
   * v4: AI scoring. With it, each take is logged and scored as soon as it is written out, the self-score sliders go
   * and the card shows its score history instead.
   */
  scoreTake?: ScoreTake;
  /** v4: adds a mock follow-up take to its logged take, and answers with its place. */
  onFollowUp?: (takeId: string, followUp: { question: string; seconds: number; audio?: string; transcript: string; checks: TakeResult['checks'] }) => Promise<number>;
  /** v2: earlier takes, for the history and the story tracker. */
  takes?: Take[];
  /** v2: phrases never to say (the deck's list), and the filler words to count. */
  neverSay?: NeverSay[];
  fillers?: string[];
  /** v2: which interview he is practising for ("General" or an application), written on each take. */
  interview?: string;
  /** v2: the posting's words to mirror, shown over the cards. */
  mirrorTerms?: string[];
  /** v2: where a saved recording can be played from. */
  audioUrl?: (file: string) => string;
  /** Opens on this card (a deep link), whatever the mode would have put first. */
  focusId?: string;
  /** The link to a card, for its Copy link button. Left out: no button. */
  linkFor?: (cardId: string) => string;
  /** Told which card is showing, so the page can keep its address on it. */
  onCardChange?: (cardId: string) => void;
  className?: string;
};

const label = 'm-0 text-[12px] font-medium tracking-[0.08em] text-muted-foreground uppercase';
const roundName = (round: string) => round.replace(/-/g, ' ').replace(/^ai$/, 'AI');
const SCORE_NAMES: Record<ScoreKey, string> = { clarity: 'Clarity', specificity: 'Specificity', structure: 'Structure', seniority: 'Seniority', length: 'Length' };
const LIMIT = { '20s': 20, '90s': 90 } as const;
const fresh = () => Object.fromEntries(SCORE_KEYS.map((key) => [key, 5])) as Record<ScoreKey, number>;
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

/**
 * Justin's interview flash cards: a question on the front, and on the back his 20-second and 60–90-second outlines,
 * the story that proves it, the terms to use, the follow-ups to expect and the trap to avoid. A timer for a 20 s or
 * 90 s answer, five 1–10 self-scores and a note, and the weakest cards first (lowest last score, longest since
 * practised). Modes: all, by round, gotcha (landmines), terms quiz, by theme. Keys: Space flips, ← → move, T starts
 * or stops the timer. Takes everything as props; it fetches nothing.
 */
export function RehearsalDeck({
  cards,
  stories = [],
  scores = [],
  onScore,
  title,
  initialMode = 'all',
  initialFilters,
  transcribe,
  onTake,
  takes = [],
  neverSay = [],
  fillers,
  interview = 'General',
  mirrorTerms = [],
  audioUrl,
  focusId,
  linkFor,
  onCardChange,
  answers = {},
  onUseAnswer,
  onFlag,
  scoreTake,
  onFollowUp,
  className,
}: RehearsalDeckProps) {
  // A deep link opens in the mode its card belongs to, with that card first.
  const focus = focusId ? cards.find((one) => one.id === focusId) : undefined;
  const startMode: Mode = focus ? (isGlossary(focus) ? 'terms' : focus.kind === 'askThem' ? 'askThem' : focus.kind === 'pitch' ? 'pitch' : 'all') : initialMode;
  const [mode, setMode] = useState<Mode>(startMode);
  const [filters, setFilters] = useState<Filters>(focusId ? NO_FILTERS : { ...NO_FILTERS, ...initialFilters });
  // The order is set when a mode or filter is picked, and kept while he practises, so scoring a card doesn't reshuffle.
  const [order, setOrder] = useState(() => {
    const ids = queue(cards, stories, scores, startMode, focus ? NO_FILTERS : { ...NO_FILTERS, ...initialFilters }).map((card) => card.id);
    return focus ? [focus.id, ...ids.filter((id) => id !== focus.id)] : ids;
  });
  const [copied, setCopied] = useState(false);
  const [at, setAt] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [limit, setLimit] = useState<'20s' | '90s'>('20s');
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [marks, setMarks] = useState(fresh);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState<{ busy?: boolean; error?: string; done?: string }>({});
  const [take, setTake] = useState<TakeResult | null>(null);
  const [follow, setFollow] = useState<{ question: string; result?: TakeResult } | null>(null);
  const [savedTakeId, setSavedTakeId] = useState<string | null>(null);
  type Verdict = { status: 'logging' | 'scoring' | 'done' | 'error'; result?: AiResult; error?: string; index?: number } | null;
  const [verdict, setVerdict] = useState<Verdict>(null);
  const [followVerdict, setFollowVerdict] = useState<Verdict>(null);

  const byId = useMemo(() => new Map(cards.map((card) => [card.id, card])), [cards]);
  // Cards that arrived after the order was set (the deck was read again) go at the end.
  const list = useMemo(() => {
    const known = order.filter((id) => byId.has(id));
    const fresh = queue(cards, stories, scores, mode, filters).map((card) => card.id).filter((id) => !order.includes(id));
    return [...known, ...fresh].map((id) => byId.get(id)!);
  }, [order, byId, cards, stories, scores, mode, filters]);
  const index = Math.min(at, Math.max(0, list.length - 1));
  const card = list[index];
  const story = card?.storyId ? stories.find((one) => one.id === card.storyId) : undefined;
  const cardId = card?.id;
  useEffect(() => {
    if (cardId) onCardChange?.(cardId);
    // Only when the card changes; the callback is the page's.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cardId]);
  const themes = useMemo(() => [...new Set(stories.flatMap((one) => one.themes ?? []))].sort(), [stories]);
  const companies = useMemo(() => [...new Set(cards.map((one) => one.company).filter((name): name is string => !!name))].sort(), [cards]);
  const rounds = useMemo(() => ROUNDS.filter((round) => cards.some((one) => one.round?.includes(round))), [cards]);
  const categories = useMemo(() => [...new Set(cards.filter((one) => one.behavioral && one.category).map((one) => one.category!))].sort(), [cards]);
  const uses = useMemo(() => storyUse(takes, cards), [takes, cards]);
  const pastTakes = useMemo(() => (card ? takes.filter((one) => one.cardId === card.id).slice(-5).reverse() : []), [takes, card]);

  const reorder = (nextMode: Mode, nextFilters: Filters) => {
    setMode(nextMode);
    setFilters(nextFilters);
    setOrder(queue(cards, stories, scores, nextMode, nextFilters).map((one) => one.id));
    go(0);
  };
  const go = (to: number) => {
    setAt(to);
    setFlipped(false);
    setRunning(false);
    setElapsed(0);
    setMarks(fresh());
    setNote('');
    setSaving({});
    setTake(null);
    setFollow(null);
    setSavedTakeId(null);
    setVerdict(null);
    setFollowVerdict(null);
  };

  // The timer.
  useEffect(() => {
    if (!running) return;
    const tick = setInterval(() => setElapsed((n) => n + 1), 1000);
    return () => clearInterval(tick);
  }, [running]);

  // Keys, when no field has the focus.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(target.tagName) || target.isContentEditable)) return;
      if (event.key === ' ') {
        event.preventDefault();
        setFlipped((was) => !was);
      } else if (event.key === 'ArrowRight' && index < list.length - 1) go(index + 1);
      else if (event.key === 'ArrowLeft' && index > 0) go(index - 1);
      else if (event.key.toLowerCase() === 't') setRunning((was) => !was);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const save = () => {
    if (!card || !onScore) return;
    const entry: ScoreEntry = { cardId: card.id, date: localStamp(), mode: limit, seconds: take?.seconds ?? elapsed, scores: marks, note: note.trim() };
    setSaving({ busy: true });
    const logged =
      take && onTake
        ? onTake({
            cardId: card.id,
            question: card.question,
            interview,
            date: entry.date,
            mode: mode === 'mock' ? 'mock' : limit,
            seconds: take.seconds,
            audio: take.file,
            transcript: take.transcript,
            checks: take.checks,
            scores: marks,
            note: entry.note,
            storyId: card.storyId,
            followUps: follow?.result ? [{ question: follow.question, seconds: follow.result.seconds, audio: follow.result.file, transcript: follow.result.transcript, checks: follow.result.checks }] : undefined,
          })
        : undefined;
    Promise.all([onScore(entry), logged])
      .then(([, takeId]) => {
        if (typeof takeId === 'string') setSavedTakeId(takeId);
        setSaving({ done: `Saved: average ${average(entry).toFixed(1)}${take && onTake ? ', with the take' : ''}` });
        setRunning(false);
      })
      .catch((error: Error) => setSaving({ error: error.message }));
  };

  const select = 'rounded-full border border-foreground/20 bg-transparent px-3 py-1.5 text-[14px] outline-none focus:border-foreground/60';
  const over = elapsed > LIMIT[limit];
  const history = card ? historyOf(card.id, scores) : null;
  const cardTakes = card ? takes.filter((one) => one.cardId === card.id) : [];

  /** v4: scores a logged take (or its follow-up) and shows the verdict, or why it failed. */
  const runScore = (takeId: string, result: TakeResult, question?: string, index?: number) => {
    if (!scoreTake || !card) return;
    const set = index == null ? setVerdict : (next: Verdict) => setFollowVerdict(next && { ...next, index });
    set({ status: 'scoring' });
    const input = scoreInput({ card, story, question, mode: limit, target: LIMIT[limit], seconds: result.seconds, transcript: result.transcript, neverSay, interview, postingTerms: mirrorTerms, takes });
    scoreTake(takeId, input, index)
      .then((ai) => set({ status: 'done', result: ai }))
      .catch((error: Error) => set({ status: 'error', error: error.message }));
  };
  /** v4: logs a new take as soon as it is written out, then scores it. */
  const logAndScore = (result: TakeResult) => {
    if (!scoreTake || !onTake || !card) return;
    setVerdict({ status: 'logging' });
    Promise.resolve(
      onTake({ cardId: card.id, question: card.question, interview, date: localStamp(), mode: mode === 'mock' ? 'mock' : limit, seconds: result.seconds, audio: result.file, transcript: result.transcript, checks: result.checks, storyId: card.storyId }),
    )
      .then((takeId) => {
        if (typeof takeId !== 'string') throw new Error('The take was not logged.');
        setSavedTakeId(takeId);
        runScore(takeId, result);
      })
      .catch((error: Error) => setVerdict({ status: 'error', error: error.message }));
  };
  const verdictView = (state: Verdict, retry: () => void, rewriteUse?: (text: string) => Promise<void> | void) =>
    !state ? null : state.status === 'done' && state.result ? (
      <AiResultView ai={state.result}>{rewriteUse ? <TakeActions transcript={state.result.rewrite ?? ''} onUse={rewriteUse} /> : null}</AiResultView>
    ) : state.status === 'error' ? (
      <p className="m-0 flex flex-wrap items-center gap-3 rounded-xl bg-amber-50 px-4 py-2.5 text-[14px] text-amber-950">
        Not scored: {state.error}
        <button type="button" onClick={retry} className="cursor-pointer rounded-full border border-amber-800/40 bg-transparent px-3 py-1 text-[13px] leading-none">
          Retry
        </button>
      </p>
    ) : (
      <p data-scoring="" className="m-0 text-[14px] text-muted-foreground">{state.status === 'logging' ? 'Logging the take…' : 'Scoring with Claude, about 15–30 seconds…'}</p>
    );

  return (
    <div data-rehearsal="" className={cn('font-sans text-foreground', className)}>
      {title ? <h1 className="m-0 font-heading text-[clamp(30px,3.4vw,48px)] leading-[1.05] font-medium tracking-[-0.02em]">{title}</h1> : null}

      {/* Mode and filters. */}
      <div role="tablist" aria-label="Mode" className={cn('flex flex-wrap gap-1', title && 'mt-6')}>
        {MODES.map((one) => (
          <button
            key={one.id}
            type="button"
            role="tab"
            aria-selected={mode === one.id}
            onClick={() => reorder(one.id, one.id === 'round' && !filters.round && rounds[0] ? { ...filters, round: rounds[0] } : one.id === 'theme' && !filters.theme && themes[0] ? { ...filters, theme: themes[0] } : filters)}
            className={cn('cursor-pointer rounded-full border px-3.5 py-2 text-[14px] leading-none', mode === one.id ? 'border-foreground bg-foreground text-background' : 'border-foreground/20 bg-transparent text-foreground hover:border-foreground/50')}
          >
            {one.label}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <select aria-label="Round" value={filters.round ?? ''} onChange={(e) => reorder(mode, { ...filters, round: e.target.value || null })} className={select}>
          <option value="">Every round</option>
          {rounds.map((round) => <option key={round} value={round}>{roundName(round)}</option>)}
        </select>
        <select aria-label="Theme" value={filters.theme ?? ''} onChange={(e) => reorder(mode, { ...filters, theme: e.target.value || null })} className={select}>
          <option value="">Every theme</option>
          {themes.map((theme) => <option key={theme} value={theme}>{theme}</option>)}
        </select>
        <select aria-label="Status" value={filters.status ?? ''} onChange={(e) => reorder(mode, { ...filters, status: e.target.value || null })} className={select}>
          <option value="">Any status</option>
          <option value="ready">Ready</option>
          <option value="draft">Draft</option>
          <option value="needs-input">Needs input</option>
        </select>
        {mode === 'behavioral' && categories.length ? (
          <select aria-label="Category" value={filters.category ?? ''} onChange={(e) => reorder(mode, { ...filters, category: e.target.value || null })} className={select}>
            <option value="">Every category</option>
            {categories.map((one) => <option key={one} value={one}>{one}</option>)}
          </select>
        ) : null}
        {companies.length ? (
          <select aria-label="Company" value={filters.company ?? ''} onChange={(e) => reorder(mode, { ...filters, company: e.target.value || null })} className={select}>
            <option value="">General and company</option>
            {companies.map((company) => <option key={company} value={company}>{company}</option>)}
          </select>
        ) : null}
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-foreground/20 px-3 py-1.5 text-[14px]">
          <input type="checkbox" checked={filters.priorityOnly} onChange={(e) => reorder(mode, { ...filters, priorityOnly: e.target.checked })} className="size-4 accent-foreground" />
          Priority only
        </label>
        <span className="ml-auto text-[14px] text-muted-foreground tabular-nums">{list.length ? `Card ${index + 1} of ${list.length}` : 'No cards'}</span>
      </div>

      {mirrorTerms.length ? (
        <p data-mirror-terms="" className="m-0 mt-4 flex flex-wrap items-center gap-1.5 text-[13px]">
          <span className="text-muted-foreground">The posting's words to mirror:</span>
          {mirrorTerms.map((term) => <span key={term} className="rounded-full bg-violet-100 px-2.5 py-1 leading-none text-violet-900">{term}</span>)}
        </p>
      ) : null}

      {!card ? (
        <p className="m-0 mt-8 max-w-[60ch] rounded-2xl border border-dashed border-foreground/20 px-5 py-4 text-[15px] text-muted-foreground">
          {cards.length ? 'No card matches this mode and these filters.' : 'The deck is empty. The Interview Prep Agent fills it, one prep phase at a time.'}
        </p>
      ) : (
        <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          {/* The card. */}
          <div>
            {needsInput(card) ? (
              <p data-needs-input="" className="m-0 mb-3 rounded-xl bg-amber-100 px-4 py-2.5 text-[14px] leading-snug text-amber-950">
                <span className="font-medium">Still needs your input.</span> {card.needs?.length ? card.needs.join(' · ') : 'Parts of this card are marked [NEEDS INPUT].'}
              </p>
            ) : null}
            <button
              type="button"
              data-card={card.id}
              data-side={flipped ? 'back' : 'front'}
              aria-label={flipped ? 'Show the question' : 'Show the answer'}
              onClick={() => setFlipped((was) => !was)}
              className={cn('flex min-h-[340px] w-full cursor-pointer flex-col justify-start rounded-3xl border px-[clamp(20px,3vw,40px)] py-[clamp(20px,3vw,36px)] text-left transition-colors', flipped ? 'border-foreground/15 bg-foreground/[0.03]' : 'border-foreground/20 bg-background shadow-[0_1px_3px_rgba(0,0,0,0.06),0_12px_32px_rgba(0,0,0,0.06)]')}
            >
              <span className="flex flex-wrap items-center gap-1.5">
                {card.priority ? <Star aria-label="Priority" className="size-4 fill-amber-400 text-amber-500" /> : null}
                {card.ref ? <span className="text-[13px] text-muted-foreground tabular-nums">{card.ref}</span> : null}
                {(card.round ?? []).map((round) => (
                  <span key={round} className="rounded-full bg-foreground/[0.06] px-2.5 py-1 text-[12px] leading-none capitalize">{roundName(round)}</span>
                ))}
                {card.landmine ? <span className="rounded-full bg-rose-100 px-2.5 py-1 text-[12px] leading-none text-rose-900">Landmine</span> : null}
                {isGlossary(card) ? <span className="rounded-full bg-sky-100 px-2.5 py-1 text-[12px] leading-none text-sky-900">Term</span> : null}
                {card.company ? <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[12px] leading-none text-violet-900">{card.company}</span> : null}
                {card.private ? (
                  <span title="Private: stays on this machine" className="inline-flex items-center gap-1 rounded-full bg-neutral-900 px-2.5 py-1 text-[12px] leading-none text-white">
                    <Lock aria-hidden="true" className="size-3" /> Private
                  </span>
                ) : null}
                <span className="ml-auto text-[12px] text-muted-foreground">
                  Status: {card.status ?? 'draft'}
                </span>
              </span>
              <span className="mt-5 block font-heading text-[clamp(22px,2.2vw,30px)] leading-tight font-medium tracking-[-0.01em]">{card.question}</span>
              {!flipped ? (
                <span className="mt-6 block text-[14px] text-muted-foreground">
                  {card.tests ? <>Tests: {card.tests.replace(/[.\s]+$/, '')}. </> : null}Answer out loud, then press Space or tap to check.
                </span>
              ) : (
                <CardBack card={card} story={story} answer={answers[card.id]} />
              )}
            </button>
            <p data-card-id="" className="m-0 mt-2 flex flex-wrap items-center gap-2 text-[12px] text-muted-foreground">
              <code className="rounded bg-foreground/[0.06] px-1.5 py-0.5 font-mono">{card.id}</code>
              {linkFor ? (
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(linkFor(card.id)).then(() => {
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1500);
                    });
                  }}
                  className="cursor-pointer rounded-full border border-foreground/20 bg-transparent px-2.5 py-1 text-[12px] leading-none hover:border-foreground/50"
                >
                  {copied ? 'Link copied' : 'Copy link'}
                </button>
              ) : null}
              {card.needs?.length ? <span>Open: {card.needs.join(' · ')}</span> : null}
            </p>
            <div className="mt-3 flex items-center justify-between">
              <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className="inline-flex cursor-pointer items-center gap-1 rounded-full border-0 bg-transparent px-2 py-1.5 text-[14px] disabled:cursor-default disabled:opacity-30">
                <ChevronLeft aria-hidden="true" className="size-4" /> Previous
              </button>
              <span className="text-[13px] text-muted-foreground">Space flips · ← → move · T timer</span>
              <button type="button" onClick={() => go(index + 1)} disabled={index >= list.length - 1} className="inline-flex cursor-pointer items-center gap-1 rounded-full border-0 bg-transparent px-2 py-1.5 text-[14px] disabled:cursor-default disabled:opacity-30">
                Next <ChevronRight aria-hidden="true" className="size-4" />
              </button>
            </div>

            {transcribe ? (
              <section aria-label="Say it out loud" className="mt-5 grid gap-4 rounded-2xl border border-foreground/15 px-5 py-4">
                <TakeRecorder
                  key={`${card.id}-${take ? 'again' : 'first'}`}
                  card={card}
                  target={LIMIT[limit]}
                  transcribe={transcribe}
                  neverSay={neverSay}
                  fillers={fillers}
                  label={take ? 'Record it again' : 'Record your answer'}
                  onStart={() => {
                    setElapsed(0);
                    setRunning(true);
                  }}
                  onStop={() => setRunning(false)}
                  onResult={(result) => {
                    setTake(result);
                    setSavedTakeId(null);
                    setFollowVerdict(null);
                    setFollow(mode === 'mock' && card.followUps?.length ? { question: card.followUps[Math.floor(Math.random() * card.followUps.length)] } : null);
                    logAndScore(result);
                  }}
                />
                {take ? <TakeChecksView checks={take.checks} transcript={take.transcript} audioUrl={take.file && audioUrl ? audioUrl(take.file) : undefined} /> : null}
                {take && scoreTake
                  ? verdictView(
                      verdict,
                      () => (savedTakeId ? runScore(savedTakeId, take) : logAndScore(take)),
                      onUseAnswer && savedTakeId ? (text) => onUseAnswer(card.id, savedTakeId, text) : undefined,
                    )
                  : null}
                {take && savedTakeId ? (
                  <TakeActions
                    key={savedTakeId}
                    transcript={take.transcript}
                    flags={takes.find((one) => one.id === savedTakeId)?.flags}
                    onUse={onUseAnswer ? (text) => onUseAnswer(card.id, savedTakeId, text) : undefined}
                    onFlag={onFlag ? (type, note) => onFlag(savedTakeId, type, note) : undefined}
                  />
                ) : take && onTake && !scoreTake ? (
                  <p className="m-0 text-[13px] text-muted-foreground">Save the score to log this take; then you can use it as your answer or flag it.</p>
                ) : null}
                {follow ? (
                  <div data-follow-up="" className="grid gap-3 rounded-xl bg-foreground/[0.04] px-4 py-3">
                    <p className="m-0 text-[15px]">
                      <span className="font-medium">Follow-up:</span> {follow.question}
                    </p>
                    <TakeRecorder
                      card={{ ...card, id: `${card.id}-follow`, terms: [] }}
                      target={LIMIT[limit]}
                      transcribe={transcribe}
                      neverSay={neverSay}
                      fillers={fillers}
                      label={follow.result ? 'Answer it again' : 'Answer the follow-up'}
                      onStart={() => {
                        setElapsed(0);
                        setRunning(true);
                      }}
                      onStop={() => setRunning(false)}
                      onResult={(result) => {
                        setFollow({ ...follow, result });
                        if (scoreTake && onFollowUp && savedTakeId) {
                          setFollowVerdict({ status: 'logging' });
                          onFollowUp(savedTakeId, { question: follow.question, seconds: result.seconds, audio: result.file, transcript: result.transcript, checks: result.checks })
                            .then((index) => runScore(savedTakeId, result, follow.question, index))
                            .catch((error: Error) => setFollowVerdict({ status: 'error', error: error.message }));
                        }
                      }}
                    />
                    {follow.result ? <TakeChecksView checks={follow.result.checks} transcript={follow.result.transcript} audioUrl={follow.result.file && audioUrl ? audioUrl(follow.result.file) : undefined} /> : null}
                    {follow.result && scoreTake && savedTakeId
                      ? verdictView(followVerdict, () => (followVerdict?.index != null ? runScore(savedTakeId, follow.result!, follow.question, followVerdict.index) : undefined))
                      : null}
                  </div>
                ) : null}
              </section>
            ) : null}

            {pastTakes.length ? (
              <details className="mt-4 rounded-2xl border border-foreground/15 px-5 py-3">
                <summary className="cursor-pointer text-[14px] font-medium">Earlier takes of this card ({pastTakes.length})</summary>
                <ul className="m-0 mt-3 grid list-none gap-4 p-0">
                  {pastTakes.map((one, i) => (
                    <li key={i} className="grid gap-2">
                      <span className="text-[13px] text-muted-foreground">
                        {one.date.replace('T', ' ')} · {one.interview}
                        {one.scores ? ` · average ${average({ scores: one.scores }).toFixed(1)}` : ''}
                      </span>
                      <TakeChecksView checks={one.checks} transcript={one.transcript} audioUrl={one.audio && audioUrl ? audioUrl(one.audio) : undefined} />
                      {one.ai ? <AiResultView ai={one.ai} /> : one.aiError ? <p className="m-0 text-[13px] text-amber-900">Not scored: {one.aiError}</p> : null}
                      {one.id ? (
                        <TakeActions
                          transcript={one.transcript}
                          flags={one.flags}
                          onUse={onUseAnswer ? (text) => onUseAnswer(one.cardId, one.id!, text) : undefined}
                          onFlag={onFlag ? (type, note) => onFlag(one.id!, type, note) : undefined}
                        />
                      ) : null}
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </div>

          {/* Timer and self-score. */}
          <div className="grid content-start gap-4">
            <section aria-label="Timer" className="rounded-2xl border border-foreground/15 px-5 py-4">
              <div className="flex items-center justify-between">
                <p className={label}>Timer</p>
                <div role="group" aria-label="Answer length" className="flex gap-1">
                  {(['20s', '90s'] as const).map((one) => (
                    <button key={one} type="button" aria-pressed={limit === one} onClick={() => setLimit(one)} className={cn('cursor-pointer rounded-full border px-2.5 py-1 text-[12px] leading-none', limit === one ? 'border-foreground bg-foreground text-background' : 'border-foreground/20 bg-transparent')}>
                      {one}
                    </button>
                  ))}
                </div>
              </div>
              <p data-timer="" className={cn('m-0 mt-3 font-heading text-[44px] leading-none font-medium tabular-nums', over && 'text-rose-700')}>{clock(elapsed)}</p>
              <p className="m-0 mt-1 text-[13px] text-muted-foreground tabular-nums">
                {elapsed === 0 ? `Aim for ${LIMIT[limit]} seconds.` : over ? `${elapsed - LIMIT[limit]} s over ${limit}` : `${LIMIT[limit] - elapsed} s left of ${limit}`}
              </p>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => setRunning((was) => !was)} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-0 bg-foreground px-4 py-2 text-[14px] leading-none text-background">
                  {running ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
                  {running ? 'Stop' : elapsed ? 'Go on' : 'Start'}
                </button>
                <button type="button" onClick={() => { setRunning(false); setElapsed(0); }} aria-label="Reset the timer" className="inline-flex cursor-pointer items-center rounded-full border border-foreground/20 bg-transparent px-3 py-2 text-[14px]">
                  <RotateCcw aria-hidden="true" className="size-4" />
                </button>
              </div>
            </section>

            {scoreTake ? (
              <section aria-label="Your scores on this card" className="rounded-2xl border border-foreground/15 px-5 py-4">
                <p className={label}>Your scores on this card</p>
                <div className="mt-3">
                  <CardTrack takes={cardTakes} />
                </div>
              </section>
            ) : onScore ? (
              <section aria-label="Score yourself" className="rounded-2xl border border-foreground/15 px-5 py-4">
                <p className={label}>Score yourself</p>
                <div className="mt-3 grid gap-2.5">
                  {SCORE_KEYS.map((key) => (
                    <label key={key} className="grid grid-cols-[92px_1fr_24px] items-center gap-3 text-[14px]">
                      {SCORE_NAMES[key]}
                      <input type="range" min={1} max={10} step={1} value={marks[key]} onChange={(e) => setMarks({ ...marks, [key]: Number(e.target.value) })} className="w-full accent-foreground" />
                      <span className="text-right tabular-nums">{marks[key]}</span>
                    </label>
                  ))}
                </div>
                <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="A note for next time" aria-label="Note" className="mt-3 block w-full resize-y rounded-xl border border-foreground/20 bg-transparent px-3 py-2 text-[14px] outline-none focus:border-foreground/60" />
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={save} disabled={saving.busy} className="cursor-pointer rounded-full border-0 bg-foreground px-4 py-2 text-[14px] leading-none text-background disabled:opacity-40">
                    {saving.busy ? 'Saving…' : 'Save score'}
                  </button>
                  {saving.done ? (
                    <button type="button" onClick={() => go(Math.min(index + 1, list.length - 1))} disabled={index >= list.length - 1} className="cursor-pointer rounded-full border border-foreground/20 bg-transparent px-3 py-2 text-[14px] leading-none disabled:opacity-40">
                      Next card
                    </button>
                  ) : null}
                </div>
                {saving.done ? <p className="m-0 mt-2 text-[13px] text-emerald-800">{saving.done}</p> : null}
                {saving.error ? <p className="m-0 mt-2 text-[13px] text-red-700">Not saved: {saving.error}</p> : null}
                {history?.count ? (
                  <p className="m-0 mt-3 text-[13px] text-muted-foreground">
                    Practised {history.count} {history.count === 1 ? 'time' : 'times'}; last {history.last?.date.replace('T', ' ')}, average {history.lastAverage?.toFixed(1)}.
                  </p>
                ) : (
                  <p className="m-0 mt-3 text-[13px] text-muted-foreground">Not practised yet.</p>
                )}
              </section>
            ) : null}
          </div>
        </div>
      )}

      {stories.length && takes.length ? (
        <details data-story-tracker="" className="mt-8 rounded-2xl border border-foreground/15 px-5 py-3">
          <summary className="cursor-pointer text-[14px] font-medium">Story tracker: how often each story has been told</summary>
          <ul className="m-0 mt-3 grid list-none gap-1.5 p-0 text-[14px]">
            {[...stories]
              .sort((a, b) => (uses.get(b.id) ?? 0) - (uses.get(a.id) ?? 0))
              .map((story) => {
                const n = uses.get(story.id) ?? 0;
                const share = takes.length ? n / takes.length : 0;
                return (
                  <li key={story.id} className="grid grid-cols-[1fr_auto] items-center gap-3">
                    <span className={cn(share > 0.4 && 'font-medium text-amber-900')}>
                      {story.title}
                      {share > 0.4 ? ' · told too often' : ''}
                    </span>
                    <span className="text-muted-foreground tabular-nums">{n}</span>
                  </li>
                );
              })}
          </ul>
        </details>
      ) : null}
    </div>
  );
}

/** The back of a card: the outlines, the proof story, terms, follow-ups and the trap. */
function CardBack({ card, story, answer }: { card: RehearsalCard; story?: RehearsalStory; answer?: MyAnswer }) {
  const part = 'mt-5 block';
  const head = 'block text-[12px] font-medium tracking-[0.08em] text-muted-foreground uppercase';
  const points = (items: string[]) => (
    <span className="mt-1.5 block">
      {items.map((item, i) => (
        <span key={i} className="block pl-4 text-[15px] leading-snug before:-ml-4 before:inline-block before:w-4 before:content-['•']">{item}</span>
      ))}
    </span>
  );
  return (
    <span data-card-back="" className="block">
      {answer?.text ? (
        <span data-your-answer="" className="mt-5 block rounded-xl bg-emerald-50 px-4 py-3 text-emerald-950">
          <span className={cn(head, 'text-emerald-800')}>
            Your answer{answer.approvedOn ? `, approved ${answer.approvedOn}` : ''}
            {answer.interview && answer.interview !== 'General' ? ` · ${answer.interview.split(' - ')[0]}` : ''}
          </span>
          <span className="mt-1.5 block text-[15px] leading-snug whitespace-pre-wrap">{answer.text}</span>
        </span>
      ) : null}
      {card.short?.length ? (
        <span className={part}>
          <span className={head}>{isGlossary(card) ? 'In short' : '20 seconds'}</span>
          {points(card.short)}
        </span>
      ) : null}
      {card.long?.length ? (
        <span className={part}>
          <span className={head}>{isGlossary(card) ? 'In full' : '60–90 seconds'}</span>
          {points(card.long)}
        </span>
      ) : null}
      {story ? (
        <span className={part}>
          <span className={head}>Proof: {story.title}</span>
          <span className="mt-1.5 grid gap-1 text-[14px] leading-snug sm:grid-cols-[110px_1fr]">
            {(
              [
                ['Situation', story.situation],
                ['My role', story.myRole],
                ['Decision', story.decision],
                ['Trade-off', story.tradeoff],
                ['Outcome', story.outcome],
                ['Learned', story.learned],
              ] as const
            ).map(([name, text]) =>
              text ? (
                <span key={name} className="contents">
                  <span className="text-muted-foreground">{name}</span>
                  <span>{text}</span>
                </span>
              ) : null,
            )}
          </span>
          {story.needs?.length ? <span className="mt-1.5 block text-[13px] text-amber-800">Story still needs: {story.needs.join(' · ')}</span> : null}
        </span>
      ) : null}
      {card.terms?.length ? (
        <span className={part}>
          <span className={head}>Terms to use</span>
          <span className="mt-1.5 flex flex-wrap gap-1.5">
            {card.terms.map((term) => <span key={term} className="rounded-full bg-foreground/[0.06] px-2.5 py-1 text-[13px] leading-none">{term}</span>)}
          </span>
        </span>
      ) : null}
      {card.followUps?.length ? (
        <span className={part}>
          <span className={head}>Follow-ups to expect</span>
          {points(card.followUps)}
        </span>
      ) : null}
      {card.note ? (
        <span className="mt-5 block text-[14px] leading-snug">
          <span className="font-medium">Why this works:</span> {card.note}
        </span>
      ) : null}
      {card.trap ? (
        <span className="mt-5 block rounded-xl bg-rose-50 px-4 py-2.5 text-[14px] leading-snug text-rose-900">
          <span className="font-medium">Trap:</span> {card.trap}
        </span>
      ) : null}
      {card.market?.signal || card.market?.evidence ? (
        <span className="mt-4 block text-[13px] text-muted-foreground">
          Market signal: {card.market.signal}
          {card.market.evidence ? ` (${card.market.evidence})` : ''}
        </span>
      ) : null}
    </span>
  );
}

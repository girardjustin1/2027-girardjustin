import { useCallback, useEffect, useMemo, useState } from 'react';

import { mergeCompanyCards, NO_FILTERS, queue, readDeck, type AiResult, type FlagType, type MyAnswer, type RehearsalCard, type ScoreEntry, type Take, type TakeFlag, type Transcribe } from '@/components/rehearsal/rehearsal';
import { RehearsalDeck } from '@/components/rehearsal/rehearsal-deck';

import { fileUrl, type Application } from './archive-data';
import { VoiceInterview } from './voice-interview';

/**
 * The flash cards in Justin's tool (Dec 15 2026, spec in Profile and Team/Interview Prep/rehearsal-tool-spec.md):
 * the Interview Prep Agent's deck, his scores and his takes through the dev server (vite.config.ts, /__interview),
 * plus each application's interview-cards.json and the posting's terms from its intake.md. v2 records an answer,
 * has it written out by whisper-cli on this Mac (never a cloud service or the browser's speech API), checks it and
 * logs the take for the Prep Agent's coaching. On #/resume/tool/rehearse an Interview picker chooses General or an
 * application; an application's Rehearse tab is set to that application. Local only, like the rest of the tool.
 */

/** The posting's own terms from an intake.md: the lines under its "terms" heading, split on · , ; or bullets. */
function mirrorTermsFrom(intake: string | null | undefined): string[] {
  if (!intake) return [];
  const lines = intake.split('\n');
  const start = lines.findIndex((line) => /^#{1,4}\s.*\bterms\b/i.test(line));
  if (start < 0) return [];
  const body: string[] = [];
  for (const line of lines.slice(start + 1)) {
    if (/^#{1,4}\s/.test(line)) break;
    body.push(line.replace(/^\s*[-*]\s+/, ''));
  }
  return [...new Set(body.join(' · ').split(/\s+·\s+|;|\n/).map((term) => term.trim().replace(/[.]$/, '')).filter((term) => term && term.length <= 60))];
}

const transcribe: Transcribe = async (audio, cardId) => {
  const res = await fetch(`/__interview/recording?cardId=${encodeURIComponent(cardId)}`, { method: 'POST', headers: { 'Content-Type': 'audio/webm' }, body: audio });
  const body = (await res.json().catch(() => ({}))) as { transcript?: string; file?: string; error?: string };
  if (!res.ok || body.transcript == null) throw new Error(body.error ?? `The dev server answered ${res.status}.`);
  return { transcript: body.transcript, file: body.file };
};
const audioUrl = (file: string) => `/__interview/audio?file=${encodeURIComponent(file)}`;

export function Rehearse({ applications, only, focusId }: { applications: Application[]; only?: Application; focusId?: string }) {
  const [deck, setDeck] = useState<{ loading: boolean; error?: string; data?: ReturnType<typeof readDeck> }>({ loading: true });
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [takes, setTakes] = useState<Take[]>([]);
  const [answers, setAnswers] = useState<Record<string, MyAnswer>>({});
  const [voice, setVoice] = useState(false);
  const [picked, setPicked] = useState<string>(only?.folder ?? 'General');
  const [company, setCompany] = useState<{ folder: string; cards: RehearsalCard[]; terms: string[] }>({ folder: '', cards: [], terms: [] });

  const load = useCallback(() => {
    fetch('/__interview/deck', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : res.json().then((body: { error?: string }) => Promise.reject(new Error(body.error ?? `The dev server answered ${res.status}.`)))))
      .then((body) => setDeck({ loading: false, data: readDeck(body) }))
      .catch((error: Error) => setDeck({ loading: false, error: error.message }));
    fetch('/__interview/scores', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { entries: [] }))
      .then((body: { entries?: ScoreEntry[] }) => setScores(Array.isArray(body.entries) ? body.entries : []))
      .catch(() => setScores([]));
    fetch('/__interview/log', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { entries: [] }))
      .then((body: { entries?: Take[] }) => setTakes(Array.isArray(body.entries) ? body.entries : []))
      .catch(() => setTakes([]));
    fetch('/__interview/answers', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { answers: {} }))
      .then((body: { answers?: Record<string, MyAnswer> }) => setAnswers(body.answers && typeof body.answers === 'object' ? body.answers : {}))
      .catch(() => setAnswers({}));
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  // The interview: General, or one application with its own cards and the posting's terms.
  const app = only ?? applications.find((one) => one.folder === picked);
  const appKey = app ? `${app.folder}\n${app.files.includes('interview-cards.json')}\n${app.files.includes('intake.md')}` : '';
  useEffect(() => {
    if (!app) return;
    let live = true;
    const name = app.record.company || app.folder;
    Promise.all([
      app.files.includes('interview-cards.json')
        ? fetch(fileUrl(app.folder, 'interview-cards.json'), { cache: 'no-store' })
            .then((res) => (res.ok ? res.json() : null))
            .then((body) => readDeck(body).cards.map((card) => ({ ...card, company: name })))
            .catch(() => [] as RehearsalCard[])
        : Promise.resolve([] as RehearsalCard[]),
      app.files.includes('intake.md') ? fetch(fileUrl(app.folder, 'intake.md'), { cache: 'no-store' }).then((res) => (res.ok ? res.text() : '')).catch(() => '') : Promise.resolve(''),
    ]).then(([cards, intake]) => live && setCompany({ folder: app.folder, cards, terms: mirrorTermsFrom(intake) }));
    return () => {
      live = false;
    };
    // appKey stands for `app`, which is rebuilt on every read of the archive.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appKey]);
  const mine = app && company.folder === app.folder ? company : { folder: '', cards: [], terms: [] };

  const cards = useMemo(() => mergeCompanyCards(deck.data?.cards ?? [], mine.cards), [deck.data, mine.cards]);
  const saveScore = async (entry: ScoreEntry) => {
    const res = await fetch('/__interview/score', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(entry) });
    const body = (await res.json().catch(() => ({}))) as { entry?: ScoreEntry; error?: string };
    if (!res.ok || !body.entry) throw new Error(body.error ?? `The dev server answered ${res.status}.`);
    setScores((was) => [...was, body.entry!]);
  };
  const saveTake = async (take: Take) => {
    const res = await fetch('/__interview/log', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(take) });
    const body = (await res.json().catch(() => ({}))) as { ok?: boolean; id?: string; error?: string };
    if (!res.ok || !body.ok) throw new Error(body.error ?? `The dev server answered ${res.status}.`);
    setTakes((was) => [...was, { ...take, id: body.id, flags: [] }]);
    return body.id;
  };
  const post = async <T,>(url: string, payload: unknown) => {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const body = (await res.json().catch(() => ({}))) as T & { error?: string };
    if (!res.ok) throw new Error(body.error ?? `The dev server answered ${res.status}.`);
    return body;
  };
  const useAnswer = async (cardId: string, takeId: string, text: string) => {
    const body = await post<{ answer: MyAnswer }>('/__interview/answer', { cardId, takeId, text, interview: app ? app.folder : 'General' });
    setAnswers((was) => ({ ...was, [cardId]: body.answer }));
  };
  // v4: the AI scorer (Justin's own Claude Code, run by the dev server) scores every take; the verdict goes on the take.
  const scoreTake = async (takeId: string, input: Record<string, unknown>, followUp?: number) => {
    const body = await post<{ ai: AiResult; row?: ScoreEntry | null }>('/__interview/ai-score', { takeId, input, followUp });
    setTakes((was) =>
      was.map((one) => {
        if (one.id !== takeId) return one;
        if (followUp == null) return { ...one, ai: body.ai, aiError: undefined };
        return { ...one, followUps: (one.followUps ?? []).map((fu, i) => (i === followUp ? { ...fu, ai: body.ai } : fu)) };
      }),
    );
    if (body.row) setScores((was) => [...was, body.row!]);
    return body.ai;
  };
  const addFollowUp = async (takeId: string, followUp: NonNullable<Take['followUps']>[number]) => {
    const body = await post<{ index: number }>('/__interview/followup', { takeId, followUp });
    setTakes((was) => was.map((one) => (one.id === takeId ? { ...one, followUps: [...(one.followUps ?? []), followUp] } : one)));
    return body.index;
  };
  const flagTake = async (takeId: string, type: FlagType, note: string) => {
    const body = await post<{ flag: TakeFlag }>('/__interview/flag', { takeId, type, note });
    setTakes((was) => was.map((one) => (one.id === takeId ? { ...one, flags: [...(one.flags ?? []), body.flag] } : one)));
  };

  if (deck.loading) return <p className="m-0 text-[15px] text-muted-foreground">Reading the deck…</p>;
  if (deck.error) return <p className="m-0 max-w-[70ch] rounded-2xl border border-dashed border-foreground/20 px-5 py-4 text-[15px] text-muted-foreground">No deck to show: {deck.error} The Interview Prep Agent keeps it in Profile and Team/Interview Prep/interview-deck.json.</p>;
  const interview = app ? app.folder : 'General';
  // Deep links: #/resume/tool/rehearse/<cardId>, or #/resume/tool/<folder>/rehearse/<cardId> on an application's tab.
  const base = only ? `#/resume/tool/${encodeURIComponent(only.folder)}/rehearse` : '#/resume/tool/rehearse';
  const linkFor = (cardId: string) => `${window.location.origin}${window.location.pathname}${base}/${encodeURIComponent(cardId)}`;
  // The address follows the card on screen (without a new history entry), so a copied address points at it too.
  const onCardChange = (cardId: string) => window.history.replaceState(null, '', `${base}/${encodeURIComponent(cardId)}`);
  return (
    <div>
      {!only ? (
        <label className="mb-6 flex flex-wrap items-center gap-3 text-[15px]">
          <span className="font-medium">Interview</span>
          <select value={picked} onChange={(e) => setPicked(e.target.value)} className="rounded-full border border-foreground/20 bg-transparent px-3 py-1.5 text-[14px] outline-none focus:border-foreground/60">
            <option value="General">General</option>
            {applications.map((one) => (
              <option key={one.folder} value={one.folder}>
                {one.record.company || one.folder}
                {one.record.title ? `, ${one.record.title}` : ''}
              </option>
            ))}
          </select>
          {app && !app.files.includes('interview-cards.json') ? <span className="text-[13px] text-muted-foreground">No company cards yet; the general deck with this posting's terms.</span> : null}
        </label>
      ) : null}
      <div role="tablist" aria-label="How to practise" className="mb-6 flex gap-1">
        {(
          [
            [false, 'Cards'],
            [true, 'Voice interview'],
          ] as const
        ).map(([on, name]) => (
          <button key={name} type="button" role="tab" aria-selected={voice === on} onClick={() => setVoice(on)} className={`cursor-pointer rounded-full border px-3.5 py-2 text-[14px] leading-none ${voice === on ? 'border-foreground bg-foreground text-background' : 'border-foreground/20 bg-transparent text-foreground hover:border-foreground/50'}`}>
            {name}
          </button>
        ))}
      </div>
      {voice ? (
        <VoiceInterview
          interview={interview}
          cards={cards}
          stories={deck.data?.stories ?? []}
          takes={takes}
          neverSay={deck.data?.neverSay ?? []}
          postingTerms={mine.terms}
          order={queue(cards, deck.data?.stories ?? [], scores, 'all', NO_FILTERS).map((card) => card.id)}
          logTake={saveTake}
          addFollowUp={addFollowUp}
          scoreTake={scoreTake}
          linkFor={(cardId) => `${base}/${encodeURIComponent(cardId)}`}
        />
      ) : (
      <RehearsalDeck
        key={`${deck.data?.updated}-${cards.length}-${interview}-${focusId ?? ''}`}
        focusId={focusId}
        linkFor={linkFor}
        onCardChange={onCardChange}
        title={only ? undefined : 'Rehearse'}
        cards={cards}
        stories={deck.data?.stories ?? []}
        scores={scores}
        onScore={saveScore}
        transcribe={transcribe}
        onTake={saveTake}
        answers={answers}
        onUseAnswer={useAnswer}
        onFlag={flagTake}
        scoreTake={scoreTake}
        onFollowUp={addFollowUp}
        takes={takes}
        neverSay={deck.data?.neverSay}
        fillers={deck.data?.fillers}
        interview={interview}
        mirrorTerms={mine.terms}
        audioUrl={audioUrl}
        initialFilters={app && mine.cards.length ? { company: app.record.company || app.folder } : undefined}
      />
      )}
      <p className="m-0 mt-8 text-[13px] text-muted-foreground">
        {deck.data?.cards.length ?? 0} deck cards{mine.cards.length ? `, ${mine.cards.length} company cards` : ''}, {deck.data?.stories.length ?? 0} stories, {takes.length} takes logged{deck.data?.updated ? `; deck updated ${deck.data.updated}` : ''}. Recordings, words and scores stay in Profile and Team/Interview Prep on this Mac. Each take's words go to your own Claude Code to be scored (about $0.04 a take); say “coach my last session” to the Interview Prep Agent.{' '}
        <button type="button" onClick={load} className="cursor-pointer border-0 bg-transparent p-0 text-[13px] underline underline-offset-2">
          Read the deck again
        </button>
      </p>
    </div>
  );
}

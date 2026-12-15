import { useCallback, useEffect, useMemo, useState } from 'react';

import { mergeCompanyCards, readDeck, type RehearsalCard, type ScoreEntry } from '@/components/rehearsal/rehearsal';
import { RehearsalDeck } from '@/components/rehearsal/rehearsal-deck';

import { fileUrl, type Application } from './archive-data';

/**
 * The flash cards in Justin's tool (Dec 15 2026, spec in Profile and Team/Interview Prep/rehearsal-tool-spec.md):
 * the Interview Prep Agent's deck and his scores through the dev server (vite.config.ts, /__interview), plus each
 * application's interview-cards.json. On #/resume/tool/rehearse, the whole deck with every company's cards; on an
 * application's Rehearse tab, the deck with that company's cards over it. Local only, like the rest of the tool.
 */
export function Rehearse({ applications, only }: { applications: Application[]; only?: Application }) {
  const [deck, setDeck] = useState<{ loading: boolean; error?: string; data?: ReturnType<typeof readDeck> }>({ loading: true });
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [company, setCompany] = useState<RehearsalCard[]>([]);

  const load = useCallback(() => {
    fetch('/__interview/deck', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : res.json().then((body: { error?: string }) => Promise.reject(new Error(body.error ?? `The dev server answered ${res.status}.`)))))
      .then((body) => setDeck({ loading: false, data: readDeck(body) }))
      .catch((error: Error) => setDeck({ loading: false, error: error.message }));
    fetch('/__interview/scores', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { entries: [] }))
      .then((body: { entries?: ScoreEntry[] }) => setScores(Array.isArray(body.entries) ? body.entries : []))
      .catch(() => setScores([]));
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  // Company cards: the one application's on its tab, every application's on the full deck.
  const sources = useMemo(() => (only ? [only] : applications).filter((app) => app.files.includes('interview-cards.json')), [applications, only]);
  const sourceKey = sources.map((app) => app.folder).join('\n');
  useEffect(() => {
    let live = true;
    Promise.all(
      sources.map((app) =>
        fetch(fileUrl(app.folder, 'interview-cards.json'), { cache: 'no-store' })
          .then((res) => (res.ok ? res.json() : null))
          .then((body) => readDeck(body).cards.map((card) => ({ ...card, company: app.record.company || app.folder })))
          .catch(() => [] as RehearsalCard[]),
      ),
    ).then((lists) => live && setCompany(lists.flat()));
    return () => {
      live = false;
    };
    // sourceKey stands for `sources`, which is rebuilt on every read of the archive.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceKey]);

  const cards = useMemo(() => mergeCompanyCards(deck.data?.cards ?? [], company), [deck.data, company]);
  const save = async (entry: ScoreEntry) => {
    const res = await fetch('/__interview/score', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(entry) });
    const body = (await res.json().catch(() => ({}))) as { entry?: ScoreEntry; error?: string };
    if (!res.ok || !body.entry) throw new Error(body.error ?? `The dev server answered ${res.status}.`);
    setScores((was) => [...was, body.entry!]);
  };

  if (deck.loading) return <p className="m-0 text-[15px] text-muted-foreground">Reading the deck…</p>;
  if (deck.error) return <p className="m-0 max-w-[70ch] rounded-2xl border border-dashed border-foreground/20 px-5 py-4 text-[15px] text-muted-foreground">No deck to show: {deck.error} The Interview Prep Agent keeps it in Profile and Team/Interview Prep/interview-deck.json.</p>;
  return (
    <div>
      <RehearsalDeck
        key={`${deck.data?.updated}-${cards.length}`}
        title={only ? undefined : 'Rehearse'}
        cards={cards}
        stories={deck.data?.stories ?? []}
        scores={scores}
        onScore={save}
        initialFilters={only && company.length ? { company: only.record.company || only.folder } : undefined}
      />
      <p className="m-0 mt-8 text-[13px] text-muted-foreground">
        {deck.data?.cards.length ?? 0} deck cards{company.length ? `, ${company.length} company cards` : ''}, {deck.data?.stories.length ?? 0} stories{deck.data?.updated ? `; deck updated ${deck.data.updated}` : ''}. Scores are saved to rehearsal-scores.json, where the Interview Prep Agent reads the weak spots.{' '}
        <button type="button" onClick={load} className="cursor-pointer border-0 bg-transparent p-0 text-[13px] underline underline-offset-2">
          Read the deck again
        </button>
      </p>
    </div>
  );
}

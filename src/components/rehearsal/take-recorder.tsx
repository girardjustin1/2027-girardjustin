import { useEffect, useRef, useState } from 'react';
import { Flag, Mic, Square } from 'lucide-react';

import { cn } from '@/lib/utils';

import { checkTake, FLAG_TYPES, type FlagType, type NeverSay, type RehearsalCard, type TakeChecks, type TakeFlag, type Transcribe } from './rehearsal';

export type TakeResult = { seconds: number; transcript: string; file?: string; checks: TakeChecks };

/**
 * Records one spoken answer with the browser's microphone (no camera), hands the audio to `transcribe` (Justin's
 * tool sends it to his own Mac's whisper-cli; nothing leaves the machine) and shows the instant checks on the words
 * that come back. `onStart` and `onStop` let the deck's timer run with the recording.
 */
export function TakeRecorder({
  card,
  target,
  transcribe,
  neverSay,
  fillers,
  label = 'Record your answer',
  onStart,
  onStop,
  onResult,
}: {
  card: RehearsalCard;
  target: number;
  transcribe: Transcribe;
  neverSay?: NeverSay[];
  fillers?: string[];
  label?: string;
  onStart?: () => void;
  onStop?: () => void;
  onResult: (result: TakeResult) => void;
}) {
  const [state, setState] = useState<{ phase: 'idle' | 'recording' | 'transcribing' | 'error'; error?: string }>({ phase: 'idle' });
  const recorder = useRef<MediaRecorder | null>(null);
  const started = useRef(0);
  // Let go of the microphone if the card changes mid-recording.
  useEffect(
    () => () => {
      recorder.current?.stream.getTracks().forEach((track) => track.stop());
    },
    [],
  );

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      const type = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : 'audio/webm';
      const media = new MediaRecorder(stream, { mimeType: type });
      const chunks: Blob[] = [];
      media.ondataavailable = (event) => event.data.size && chunks.push(event.data);
      media.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const seconds = Math.max(1, Math.round((Date.now() - started.current) / 1000));
        setState({ phase: 'transcribing' });
        transcribe(new Blob(chunks, { type: 'audio/webm' }), card.id)
          .then(({ transcript, file }) => {
            setState({ phase: 'idle' });
            onResult({ seconds, transcript, file, checks: checkTake(transcript, seconds, target, card, neverSay, fillers) });
          })
          .catch((error: Error) => setState({ phase: 'error', error: error.message }));
      };
      recorder.current = media;
      started.current = Date.now();
      media.start();
      setState({ phase: 'recording' });
      onStart?.();
    } catch (error) {
      setState({ phase: 'error', error: (error as Error).message || 'The microphone is not available.' });
    }
  };
  const stop = () => {
    recorder.current?.stop();
    onStop?.();
  };

  return (
    <div data-recorder={state.phase} className="flex flex-wrap items-center gap-3">
      {state.phase === 'recording' ? (
        <button type="button" onClick={stop} className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-rose-600 px-4 py-2.5 text-[14px] leading-none font-medium text-white">
          <Square aria-hidden="true" className="size-3.5 fill-current" /> Stop and check
          <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-white" />
        </button>
      ) : (
        <button type="button" onClick={start} disabled={state.phase === 'transcribing'} className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-foreground px-4 py-2.5 text-[14px] leading-none font-medium text-background disabled:opacity-40">
          <Mic aria-hidden="true" className="size-4" /> {label}
        </button>
      )}
      {state.phase === 'transcribing' ? <span className="text-[14px] text-muted-foreground">Writing out what you said, on this Mac…</span> : null}
      {state.phase === 'error' ? <span className="text-[14px] text-red-700">{state.error}</span> : null}
    </div>
  );
}

/** The instant checks on one take, at a glance. */
export function TakeChecksView({ checks, transcript, audioUrl }: { checks: TakeChecks; transcript: string; audioUrl?: string }) {
  const pace = checks.wpm === 0 ? 'none' : checks.wpm < 130 ? 'slow' : checks.wpm > 160 ? 'fast' : 'good';
  const long = checks.seconds > checks.target;
  const chip = (good: boolean) => cn('rounded-full px-2.5 py-1 text-[12px] leading-none tabular-nums', good ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-950');
  const fillerTotal = checks.fillers.reduce((n, row) => n + row.count, 0);
  return (
    <div data-take-checks="" className="grid gap-3 text-[14px] leading-snug">
      <p className="m-0 flex flex-wrap gap-1.5">
        <span className={chip(!long)}>{checks.seconds} s of {checks.target} s{long ? `, ${checks.seconds - checks.target} s over` : ''}</span>
        <span className={chip(pace === 'good')}>
          {checks.wpm} words a minute{pace === 'slow' ? ', slow' : pace === 'fast' ? ', fast' : ''}
        </span>
        <span className={chip(fillerTotal <= 2)}>
          {fillerTotal} {fillerTotal === 1 ? 'filler' : 'fillers'}
          {checks.fillers.length ? `: ${checks.fillers.map((row) => `${row.word} ×${row.count}`).join(', ')}` : ''}
        </span>
        <span className={chip(checks.opensWithPoint)}>{checks.opensWithPoint ? 'Opens with a point' : 'Opens with a run-up'}</span>
        {checks.termsUsed.length + checks.termsMissed.length ? (
          <span className={chip(checks.termsMissed.length === 0)}>
            Terms {checks.termsUsed.length} of {checks.termsUsed.length + checks.termsMissed.length}
          </span>
        ) : null}
      </p>
      {checks.neverSay.length ? (
        <ul data-never-say="" className="m-0 grid list-none gap-1 rounded-xl bg-rose-50 px-4 py-2.5 text-rose-900">
          {checks.neverSay.map((hit, i) => (
            <li key={i}>
              <span className="font-medium">Never say “{hit.said}”</span>
              {hit.why ? `: ${hit.why}` : ''}
            </li>
          ))}
        </ul>
      ) : null}
      {checks.termsMissed.length ? <p className="m-0 text-muted-foreground">Terms not used: {checks.termsMissed.join(', ')}</p> : null}
      <blockquote className="m-0 border-l-2 border-foreground/20 pl-3 text-foreground/85">{transcript || <span className="text-muted-foreground">Nothing was heard.</span>}</blockquote>
      {audioUrl ? <audio controls src={audioUrl} className="h-9 w-full max-w-[420px]" /> : null}
    </div>
  );
}

/**
 * What Justin can do with a logged take (v3): make it his answer for the card (the words start as the transcript and
 * he edits them before saving), or flag it for the agents (a new fact, wording, a correction or a gap) with a note.
 */
export function TakeActions({
  transcript,
  flags = [],
  onUse,
  onFlag,
}: {
  transcript: string;
  flags?: TakeFlag[];
  onUse?: (text: string) => Promise<void> | void;
  onFlag?: (type: FlagType, note: string) => Promise<void> | void;
}) {
  const [open, setOpen] = useState<'answer' | 'flag' | null>(null);
  const [text, setText] = useState(transcript);
  const [type, setType] = useState<FlagType>('new-fact');
  const [note, setNote] = useState('');
  const [state, setState] = useState<{ busy?: boolean; done?: string; error?: string }>({});
  const go = (work: Promise<void> | void, done: string) => {
    setState({ busy: true });
    Promise.resolve(work)
      .then(() => {
        setState({ done });
        setOpen(null);
        setNote('');
      })
      .catch((error: Error) => setState({ error: error.message }));
  };
  const pill = (on: boolean) => cn('inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] leading-none', on ? 'border-foreground bg-foreground text-background' : 'border-foreground/20 bg-transparent hover:border-foreground/50');
  if (!onUse && !onFlag) return null;
  return (
    <div data-take-actions="" className="grid gap-2.5">
      <div className="flex flex-wrap items-center gap-2">
        {onUse ? (
          <button type="button" aria-expanded={open === 'answer'} onClick={() => setOpen(open === 'answer' ? null : 'answer')} className={pill(open === 'answer')}>
            Use as my answer
          </button>
        ) : null}
        {onFlag ? (
          <button type="button" aria-expanded={open === 'flag'} onClick={() => setOpen(open === 'flag' ? null : 'flag')} className={pill(open === 'flag')}>
            <Flag aria-hidden="true" className="size-3.5" /> Flag for agents
          </button>
        ) : null}
        {flags.map((flag, i) => (
          <span key={i} title={flag.note} className="rounded-full bg-sky-100 px-2.5 py-1 text-[12px] leading-none text-sky-900">
            Flagged: {FLAG_TYPES.find((one) => one.id === flag.type)?.label ?? flag.type}
          </span>
        ))}
        {state.done ? <span className="text-[13px] text-emerald-800">{state.done}</span> : null}
        {state.error ? <span className="text-[13px] text-red-700">Not saved: {state.error}</span> : null}
      </div>
      {open === 'answer' && onUse ? (
        <div className="grid gap-2">
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={5} aria-label="Your answer, as the agents will read it" className="block w-full resize-y rounded-xl border border-foreground/20 bg-transparent px-3 py-2.5 text-[14px] leading-relaxed outline-none focus:border-foreground/60" />
          <p className="m-0 flex flex-wrap items-center gap-3 text-[13px] text-muted-foreground">
            <button type="button" disabled={state.busy || !text.trim()} onClick={() => go(onUse(text.trim()), 'Saved as your answer')} className="cursor-pointer rounded-full border-0 bg-foreground px-3.5 py-1.5 text-[13px] leading-none text-background disabled:opacity-40">
              Save as my answer
            </button>
            Starts as what you said; tidy it first. It replaces the card's answer, and the old one is kept.
          </p>
        </div>
      ) : null}
      {open === 'flag' && onFlag ? (
        <div className="flex flex-wrap items-center gap-2">
          <select value={type} onChange={(e) => setType(e.target.value as FlagType)} aria-label="Flag type" className="rounded-full border border-foreground/20 bg-transparent px-3 py-1.5 text-[13px]">
            {FLAG_TYPES.map((one) => (
              <option key={one.id} value={one.id}>
                {one.label}
              </option>
            ))}
          </select>
          <input type="text" value={note} onChange={(e) => setNote(e.target.value)} placeholder="What should the agents know?" aria-label="Flag note" className="min-w-[220px] flex-1 rounded-full border border-foreground/20 bg-transparent px-3 py-1.5 text-[13px] outline-none focus:border-foreground/60" />
          <button type="button" disabled={state.busy || !note.trim()} onClick={() => go(onFlag(type, note.trim()), 'Flagged for the agents')} className="cursor-pointer rounded-full border-0 bg-foreground px-3.5 py-1.5 text-[13px] leading-none text-background disabled:opacity-40">
            Send flag
          </button>
        </div>
      ) : null}
    </div>
  );
}

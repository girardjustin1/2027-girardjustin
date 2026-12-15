import { useEffect, useRef, useState } from 'react';
import { Mic, Square } from 'lucide-react';

import { cn } from '@/lib/utils';

import { checkTake, type NeverSay, type RehearsalCard, type TakeChecks, type Transcribe } from './rehearsal';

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

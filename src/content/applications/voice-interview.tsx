import { useRef, useState } from 'react';
import { ConversationProvider, useConversation } from '@elevenlabs/react';
import { Mic, PhoneOff } from 'lucide-react';

import { AiResultView } from '@/components/rehearsal/ai-score';
import { checkTake, localStamp, scoreInput, type AiResult, type NeverSay, type RehearsalCard, type RehearsalStory, type ScoreTake, type Take } from '@/components/rehearsal/rehearsal';
import { cn } from '@/lib/utils';

/**
 * v5 (Dec 15 2026): a spoken mock interview with the Interview Prep Agent's ElevenLabs agent, inside Rehearse. The dev
 * server picks up to six questions that are safe to read out (never a private card or one that matches the deck's
 * privatePatterns) and hands back a signed URL; the key stays on the server. When the call ends, the server fetches
 * the conversation, pairs each question with his answer and any follow-ups, and each one is logged as a take
 * (source "voice-mock", no audio) and scored by the same local Claude scorer as recorded takes.
 */
type PlanItem = { n: number; cardId: string; question: string };
type Segment = { cardId: string; question: string; transcript: string; seconds: number; followUps: { question: string; transcript: string; seconds: number }[] };
type Result = { segment: Segment; takeId?: string; ai?: AiResult; error?: string };

export type VoiceInterviewProps = {
  interview: string;
  round?: string;
  cards: RehearsalCard[];
  stories: RehearsalStory[];
  takes: Take[];
  neverSay: NeverSay[];
  postingTerms: string[];
  /** Card ids in the order to ask them (weakest first); the server keeps only the safe ones. */
  order: string[];
  logTake: (take: Take) => Promise<string | void>;
  addFollowUp: (takeId: string, followUp: NonNullable<Take['followUps']>[number]) => Promise<number>;
  scoreTake: ScoreTake;
  linkFor: (cardId: string) => string;
};

export function VoiceInterview(props: VoiceInterviewProps) {
  return (
    <ConversationProvider>
      <VoiceCall {...props} />
    </ConversationProvider>
  );
}

function VoiceCall({ interview, round, cards, stories, takes, neverSay, postingTerms, order, logTake, addFollowUp, scoreTake, linkFor }: VoiceInterviewProps) {
  const [plan, setPlan] = useState<PlanItem[]>([]);
  const [lines, setLines] = useState<{ who: 'ai' | 'user'; text: string }[]>([]);
  const [phase, setPhase] = useState<'idle' | 'starting' | 'live' | 'processing' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const [results, setResults] = useState<Result[]>([]);
  const conversationId = useRef('');
  const planRef = useRef<PlanItem[]>([]);

  const finish = async () => {
    setPhase('processing');
    try {
      const res = await fetch('/__interview/voice/finish', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ conversationId: conversationId.current, plan: planRef.current }) });
      const body = (await res.json()) as { segments?: Segment[]; error?: string };
      if (!res.ok || !body.segments) throw new Error(body.error ?? `The dev server answered ${res.status}.`);
      const list: Result[] = body.segments.map((segment) => ({ segment }));
      setResults(list);
      if (!list.length) {
        setPhase('done');
        return;
      }
      // Log and score each answer in turn, so the scores read the takes before them.
      for (let i = 0; i < list.length; i++) {
        const { segment } = list[i];
        const card = cards.find((one) => one.id === segment.cardId) ?? { id: segment.cardId, question: segment.question };
        const story = card.storyId ? stories.find((one) => one.id === card.storyId) : undefined;
        try {
          const checks = checkTake(segment.transcript, segment.seconds, 90, card, neverSay);
          const takeId = await logTake({ cardId: card.id, question: segment.question, interview, date: localStamp(), mode: '90s', source: 'voice-mock', seconds: segment.seconds, transcript: segment.transcript, checks, storyId: card.storyId });
          if (typeof takeId !== 'string') throw new Error('The take was not logged.');
          const ai = await scoreTake(takeId, scoreInput({ card, story, mode: '90s', target: 90, seconds: segment.seconds, transcript: segment.transcript, neverSay, interview, postingTerms, takes }));
          for (const fu of segment.followUps) {
            const index = await addFollowUp(takeId, { question: fu.question, seconds: fu.seconds, transcript: fu.transcript, checks: checkTake(fu.transcript, fu.seconds, 90, { ...card, terms: [] }, neverSay) });
            await scoreTake(takeId, scoreInput({ card, story, question: fu.question, mode: '90s', target: 90, seconds: fu.seconds, transcript: fu.transcript, neverSay, interview, postingTerms, takes }), index).catch(() => undefined);
          }
          list[i] = { ...list[i], takeId, ai };
        } catch (e) {
          list[i] = { ...list[i], error: (e as Error).message };
        }
        setResults([...list]);
      }
      setPhase('done');
    } catch (e) {
      setError((e as Error).message);
      setPhase('error');
    }
  };

  const conversation = useConversation({
    onConnect: ({ conversationId: id }) => {
      conversationId.current = id;
      setPhase('live');
    },
    onMessage: ({ source, message }) => setLines((was) => [...was, { who: source === 'user' ? 'user' : 'ai', text: message }]),
    onDisconnect: () => {
      if (conversationId.current) void finish();
      else setPhase('idle');
    },
    onError: (message) => {
      setError(String(message));
      setPhase('error');
    },
  });

  const start = async () => {
    setPhase('starting');
    setError('');
    setLines([]);
    setResults([]);
    conversationId.current = '';
    try {
      const res = await fetch('/__interview/voice/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ interview, round, cardIds: order }) });
      const body = (await res.json()) as { signedUrl?: string; plan?: PlanItem[]; dynamicVariables?: Record<string, string>; error?: string };
      if (!res.ok || !body.signedUrl || !body.plan) throw new Error(body.error ?? `The dev server answered ${res.status}.`);
      setPlan(body.plan);
      planRef.current = body.plan;
      await navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => stream.getTracks().forEach((track) => track.stop()));
      conversation.startSession({ signedUrl: body.signedUrl, connectionType: 'websocket', dynamicVariables: body.dynamicVariables });
    } catch (e) {
      setError((e as Error).message);
      setPhase('error');
    }
  };

  return (
    <section aria-label="Voice interview" data-voice-interview={phase} className="grid gap-5">
      <div className="rounded-2xl border border-foreground/15 px-5 py-4 text-[14px] leading-snug">
        <p className="m-0 text-[15px] font-medium">A spoken mock interview</p>
        <p className="m-0 mt-1 text-muted-foreground">
          The interviewer asks up to six questions from this deck, weakest first, and follows up. Private cards and anything about pay, leaving or overlap stay out of it. What you say goes to ElevenLabs (audio isn't kept) and then to Claude for scoring; each answer is logged as a take on its card.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {phase === 'live' ? (
            <button type="button" onClick={() => conversation.endSession()} className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-rose-600 px-4 py-2.5 text-[14px] leading-none font-medium text-white">
              <PhoneOff aria-hidden="true" className="size-4" /> End the interview
            </button>
          ) : (
            <button type="button" onClick={start} disabled={phase === 'starting' || phase === 'processing'} className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-foreground px-4 py-2.5 text-[14px] leading-none font-medium text-background disabled:opacity-40">
              <Mic aria-hidden="true" className="size-4" /> {phase === 'done' ? 'Start another' : 'Start the interview'}
            </button>
          )}
          {phase === 'starting' ? <span className="text-muted-foreground">Connecting…</span> : null}
          {phase === 'live' ? <span className="text-muted-foreground">{conversation.isSpeaking ? 'The interviewer is speaking' : 'Listening to you'}</span> : null}
          {phase === 'processing' ? <span className="text-muted-foreground">Writing up the answers and scoring them…</span> : null}
          {error ? <span className="text-red-700">{error}</span> : null}
        </div>
      </div>

      {plan.length ? (
        <div>
          <p className="m-0 text-[12px] font-medium tracking-[0.08em] text-muted-foreground uppercase">Questions planned</p>
          <ol className="m-0 mt-2 grid gap-1 pl-5 text-[14px]">
            {plan.map((q) => (
              <li key={q.cardId}>
                {q.question} <a href={linkFor(q.cardId)} className="text-[12px] text-muted-foreground underline underline-offset-2">{q.cardId}</a>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {lines.length ? (
        <div data-voice-transcript="" className="grid max-h-[360px] gap-2 overflow-y-auto rounded-2xl bg-foreground/[0.03] px-4 py-3 text-[14px] leading-snug">
          {lines.map((line, i) => (
            <p key={i} className={cn('m-0', line.who === 'user' ? 'text-foreground' : 'text-muted-foreground')}>
              <span className="font-medium">{line.who === 'user' ? 'You' : 'Interviewer'}:</span> {line.text}
            </p>
          ))}
        </div>
      ) : null}

      {results.length ? (
        <div className="grid gap-4">
          <p className="m-0 text-[12px] font-medium tracking-[0.08em] text-muted-foreground uppercase">Your answers, scored</p>
          {results.map((result) => (
            <div key={result.segment.cardId} className="grid gap-2">
              <p className="m-0 text-[15px] font-medium">
                {result.segment.question} <a href={linkFor(result.segment.cardId)} className="text-[12px] font-normal text-muted-foreground underline underline-offset-2">open the card</a>
              </p>
              <blockquote className="m-0 border-l-2 border-foreground/20 pl-3 text-[14px] text-foreground/85">{result.segment.transcript}</blockquote>
              {result.ai ? <AiResultView ai={result.ai} /> : result.error ? <p className="m-0 text-[13px] text-amber-900">Not scored: {result.error}</p> : <p className="m-0 text-[13px] text-muted-foreground">Scoring…</p>}
            </div>
          ))}
        </div>
      ) : phase === 'done' ? (
        <p className="m-0 text-[14px] text-muted-foreground">No answers came through from that call.</p>
      ) : null}
    </section>
  );
}

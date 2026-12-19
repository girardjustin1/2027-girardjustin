import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';

import { cn } from '@/lib/utils';

import { useFile, type Application } from './archive-data';

/**
 * Prospects (Dec 18 2026, Justin: "start finding prospects, their backgrounds, and draft messages with their background
 * info as part of the #/resume/tool per application"). The inbox agent writes a folder's prospects.json: the people
 * worth a short note about this job (hiring manager, a designer or lead on the team), their public professional
 * background, a verified work email, and a drafted message built only from his record and checked with Walter.
 * Read only here. Nothing is sent: "Open in email" hands the draft to his own mail app, and he sends it himself.
 */

type Source = { label?: string; url?: string };
/** One more way to write the note (Dec 18 2026): v1 observation-led, v2 idea-led, v3 fit to the person. The first note in `message` is v0. */
type NoteVersion = {
  id: string;
  label?: string;
  approach?: string;
  words?: number;
  channel?: string;
  subject?: string;
  body?: string;
  walter?: number | null;
  facts?: string[];
  observedFrom?: Source[];
  needsPrototype?: boolean;
  /** What he must build or check before sending this version. */
  flags?: string;
  status?: string;
};

const versionLabel = (version: NoteVersion) =>
  version.id === 'v0' ? 'v0 · first draft' : `${version.id.split('-')[0]} · ${version.label ?? ({ observation: 'Observation-led', idea: 'Idea-led', 'person-fit': 'Fit to the person' } as Record<string, string>)[version.id.split('-').slice(1).join('-')] ?? version.id}`;

type Prospect = {
  id: string;
  name: string;
  title?: string;
  kind?: string;
  why?: string;
  linkedin?: string;
  email?: string;
  emailVerified?: boolean;
  /** Anything to know about the email, or why there is none ("verified at caqh.org, the old name", "LinkedIn only"). */
  emailNote?: string;
  location?: string;
  background?: string[];
  hook?: string;
  sources?: Source[];
  message?: { channel?: string; subject?: string; body?: string; walter?: number | null; facts?: string[]; status?: string };
  /** The research-led rewrites (v1-observation, v2-idea, v3-person-fit); `message` stays v0. Written by the Copywriter. */
  messageVersions?: NoteVersion[];
  /** The version Justin picked, by id; absent means v0. */
  selectedVersion?: string;
  followUp?: string;
};
type ProspectsFile = {
  by?: string;
  updatedOn?: string;
  rule?: string;
  credits?: string;
  prospects?: Prospect[];
  alsoFound?: { name: string; title?: string; linkedin?: string }[];
  notFound?: string;
};

const label = 'm-0 text-[12px] font-medium tracking-[0.08em] text-muted-foreground uppercase';
const card = 'rounded-2xl border border-foreground/15 px-5 py-4';
const pill = 'inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-transparent px-4 py-2.5 text-[14px] leading-none no-underline hover:border-foreground/50';

function read(text: string | null | undefined): { data?: ProspectsFile; error?: string } {
  if (text == null) return {};
  try {
    const data = JSON.parse(text) as ProspectsFile;
    if (!Array.isArray(data.prospects)) return { error: 'prospects.json has no "prospects" list.' };
    return { data };
  } catch (e) {
    return { error: `prospects.json does not parse: ${(e as Error).message}` };
  }
}

export function ProspectsTab({ app, version }: { app: Application; version: number }) {
  const has = app.files.includes('prospects.json');
  const text = useFile(app.folder, has ? 'prospects.json' : undefined, version);
  if (!has) {
    return (
      <p className="m-0 max-w-[70ch] rounded-2xl border border-dashed border-foreground/20 px-5 py-4 text-[15px] text-muted-foreground">
        No prospects yet. Ask the inbox agent to find the people for this job: it writes prospects.json with their background, a verified email and a drafted note.
      </p>
    );
  }
  if (text === undefined) return null;
  const { data, error } = read(text);
  if (error || !data) return <p className="m-0 rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-800">{error}</p>;
  return (
    <div className="grid max-w-[90ch] gap-8">
      {data.rule ? <p className="m-0 rounded-2xl bg-amber-50 px-5 py-4 text-[15px] text-amber-950">{data.rule}</p> : null}
      <p className="m-0 text-[13px] text-muted-foreground">
        {[data.by && `By the ${data.by}`, data.updatedOn, data.credits].filter(Boolean).join(' · ')}
      </p>
      {(data.prospects ?? []).map((prospect) => (
        <ProspectCard key={prospect.id} prospect={prospect} />
      ))}
      {data.alsoFound?.length ? (
        <section aria-labelledby="also-found">
          <h2 id="also-found" className={label}>Also at the company</h2>
          <ul className="m-0 mt-3 grid list-disc gap-1.5 pl-5 text-[15px]">
            {data.alsoFound.map((person) => (
              <li key={person.name}>
                {person.linkedin ? (
                  <a href={person.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    {person.name}
                  </a>
                ) : (
                  person.name
                )}
                {person.title ? <span className="text-muted-foreground"> · {person.title}</span> : null}
              </li>
            ))}
          </ul>
          {data.notFound ? <p className="m-0 mt-3 text-[14px] text-muted-foreground">{data.notFound}</p> : null}
        </section>
      ) : null}
    </div>
  );
}

function ProspectCard({ prospect }: { prospect: Prospect }) {
  const [copied, setCopied] = useState<'' | 'email' | 'message'>('');
  // v0 is the note as first drafted; the versions after it are the research-led rewrites, picked one at a time.
  const versions: NoteVersion[] = prospect.message?.body ? [{ ...prospect.message, id: 'v0' }, ...(prospect.messageVersions ?? [])] : [];
  const [picked, setPicked] = useState(() => Math.max(0, versions.findIndex((version) => version.id === prospect.selectedVersion)));
  const message = versions[Math.min(picked, Math.max(0, versions.length - 1))];
  const copy = (what: 'email' | 'message', value: string) =>
    navigator.clipboard.writeText(value).then(() => {
      setCopied(what);
      setTimeout(() => setCopied(''), 1600);
    });
  const mailto =
    prospect.email && message?.body
      ? `mailto:${prospect.email}?subject=${encodeURIComponent(message.subject ?? '')}&body=${encodeURIComponent(message.body)}`
      : undefined;
  const walter = message?.walter;
  return (
    <article aria-labelledby={`prospect-${prospect.id}`} className={cn(card, 'grid gap-5 py-5')}>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id={`prospect-${prospect.id}`} className="m-0 text-[20px] leading-tight font-medium">{prospect.name}</h2>
          <p className="m-0 mt-1 text-[15px] text-foreground/80">{prospect.title}</p>
          {prospect.location ? <p className="m-0 mt-0.5 text-[13px] text-muted-foreground">{prospect.location}</p> : null}
        </div>
        {prospect.kind ? <span className="rounded-full bg-foreground/5 px-3 py-1.5 text-[13px] leading-none">{prospect.kind}</span> : null}
      </header>

      <div className="flex flex-wrap gap-2">
        {prospect.linkedin ? (
          <a href={prospect.linkedin} target="_blank" rel="noreferrer" className={pill}>
            LinkedIn <ExternalLink aria-hidden="true" className="size-3.5" />
          </a>
        ) : null}
        {prospect.email ? (
          <button type="button" onClick={() => copy('email', prospect.email!)} className={cn(pill, 'cursor-pointer')}>
            {copied === 'email' ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
            {prospect.email}
            <span className={cn('rounded-full px-1.5 py-0.5 text-[11px]', prospect.emailVerified ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900')}>
              {prospect.emailVerified ? 'verified' : 'not verified'}
            </span>
          </button>
        ) : null}
        {prospect.emailNote ? <span className="text-[13px] text-muted-foreground">{prospect.email ? prospect.emailNote : `No email: ${prospect.emailNote}`}</span> : null}
      </div>

      {prospect.why ? (
        <section>
          <h3 className={label}>Why them</h3>
          <p className="m-0 mt-1.5 text-[15px]">{prospect.why}</p>
        </section>
      ) : null}
      {prospect.background?.length ? (
        <section>
          <h3 className={label}>Background</h3>
          <ul className="m-0 mt-1.5 grid list-disc gap-1 pl-5 text-[15px]">
            {prospect.background.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </section>
      ) : null}
      {prospect.hook ? (
        <section>
          <h3 className={label}>The hook the note uses</h3>
          <p className="m-0 mt-1.5 text-[15px]">{prospect.hook}</p>
        </section>
      ) : null}

      {message?.body ? (
        <section className="grid gap-3">
          {versions.length > 1 ? (
            <div role="radiogroup" aria-label="Versions of the note" className="flex flex-wrap gap-1.5">
              {versions.map((version, i) => (
                <button
                  key={version.id}
                  type="button"
                  role="radio"
                  aria-checked={i === picked}
                  onClick={() => setPicked(i)}
                  className={cn('cursor-pointer rounded-full border px-3 py-1.5 text-[13px] leading-none', i === picked ? 'border-foreground bg-foreground text-background' : 'border-foreground/15 hover:border-foreground/40')}
                >
                  {versionLabel(version)}
                  {version.needsPrototype ? ' ◆' : ''}
                  {prospect.selectedVersion === version.id ? ' ✓' : ''}
                </button>
              ))}
            </div>
          ) : null}
          <div className="flex flex-wrap items-center gap-2">
            <h3 className={label}>Draft {message.channel ?? 'message'}</h3>
            {message.status ? <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[12px] leading-none text-amber-950">{message.status}</span> : null}
            {typeof walter === 'number' ? (
              <span className={cn('rounded-full px-2.5 py-1 text-[12px] leading-none tabular-nums', walter <= 25 ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900')}>Walter {walter}</span>
            ) : null}
          </div>
          <div className="rounded-xl bg-foreground/[0.03] px-5 py-4">
            {message.subject ? (
              <p className="m-0 text-[14px] text-muted-foreground">
                Subject: <span className="text-foreground">{message.subject}</span>
              </p>
            ) : null}
            <p className="m-0 mt-3 text-[15px] leading-relaxed whitespace-pre-wrap">{message.body}</p>
          </div>
          {message.needsPrototype || message.flags ? (
            <p className="m-0 rounded-xl bg-amber-50 px-4 py-3 text-[14px] text-amber-950">
              <strong className="font-medium">{message.needsPrototype ? 'Needs a prototype before sending.' : 'Check before sending.'}</strong> {message.flags}
            </p>
          ) : null}
          {message.observedFrom?.length ? (
            <p className="m-0 text-[13px] text-muted-foreground">
              Based on:{' '}
              {message.observedFrom.map((source, i) => (
                <span key={i}>
                  {i ? '; ' : ''}
                  {source.url ? (
                    <a href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                      {source.label ?? source.url}
                    </a>
                  ) : (
                    source.label
                  )}
                </span>
              ))}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => copy('message', message.body!)} className={cn(pill, 'cursor-pointer')}>
              {copied === 'message' ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
              {copied === 'message' ? 'Copied' : 'Copy message'}
            </button>
            {mailto ? (
              <a href={mailto} className={pill}>
                <Mail aria-hidden="true" className="size-4" /> Open in email
              </a>
            ) : null}
          </div>
          {message.facts?.length ? (
            <details className="text-[14px]">
              <summary className="cursor-pointer text-muted-foreground">Facts the note uses, and where they come from</summary>
              <ul className="m-0 mt-2 grid list-disc gap-1 pl-5">
                {message.facts.map((fact) => <li key={fact}>{fact}</li>)}
              </ul>
            </details>
          ) : null}
        </section>
      ) : null}

      <footer className="grid gap-1 text-[13px] text-muted-foreground">
        {prospect.followUp ? <p className="m-0">Follow-up: {prospect.followUp}</p> : null}
        {prospect.sources?.length ? <p className="m-0">Sources: {prospect.sources.map((source) => source.label).filter(Boolean).join('; ')}</p> : null}
      </footer>
    </article>
  );
}

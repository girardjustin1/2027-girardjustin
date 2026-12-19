import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Check, Copy, ExternalLink, FileText, Plus, Printer, RotateCw, Sparkles } from 'lucide-react';

import { KeywordCoveragePanel } from '@/components/keyword-coverage/keyword-coverage-panel';
import { keywordCoverage, postingTerms, resumeText } from '@/components/keyword-coverage/keyword-coverage';
import { CustomerSentiment, readSentiment } from '@/components/sentiment/customer-sentiment';
import { CoverLetterSheet } from '@/components/cover-letter/cover-letter-sheet';
import { checkLetter, countWords, letterBody, letterDate, type LetterPlan } from '@/components/cover-letter/letter-check';
import { LetterTool } from '@/components/cover-letter/letter-tool';
import { ResumeAvatar, ResumeSheets } from '@/components/resume-document/resume-sheets';
import { ResumePreview } from '@/components/resume-document/resume-preview';
import { stripMarks } from '@/components/resume-document/resume-marks';
import { JUSTIN_MORE_ROLES, JUSTIN_PDF_CONTACTS, JUSTIN_RESUME_PAGE, JUSTIN_SHEET_CONTACTS, withTypographicApostrophes } from '@/content/justin-resume-sheets';
import JustinResumeTool from '@/content/justin-resume-tool';
import { cn } from '@/lib/utils';

import {
  diffResume,
  fileUrl,
  gradesOf,
  figureIn,
  fillTemplate,
  hasDraft,
  isAnswered,
  MARKET_YES,
  needsOf,
  readSalary,
  readSuggestions,
  parseResume,
  plainText,
  saveAnswer,
  SENT,
  STATUS_GROUPS,
  statusOf,
  tailoredContacts,
  tailoredSheets,
  useApplications,
  useFile,
  type Application,
  type ApplicationRecord,
  type BulletChange,
  type Question,
  type Suggestion,
} from './archive-data';
import { Markdown } from './markdown';
import { ProspectsTab } from './prospects-tab';
import { Rehearse } from './rehearse-page';
import { SalaryInput } from './salary-input';

/**
 * Justin's resume tool, grown into his job-application archive (Dec 15 2026). A side rail keeps the master resume
 * (the live one, as the tool always showed it) at the top, then every application by where it stands, and a Market
 * view that counts what the applications did. Each application shows its posting, its tailored resume against the
 * master, its letter, its audits, its answers and its log. Read only: the agents write the files, this shows them.
 * Dev server only, like the tool before it: nothing here is built into the site.
 *   #/resume/tool                    the master
 *   #/resume/tool/market             the Market view
 *   #/resume/tool/rehearse           interview flash cards (rehearse-page.tsx)
 *   #/resume/tool/<folder>/<tab>     one application (tab: questions, posting, resume, letter, prospects, audits, answers, log)
 * Agents ask Justin questions in a folder's questions.json; he answers them in the Questions tab, and the dev server
 * writes each answer back into that file (vite.config.ts, POST /__applications/answer). Nothing else is written.
 *   #/resume/tool/<folder>/print     its tailored resume alone, as it prints (scripts/application-pdf.mjs)
 *   #/resume/tool/<folder>/letter-print   its cover letter alone, as it prints (scripts/application-pdf.mjs --letter)
 */

const BASE = '/resume/tool';
/**
 * Tailored resumes get a smaller header than the live resume (Justin, Dec 15 2026: "this header is way too big"; he
 * chose tailored resumes only, so the live resume and its PDF keep theirs). Set from outside ResumeSheets so the
 * live resume's code, and its PDF, are untouched. Matches the cover letter's header.
 */
const COMPACT_HEAD = '[&_header]:gap-[14px] [&_header]:pb-[18px] [&_[data-resume-mark]]:size-[40px] [&_header_.font-heading]:text-[20px] [&_header_.font-heading]:leading-[1.1] [&_header_.font-heading]:tracking-[-0.025em] [&_[data-resume-contacts]]:pt-[6px]';
const TABS = [
  { id: 'questions', label: 'Questions' },
  { id: 'brief', label: 'Call brief' },
  { id: 'sentiment', label: 'Sentiment' },
  { id: 'posting', label: 'Posting' },
  { id: 'documents', label: 'Resume & letter' },
  { id: 'prospects', label: 'Prospects' },
  { id: 'audits', label: 'Audits' },
  { id: 'answers', label: 'Answers' },
  { id: 'log', label: 'Log' },
  { id: 'rehearse', label: 'Rehearse' },
] as const;
type Tab = (typeof TABS)[number]['id'];

const appHref = (folder: string, tab?: string) => `#${BASE}/${encodeURIComponent(folder)}${tab ? `/${tab}` : ''}`;
const label = 'm-0 text-[12px] font-medium tracking-[0.08em] text-muted-foreground uppercase';
const card = 'rounded-2xl border border-foreground/15 px-5 py-4';

/** Where the address points inside the tool. */
function readRoute(route: string): { view: 'master' } | { view: 'market' } | { view: 'rehearse'; cardId?: string } | { view: 'app'; folder: string; tab?: Tab; cardId?: string } | { view: 'print'; folder: string } | { view: 'letterPrint'; folder: string } {
  const rest = route.slice(BASE.length).replace(/^\/+/, '');
  if (!rest) return { view: 'master' };
  if (rest === 'market') return { view: 'market' };
  if (rest === 'rehearse' || rest.startsWith('rehearse/')) return { view: 'rehearse', cardId: rest.split('/')[1] ? decodeURIComponent(rest.split('/')[1]) : undefined };
  const [folder, tab, third] = rest.split('/');
  const name = decodeURIComponent(folder);
  if (tab === 'print') return { view: 'print', folder: name };
  if (tab === 'letter-print') return { view: 'letterPrint', folder: name };
  // The resume and the letter share one tab since Dec 18; links to either still land there.
  const asked = tab === 'resume' || tab === 'letter' ? 'documents' : tab;
  return { view: 'app', folder: name, tab: TABS.some((t) => t.id === asked) ? (asked as Tab) : undefined, cardId: tab === 'rehearse' && third ? decodeURIComponent(third) : undefined };
}

export default function ApplicationArchive({ route }: { route: string }) {
  const at = readRoute(route);
  const archive = useApplications();
  const [version, setVersion] = useState(0);
  const reload = () => {
    archive.reload();
    setVersion((v) => v + 1);
  };

  if (at.view === 'print' || at.view === 'letterPrint') {
    const app = archive.applications.find((one) => one.folder === at.folder);
    if (app && at.view === 'letterPrint') return <LetterPrintView app={app} />;
    return app ? <PrintView app={app} /> : <main className="p-10 font-sans text-[15px]">{archive.loading ? '' : `No application folder named “${at.folder}”.`}</main>;
  }

  const app = at.view === 'app' ? archive.applications.find((one) => one.folder === at.folder) : undefined;
  return (
    <div data-application-archive="" className="grid min-h-svh bg-background font-sans text-foreground lg:grid-cols-[300px_1fr]">
      <Rail at={at} archive={archive} onReload={reload} />
      <main className="min-w-0 px-[clamp(20px,4vw,64px)] py-[clamp(28px,4vw,56px)]">
        {at.view === 'master' ? <JustinResumeTool /> : null}
        {at.view === 'market' ? <Market applications={archive.applications} /> : null}
        {at.view === 'rehearse' ? <Rehearse applications={archive.applications} focusId={at.cardId} /> : null}
        {at.view === 'app' ? (
          app ? (
            <ApplicationView key={app.folder} app={app} tab={at.tab} cardId={at.cardId} version={version} onSaved={reload} />
          ) : (
            <p className="m-0 text-[15px] text-muted-foreground">{archive.loading ? 'Reading the archive…' : `There is no application folder named “${at.folder}” with an application.json.`}</p>
          )
        ) : null}
      </main>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The side rail                                                       */
/* ------------------------------------------------------------------ */

function Rail({ at, archive, onReload }: { at: ReturnType<typeof readRoute>; archive: ReturnType<typeof useApplications>; onReload: () => void }) {
  const current = at.view === 'app' ? at.folder : null;
  const waiting = archive.applications.reduce((n, app) => n + (app.questions?.unanswered ?? 0), 0);
  const link = (on: boolean) =>
    cn('block rounded-xl px-3 py-2.5 no-underline transition-colors', on ? 'bg-foreground text-background' : 'text-foreground hover:bg-foreground/[0.06]');
  return (
    <nav aria-label="Applications" className="border-b border-foreground/10 bg-foreground/[0.025] px-4 py-6 lg:sticky lg:top-0 lg:h-svh lg:overflow-y-auto lg:border-r lg:border-b-0">
      <div className="flex items-center justify-between px-3">
        <p className="m-0 flex items-center gap-2 text-[15px] font-medium">
          Applications
          {waiting ? (
            <span data-to-answer-total="" title="Questions waiting for an answer, across every application" className="rounded-full bg-amber-200 px-2 py-0.5 text-[12px] leading-none font-medium text-amber-950 tabular-nums">
              {waiting} to answer
            </span>
          ) : null}
        </p>
        <button type="button" onClick={onReload} aria-label="Read the folders again" title="Read the folders again" className="grid size-8 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground">
          <RotateCw aria-hidden="true" className="size-4" />
        </button>
      </div>
      <div className="mt-4 grid gap-1">
        <a href={`#${BASE}`} aria-current={at.view === 'master' ? 'page' : undefined} className={link(at.view === 'master')}>
          <span className="block text-[15px] font-medium">Master (live)</span>
          <span className={cn('block text-[13px]', at.view === 'master' ? 'text-background/70' : 'text-muted-foreground')}>The resume on girardjustin.com</span>
        </a>
        <a href={`#${BASE}/market`} aria-current={at.view === 'market' ? 'page' : undefined} className={link(at.view === 'market')}>
          <span className="block text-[15px] font-medium">Market</span>
          <span className={cn('block text-[13px]', at.view === 'market' ? 'text-background/70' : 'text-muted-foreground')}>What the applications did</span>
        </a>
        <a href={`#${BASE}/rehearse`} aria-current={at.view === 'rehearse' ? 'page' : undefined} className={link(at.view === 'rehearse')}>
          <span className="block text-[15px] font-medium">Rehearse</span>
          <span className={cn('block text-[13px]', at.view === 'rehearse' ? 'text-background/70' : 'text-muted-foreground')}>Interview flash cards</span>
        </a>
      </div>

      {archive.error ? <p className="m-0 mt-6 px-3 text-[13px] leading-snug text-red-700">Could not read the archive: {archive.error} It is only there on the dev server.</p> : null}
      {!archive.loading && !archive.error && archive.applications.length === 0 ? (
        <p className="m-0 mt-6 px-3 text-[13px] leading-snug text-muted-foreground">No applications yet. Each folder in Applications/ that holds an application.json shows here.</p>
      ) : null}

      {STATUS_GROUPS.map((group) => {
        const apps = archive.applications
          .filter((app) => group.statuses.includes(statusOf(app.record)))
          .sort((a, b) => (b.record.dateFound ?? '').localeCompare(a.record.dateFound ?? ''));
        if (!apps.length) return null;
        return (
          <section key={group.label} className="mt-6">
            <h2 className={cn(label, 'px-3')}>
              {group.label} <span className="tabular-nums">({apps.length})</span>
            </h2>
            <ul className="m-0 mt-2 grid list-none gap-1 p-0">
              {apps.map((app) => (
                <li key={app.folder}>
                  <RailItem app={app} on={current === app.folder} className={link(current === app.folder)} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {(() => {
        // Anything with a status the README doesn't list still shows, so nothing goes missing.
        const known = STATUS_GROUPS.flatMap((group) => group.statuses);
        const odd = archive.applications.filter((app) => !known.includes(statusOf(app.record)));
        if (!odd.length) return null;
        return (
          <section className="mt-6">
            <h2 className={cn(label, 'px-3')}>Other status ({odd.length})</h2>
            <ul className="m-0 mt-2 grid list-none gap-1 p-0">
              {odd.map((app) => (
                <li key={app.folder}>
                  <RailItem app={app} on={current === app.folder} className={link(current === app.folder)} />
                </li>
              ))}
            </ul>
          </section>
        );
      })()}
    </nav>
  );
}

function RailItem({ app, on, className }: { app: Application; on: boolean; className: string }) {
  const { record } = app;
  const grades = gradesOf(record);
  const chip = cn('rounded-full border px-2 py-0.5 text-[11px] leading-none tabular-nums', on ? 'border-background/40 text-background' : 'border-foreground/20 text-foreground/80');
  return (
    <a href={appHref(app.folder)} aria-current={on ? 'page' : undefined} className={className}>
      <span className="block text-[15px] leading-snug font-medium">{record.company || app.folder}</span>
      <span className={cn('block text-[13px] leading-snug', on ? 'text-background/75' : 'text-muted-foreground')}>{record.title || '(no title)'}</span>
      <span className="mt-1.5 flex flex-wrap items-center gap-1.5">
        <span className={cn('text-[12px] tabular-nums', on ? 'text-background/60' : 'text-muted-foreground')}>{record.dateFound || 'no date'}</span>
        <span className={chip} title="Resume grade">R {grades.resume ?? '–'}</span>
        <span className={chip} title="Cover letter grade">L {grades.coverLetter ?? '–'}</span>
        {app.drafts?.ready ? (
          <span data-drafts-ready="" title={`${app.drafts.ready} drafted ${app.drafts.ready === 1 ? 'answer' : 'answers'} ready`} className={cn('inline-flex items-center gap-1 text-[11px] leading-none', on ? 'text-background/75' : 'text-violet-800')}>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-violet-500" />
            drafts ready
          </span>
        ) : null}
        {app.questions?.unanswered ? <span data-to-answer="" className="rounded-full bg-amber-200 px-2 py-0.5 text-[11px] leading-none font-medium text-amber-950 tabular-nums">{app.questions.unanswered} to answer</span> : null}
        {app.error ? <span className="rounded-full bg-red-100 px-2 py-0.5 text-[11px] leading-none text-red-800">JSON error</span> : null}
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* One application                                                     */
/* ------------------------------------------------------------------ */

function ApplicationView({ app, tab: asked, cardId, version, onSaved }: { app: Application; tab?: Tab; cardId?: string; version: number; onSaved: () => void }) {
  const { record } = app;
  const open = app.questions?.unanswered ?? 0;
  // Opened with questions waiting, it starts on them, and stays there as they are answered.
  // Otherwise on the call brief when there is one: what to have in front of him when the company calls.
  const [start] = useState<Tab>(open ? 'questions' : app.files.includes('briefing.md') ? 'brief' : 'documents');
  const tab: Tab = asked ?? start;
  // Questions come first while any wait for an answer, and last once all are answered.
  const tabs = open ? TABS : [...TABS.filter((t) => t.id !== 'questions'), ...TABS.filter((t) => t.id === 'questions')];
  const has = (name: string) => app.files.includes(name);
  // Where each part stands (Justin, Dec 18: "yellow its being worked on, red agents havent look at them yet. i dont
  // want a green dot, i just want the link to be active"). Done: no dot. An agent's "working" flag wins over the files.
  const resumeIn = has('resume.json');
  const letterIn = has('cover-letter.md') || has('cover-letter.txt');
  const present: Record<Tab, boolean | 'partly'> = {
    questions: true,
    brief: has('briefing.md'),
    sentiment: has('sentiment.json'),
    posting: has('posting.md') || has('intake.md'),
    documents: resumeIn && letterIn ? true : resumeIn || letterIn ? 'partly' : false,
    audits: (record.audits ?? []).some((audit) => audit.resume || audit.coverLetter) || app.files.some((file) => file.startsWith('audits/')),
    answers: has('answers.md'),
    prospects: has('prospects.json'),
    log: true,
    rehearse: has('interview-cards.json'),
  };
  const stateOf = (id: Tab): 'done' | 'working' | 'todo' => (record.work?.[id] === 'working' || present[id] === 'partly' ? 'working' : present[id] ? 'done' : 'todo');
  return (
    <article data-application={app.folder}>
      <header>
        <p className={label}>{statusOf(app.record)}</p>
        <h1 className="m-0 mt-2 font-heading text-[clamp(30px,3.4vw,48px)] leading-[1.05] font-medium tracking-[-0.02em]">{record.company || app.folder}</h1>
        <p className="m-0 mt-2 text-[clamp(17px,1.4vw,20px)] text-foreground/80">{record.title}</p>
        <dl className="m-0 mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[14px]">
          {(
            [
              ['Found', record.dateFound],
              ['Board', record.sourceBoard],
              ['Work', record.workMode],
              ['Role family', record.roleFamily],
              ['Fit', record.fit?.rating],
            ] as const
          ).map(([name, value]) =>
            value ? (
              <div key={name} className="flex gap-1.5">
                <dt className="text-muted-foreground">{name}</dt>
                <dd className="m-0">{value}</dd>
              </div>
            ) : null,
          )}
          {record.postingUrl ? (
            <a href={record.postingUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline underline-offset-2">
              The posting <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          ) : null}
        </dl>
        {app.error ? <p className="m-0 mt-4 rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-800">{app.error}</p> : null}
      </header>

      {/* The parts of the application as a list down the right (Justin, Dec 18: "make these links vertical and show
          them on the right"); above the content on narrow screens. */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_200px] lg:gap-10">
      <div role="tablist" aria-label="Parts of the application" aria-orientation="vertical" className="flex flex-wrap gap-1 border-b border-foreground/10 lg:sticky lg:top-6 lg:order-2 lg:flex-col lg:flex-nowrap lg:gap-0.5 lg:self-start lg:border-b-0 lg:border-l">
        {tabs.map((t) => (
          <a
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            href={appHref(app.folder, t.id)}
            className={cn('-mb-px inline-flex items-center gap-2 border-b-2 px-3 py-2.5 text-[15px] no-underline transition-colors lg:mb-0 lg:-ml-px lg:border-b-0 lg:border-l-2 lg:py-2', tab === t.id ? 'border-foreground font-medium text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground')}
          >
            {t.label}
            {t.id !== 'questions' && stateOf(t.id) !== 'done' ? (
              <span
                data-part-state={stateOf(t.id)}
                title={stateOf(t.id) === 'working' ? 'Being worked on' : 'No agent has started this yet'}
                className={cn('size-2 shrink-0 rounded-full', stateOf(t.id) === 'working' ? 'bg-amber-400' : 'bg-rose-500')}
              >
                <span className="sr-only">{stateOf(t.id) === 'working' ? ' (being worked on)' : ' (not started yet)'}</span>
              </span>
            ) : null}
            {t.id === 'questions' && open ? <span className="ml-1.5 rounded-full bg-amber-200 px-1.5 py-0.5 text-[11px] leading-none font-medium text-amber-950 tabular-nums">{open}</span> : null}
          </a>
        ))}
      </div>

      <div role="tabpanel" className="min-w-0 lg:order-1">
        {tab === 'questions' ? <QuestionsTab app={app} version={version} onSaved={onSaved} /> : null}
        {tab === 'brief' ? <FileTab app={app} name="briefing.md" empty="No call brief yet. The hiring-auditor writes briefing.md: what to lean into, why you're qualified, what to nail in the interview, and what to have ready when they call." version={version} /> : null}
        {tab === 'sentiment' ? <SentimentTab app={app} version={version} /> : null}
        {tab === 'posting' ? <PostingTab app={app} version={version} /> : null}
        {tab === 'documents' ? <DocumentsTab app={app} version={version} /> : null}
        {tab === 'prospects' ? <ProspectsTab app={app} version={version} /> : null}
        {tab === 'audits' ? <AuditsTab app={app} version={version} /> : null}
        {tab === 'answers' ? <FileTab app={app} name="answers.md" empty="No answers yet. The GJ Copywriter Agent writes answers.md when the posting asks its own questions." version={version} /> : null}
        {tab === 'log' ? <LogTab app={app} /> : null}
        {tab === 'rehearse' ? <Rehearse applications={[]} only={app} focusId={cardId} /> : null}
      </div>
      </div>
    </article>
  );
}

/** Keyword coverage of this copy's resume against the posting's own terms in intake.md (Justin's 45–59% band). */
function CoverageBlock({ app, version }: { app: Application; version: number }) {
  const intake = useFile(app.folder, app.files.includes('intake.md') ? 'intake.md' : undefined, version);
  const resumeJson = useFile(app.folder, app.files.includes('resume.json') ? 'resume.json' : undefined, version);
  if (!app.files.includes('resume.json')) return <Empty>No tailored resume yet, so there's no keyword coverage to show.</Empty>;
  if (intake === undefined || resumeJson === undefined) return null;
  const terms = postingTerms(intake ?? '');
  const { resume } = parseResume(resumeJson);
  if (!terms.length || !resume) return null;
  return <KeywordCoveragePanel coverage={keywordCoverage(terms, resumeText(resume))} />;
}

/** The resume and the cover letter on one tab, one after the other, each under its own heading and jump link. */
function DocumentsTab({ app, version }: { app: Application; version: number }) {
  return (
    <div className="grid gap-14">
      <CoverageBlock app={app} version={version} />
      <nav aria-label="On this tab" className="flex gap-4 text-[14px]">
        <a href="#app-resume" onClick={(e) => { e.preventDefault(); document.getElementById('app-resume')?.scrollIntoView({ behavior: 'smooth' }); }} className="underline underline-offset-2">
          Resume
        </a>
        <a href="#app-letter" onClick={(e) => { e.preventDefault(); document.getElementById('app-letter')?.scrollIntoView({ behavior: 'smooth' }); }} className="underline underline-offset-2">
          Cover letter
        </a>
      </nav>
      <section id="app-resume" aria-labelledby="app-resume-title" className="grid scroll-mt-6 gap-4">
        <h2 id="app-resume-title" className={label}>Resume</h2>
        <ResumeTab app={app} version={version} />
      </section>
      <section id="app-letter" aria-labelledby="app-letter-title" className="grid scroll-mt-6 gap-4 border-t border-foreground/10 pt-10">
        <h2 id="app-letter-title" className={label}>Cover letter</h2>
        <LetterTab app={app} version={version} />
      </section>
    </div>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="m-0 max-w-[70ch] rounded-2xl border border-dashed border-foreground/20 px-5 py-4 text-[15px] text-muted-foreground">{children}</p>;
}

/** What customers say about the company, from the company-research agent's sentiment.json. */
function SentimentTab({ app, version }: { app: Application; version: number }) {
  const text = useFile(app.folder, app.files.includes('sentiment.json') ? 'sentiment.json' : undefined, version);
  if (!app.files.includes('sentiment.json')) return <Empty>No customer sentiment yet. The company-research agent writes sentiment.json: what customers like and what hurts, as a share out of 100, by part of the product, with their reviews word for word.</Empty>;
  if (text === undefined) return null;
  const data = readSentiment(text);
  if (!data) return <Empty>sentiment.json is here but couldn't be read. The company-research agent needs to rewrite it in the expected shape.</Empty>;
  return <CustomerSentiment data={data} />;
}

function FileTab({ app, name, empty, version }: { app: Application; name: string; empty: string; version: number }) {
  const text = useFile(app.folder, app.files.includes(name) ? name : undefined, version);
  if (!app.files.includes(name)) return <Empty>{empty}</Empty>;
  if (text === undefined) return null;
  return <Markdown text={text ?? ''} className="max-w-[80ch]" />;
}

/* ------------------------------------------------------------------ */
/* Questions: agents ask, Justin answers                               */
/* ------------------------------------------------------------------ */

function QuestionsTab({ app, version, onSaved }: { app: Application; version: number; onSaved: () => void }) {
  const text = useFile(app.folder, app.files.includes('questions.json') ? 'questions.json' : undefined, version);
  // Drafted answers, if the Copywriter Agent has left any. Missing or unreadable: no drafts, no banner (the Log tab notes it).
  const draftsText = useFile(app.folder, app.files.includes('suggestions.json') ? 'suggestions.json' : undefined, version);
  const drafts = useMemo(() => readSuggestions(draftsText), [draftsText]);
  if (!app.files.includes('questions.json')) return <Empty>No questions for this application. Agents add them to questions.json when they need something only you can answer.</Empty>;
  if (text === undefined) return null;
  let questions: Question[] = [];
  try {
    const list = JSON.parse(text ?? '').questions;
    questions = Array.isArray(list) ? list : [];
  } catch (e) {
    return <p className="m-0 rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-800">questions.json does not parse: {(e as Error).message}</p>;
  }
  const open = questions.filter((q) => !isAnswered(q));
  const done = questions.filter(isAnswered);
  return (
    <div className="grid max-w-[880px] gap-10">
      <section aria-labelledby="to-answer">
        <h2 id="to-answer" className={label}>To answer ({open.length})</h2>
        {open.length ? (
          <ul className="m-0 mt-3 grid list-none gap-4 p-0">
            {open.map((q) => (
              <li key={q.id}>
                <QuestionCard folder={app.folder} question={q} onSaved={onSaved} suggestion={drafts[q.id]} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-0 mt-3 text-[15px] text-muted-foreground">Nothing waiting. Every question here has an answer.</p>
        )}
      </section>
      {done.length ? (
        <section aria-labelledby="answered">
          <h2 id="answered" className={label}>Answered ({done.length})</h2>
          <ul className="m-0 mt-3 grid list-none gap-2 p-0">
            {done.map((q) => (
              <li key={q.id}>
                <details data-answered={q.id} className="group rounded-2xl border border-foreground/15">
                  <summary className="flex cursor-pointer list-none items-start gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-emerald-700" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-medium">{q.question}</span>
                      <span className="mt-1 block text-[14px] text-foreground/80">{Array.isArray(q.answer) ? q.answer.join(' · ') : q.answer}</span>
                    </span>
                    <span className="shrink-0 text-[13px] text-muted-foreground tabular-nums">{q.answeredOn}</span>
                    <span className="shrink-0 text-[13px] underline underline-offset-2 group-open:hidden">Edit</span>
                  </summary>
                  <div className="border-t border-foreground/10 px-5 pt-1 pb-5">
                    <QuestionCard folder={app.folder} question={q} onSaved={onSaved} suggestion={drafts[q.id]} bare />
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

/** An option that takes words of its own ("Other"). */
const isOther = (option: string) => /^other\b/i.test(option.trim());

function QuestionCard({ folder, question, onSaved, suggestion, bare = false }: { folder: string; question: Question; onSaved: () => void; suggestion?: Suggestion; bare?: boolean }) {
  // A pay question with whole figures gets the slider; with missing or broken figures, a text box.
  const salary = useMemo(() => (question.kind === 'salary' ? readSalary(question.salary) : null), [question.kind, question.salary]);
  const kind = question.kind === 'salary' ? (salary ? 'salary' : 'text') : (question.kind ?? (question.options?.length ? 'choice' : 'text'));
  const options = useMemo(() => question.options ?? [], [question.options]);
  const given = question.answer;
  // The answer as it stands in the file, read into the inputs.
  const start = useMemo(() => {
    const list = Array.isArray(given) ? given : given ? [given] : [];
    if (kind === 'multi') return { picked: list.filter((item) => options.includes(item)), own: list.filter((item) => !options.includes(item)), text: '', choice: '', other: '' };
    if (kind === 'choice') {
      const value = list[0] ?? '';
      const other = options.find(isOther);
      if (value && !options.includes(value) && other) return { picked: [], own: [], text: '', choice: other, other: value.replace(new RegExp(`^${other}:\\s*`, 'i'), '') };
      return { picked: [], own: [], text: '', choice: value, other: '' };
    }
    if (kind === 'salary' && salary) {
      const saved = list.join('\n');
      return { picked: [], own: [], text: saved || fillTemplate(salary, figureIn(saved, salary) ?? salary.recommended), choice: '', other: '' };
    }
    return { picked: [], own: [], text: list.join('\n'), choice: '', other: '' };
  }, [given, kind, options, salary]);
  const [picked, setPicked] = useState(start.picked);
  const [own, setOwn] = useState(start.own);
  const [draftOwn, setDraftOwn] = useState('');
  const [choice, setChoice] = useState(start.choice);
  const [other, setOther] = useState(start.other);
  const [text, setText] = useState(start.text);
  const [state, setState] = useState<{ saving?: boolean; error?: string; saved?: boolean }>({});
  // The slider reads its figure from the text when it mounts: a fresh key after "Use this" moves it to the draft's.
  const [salaryKey, setSalaryKey] = useState(0);
  const [used, setUsed] = useState(false);
  /** Fills the inputs with the draft. It is not saved: Justin edits, then presses Save. */
  const fillDraft = (draft: Suggestion) => {
    const list = (Array.isArray(draft.answer) ? draft.answer : [draft.answer]).map((item) => item.trim()).filter(Boolean);
    if (kind === 'multi') {
      setPicked(list.filter((item) => options.includes(item)));
      setOwn(list.filter((item) => !options.includes(item)));
    } else if (kind === 'choice') {
      const value = list[0] ?? '';
      const otherOption = options.find(isOther);
      if (options.includes(value)) {
        setChoice(value);
        setOther('');
      } else if (otherOption) {
        setChoice(otherOption);
        setOther(value.replace(new RegExp(`^${otherOption}:\\s*`, 'i'), ''));
      } else setChoice(value);
    } else {
      setText(list.join('\n'));
      if (kind === 'salary') setSalaryKey((n) => n + 1);
    }
    setUsed(true);
  };
  useEffect(() => {
    if (!state.saved) return;
    const timer = setTimeout(() => setState({}), 2000);
    return () => clearTimeout(timer);
  }, [state.saved]);

  const answer: string | string[] =
    kind === 'multi' ? [...picked, ...own] : kind === 'choice' ? (isOther(choice) && other.trim() ? `${choice}: ${other.trim()}` : choice) : text;
  const empty = Array.isArray(answer) ? answer.length === 0 : !answer.trim();
  const same = JSON.stringify(answer) === JSON.stringify(Array.isArray(given) ? given : (given ?? '')) || (empty && !isAnswered(question));
  const save = () => {
    setState({ saving: true });
    saveAnswer(folder, question.id, answer)
      .then(() => {
        setState({ saved: true });
        onSaved();
      })
      .catch((error: Error) => setState({ error: error.message }));
  };
  const addOwn = () => {
    const value = draftOwn.trim();
    if (value && !own.includes(value) && !options.includes(value)) setOwn([...own, value]);
    else if (options.includes(value) && !picked.includes(value)) setPicked([...picked, value]);
    setDraftOwn('');
  };
  const name = `q-${question.id}`;
  const box = 'size-4 shrink-0 accent-foreground';

  return (
    <div data-question={question.id} className={cn(!bare && 'rounded-2xl border border-foreground/20 bg-background px-5 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]')}>
      {!bare ? <p className="m-0 text-[17px] leading-snug font-medium">{question.question}</p> : null}
      <dl className={cn('m-0 grid gap-x-4 gap-y-1 text-[14px] leading-snug md:grid-cols-[110px_1fr]', bare ? 'mt-4' : 'mt-3')}>
        {question.why ? (
          <>
            <dt className="text-muted-foreground">Why</dt>
            <dd className="m-0">{question.why}</dd>
          </>
        ) : null}
        {question.field ? (
          <>
            <dt className="text-muted-foreground">Goes to</dt>
            <dd className="m-0 font-mono text-[13px]">{question.field}</dd>
          </>
        ) : null}
        <dt className="text-muted-foreground">Asked by</dt>
        <dd className="m-0">
          {question.askedBy ?? 'an agent'}
          {question.askedOn ? <span className="text-muted-foreground tabular-nums">, {question.askedOn}</span> : null}
        </dd>
      </dl>

      {suggestion ? <SuggestionPanel suggestion={suggestion} onUse={() => fillDraft(suggestion)} used={used} saved={isAnswered(question) ? question.answer : undefined} /> : null}

      <fieldset className="m-0 mt-4 min-w-0 border-0 p-0">
        <legend className="sr-only">{question.question}</legend>
        {kind === 'choice' ? (
          <div className="grid gap-1.5">
            {options.map((option) => (
              <label key={option} className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-[15px] hover:bg-foreground/[0.04]">
                <input type="radio" name={name} value={option} checked={choice === option} onChange={() => setChoice(option)} className={box} />
                {option}
              </label>
            ))}
            {isOther(choice) ? (
              <input type="text" value={other} onChange={(e) => setOther(e.target.value)} placeholder="Which one?" aria-label="Your own answer" className="ml-10 rounded-xl border border-foreground/20 bg-transparent px-3 py-2 text-[15px] outline-none focus:border-foreground/60" />
            ) : null}
          </div>
        ) : null}
        {kind === 'multi' ? (
          <div className="grid gap-1.5">
            {[...options, ...own].map((option) => {
              const mine = own.includes(option);
              const on = mine || picked.includes(option);
              return (
                <label key={option} className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-[15px] hover:bg-foreground/[0.04]">
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => (mine ? setOwn(own.filter((item) => item !== option)) : setPicked(on ? picked.filter((item) => item !== option) : [...picked, option]))}
                    className={box}
                  />
                  {option}
                  {mine ? <span className="text-[12px] text-muted-foreground">yours</span> : null}
                </label>
              );
            })}
            <div className="mt-1 flex gap-2 pl-3">
              <input
                type="text"
                value={draftOwn}
                onChange={(e) => setDraftOwn(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addOwn();
                  }
                }}
                placeholder="Add your own"
                aria-label="Add your own"
                className="min-w-0 flex-1 rounded-xl border border-foreground/20 bg-transparent px-3 py-2 text-[15px] outline-none focus:border-foreground/60"
              />
              <button type="button" onClick={addOwn} disabled={!draftOwn.trim()} className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-foreground/20 bg-transparent px-3 py-2 text-[14px] disabled:cursor-default disabled:opacity-40">
                <Plus aria-hidden="true" className="size-4" /> Add
              </button>
            </div>
          </div>
        ) : null}
        {kind === 'salary' && salary ? <SalaryInput key={salaryKey} salary={salary} folder={folder} text={text} setText={setText} label={question.question} /> : null}
        {kind === 'text' ? (
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} aria-label="Your answer" placeholder="Your answer" className="block w-full resize-y rounded-xl border border-foreground/20 bg-transparent px-3 py-2.5 text-[15px] leading-relaxed outline-none focus:border-foreground/60" />
        ) : null}
      </fieldset>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={save}
          disabled={state.saving || same}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-foreground px-5 py-2.5 text-[14px] leading-none font-medium text-background hover:opacity-85 disabled:cursor-default disabled:opacity-35"
        >
          {state.saving ? 'Saving…' : isAnswered(question) && empty ? 'Clear the answer' : 'Save'}
        </button>
        {state.saved ? <span className="text-[14px] text-emerald-800">Saved to questions.json</span> : null}
        {used && !state.saved && !state.saving ? <span className="text-[14px] text-violet-800">Draft filled in. Not saved until you press Save.</span> : null}
        {state.error ? <span className="text-[14px] text-red-700">Not saved: {state.error}</span> : null}
      </div>
    </div>
  );
}

/** A drafted answer, shown as a draft: dashed, tinted and labelled, so it never reads as saved. */
function SuggestionPanel({ suggestion, onUse, used, saved }: { suggestion: Suggestion; onUse: () => void; used: boolean; saved?: string | string[] }) {
  const answer = Array.isArray(suggestion.answer) ? suggestion.answer : [suggestion.answer];
  const needs = needsOf(suggestion);
  // No answer to offer: a slimmer note that says so, with what he needs to supply. Nothing to fill in.
  if (!hasDraft(suggestion)) {
    return (
      <aside data-suggestion="" data-suggestion-empty="" aria-label="No draft: only you can answer this" className="mt-4 rounded-2xl border border-dashed border-violet-300/80 bg-violet-50/40 px-4 py-3 text-[14px] leading-snug text-violet-950">
        <p className="m-0 flex items-center gap-2 text-[12px] font-medium tracking-[0.06em] uppercase">
          <Sparkles aria-hidden="true" className="size-3.5" />
          No draft · only you can answer this
        </p>
        {needs.length ? (
          <p data-needs-justin="" className="m-0 mt-2.5 rounded-lg bg-amber-100 px-3 py-2 text-amber-950">
            <span className="font-medium">Needs you:</span> {needs.join(' ')}
          </p>
        ) : null}
        {suggestion.basis ? <p className="m-0 mt-2.5 text-violet-950/80">{suggestion.basis}</p> : null}
        <p className="m-0 mt-2 text-[12px] text-violet-900/70">
          Noted by {suggestion.by || 'an agent'}
          {suggestion.on ? `, ${suggestion.on}` : ''}
        </p>
      </aside>
    );
  }
  const same = saved != null && JSON.stringify(Array.isArray(saved) ? saved : [saved]) === JSON.stringify(answer);
  return (
    <aside data-suggestion="" aria-label="Suggested answer (a draft, not saved)" className="mt-4 rounded-2xl border border-dashed border-violet-400/70 bg-violet-50/70 px-4 py-4 text-[14px] leading-snug text-violet-950">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 flex items-center gap-2 text-[12px] font-medium tracking-[0.06em] uppercase">
          <Sparkles aria-hidden="true" className="size-3.5" />
          Suggested answer · draft, not saved
        </p>
        <div className="flex items-center gap-2">
          {typeof suggestion.walter === 'number' ? (
            <span title="Walter Writes detect score: lower reads more human" className="rounded-full border border-violet-300 px-2 py-0.5 text-[12px] leading-none tabular-nums">
              Walter {suggestion.walter}
            </span>
          ) : null}
          <button type="button" onClick={onUse} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-violet-700 bg-transparent px-3.5 py-1.5 text-[13px] leading-none font-medium text-violet-900 hover:bg-violet-100">
            {used ? 'Fill in again' : 'Use this'}
          </button>
        </div>
      </div>
      {answer.length > 1 ? (
        <ul className="m-0 mt-3 grid list-disc gap-1 pl-5 text-[15px] text-foreground">{answer.map((item) => <li key={item}>{item}</li>)}</ul>
      ) : (
        <p className="m-0 mt-3 text-[15px] whitespace-pre-wrap text-foreground">{answer[0]}</p>
      )}
      {needs.length ? (
        <p data-needs-justin="" className="m-0 mt-3 rounded-lg bg-amber-100 px-3 py-2 text-amber-950">
          <span className="font-medium">Needs you:</span> {needs.join(' ')}
        </p>
      ) : null}
      {suggestion.basis ? <p className="m-0 mt-3 text-violet-950/80">{suggestion.basis}</p> : null}
      {suggestion.sources?.length ? (
        <p className="m-0 mt-2 flex flex-wrap gap-1.5">
          {suggestion.sources.map((source) => (
            <span key={source} className="rounded-full bg-white/70 px-2 py-0.5 text-[12px] leading-tight text-violet-900 ring-1 ring-violet-200">{source}</span>
          ))}
        </p>
      ) : null}
      <p className="m-0 mt-3 text-[12px] text-violet-900/70">
        Drafted by {suggestion.by || 'an agent'}
        {suggestion.on ? `, ${suggestion.on}` : ''}
        {saved != null ? (same ? ' · your saved answer matches it' : ' · your saved answer differs') : ''}
      </p>
    </aside>
  );
}

function PostingTab({ app, version }: { app: Application; version: number }) {
  const { record } = app;
  const intake = useFile(app.folder, app.files.includes('intake.md') ? 'intake.md' : undefined, version);
  const posting = useFile(app.folder, app.files.includes('posting.md') ? 'posting.md' : undefined, version);
  const missing = record.fit?.missingMustHaves ?? [];
  return (
    <div className="grid gap-10">
      <section aria-labelledby="fit" className="max-w-[80ch]">
        <h2 id="fit" className={label}>Fit</h2>
        <div className={cn(card, 'mt-3')}>
          <p className="m-0 text-[17px] font-medium">{record.fit?.rating ? `${record.fit.rating[0].toUpperCase()}${record.fit.rating.slice(1)} fit` : 'Fit not rated yet'}</p>
          {missing.length ? (
            <>
              <p className="m-0 mt-3 text-[14px] text-muted-foreground">Must-haves he doesn't show yet</p>
              <ul className="m-0 mt-1 grid gap-1 pl-5 text-[15px]">
                {missing.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </>
          ) : null}
        </div>
      </section>
      <section aria-labelledby="intake" className="max-w-[80ch]">
        <h2 id="intake" className={label}>Intake</h2>
        <div className="mt-3">{app.files.includes('intake.md') ? intake != null ? <Markdown text={intake} /> : null : <Empty>No intake.md yet. The job-applications session writes it: must-haves, repeated terms, the posting's instructions and the fit.</Empty>}</div>
      </section>
      <section aria-labelledby="posting" className="max-w-[80ch]">
        <h2 id="posting" className={label}>Posting</h2>
        <div className="mt-3">{app.files.includes('posting.md') ? posting != null ? <Markdown text={posting} /> : null : <Empty>No posting.md yet. The full text is saved there, because postings get taken down.</Empty>}</div>
      </section>
    </div>
  );
}

/** resume.json first, then the earlier rounds, newest first. */
function resumeFiles(app: Application) {
  const rounds = app.files
    .map((file) => /^resume-r(\d+)\.json$/.exec(file))
    .filter((m): m is RegExpExecArray => m != null)
    .sort((a, b) => Number(b[1]) - Number(a[1]))
    .map((m) => ({ file: m[0], label: `Round ${m[1]}` }));
  return [...(app.files.includes('resume.json') ? [{ file: 'resume.json', label: 'Current' }] : []), ...rounds];
}

function ResumeTab({ app, version }: { app: Application; version: number }) {
  const files = resumeFiles(app);
  const [picked, setPicked] = useState(files[0]?.file);
  const text = useFile(app.folder, picked, version);
  const { resume, error } = parseResume(text);
  const sheets = useMemo(() => (resume ? tailoredSheets(resume) : null), [resume]);
  const diff = useMemo(() => (resume ? diffResume(resume) : null), [resume]);
  const pdf = app.files.find((file) => /^Justin-Girard-Resume.*\.pdf$/i.test(file));
  const changes = app.record.resumeChanges?.filter((change) => change.change) ?? [];

  if (!files.length) return <Empty>No tailored resume yet. The GJ Resume Agent saves it as resume.json, with the same keys as the master's two-page JSON.</Empty>;
  const bullets = sheets ? sheets.data.experience.reduce((n, role) => n + role.bullets.length, 0) : 0;

  return (
    <div className="grid gap-12">
      {files.length > 1 ? (
        <div role="group" aria-label="Round" className="flex flex-wrap items-center gap-2">
          <span className={label}>Round</span>
          {files.map((file) => (
            <button key={file.file} type="button" aria-pressed={picked === file.file} onClick={() => setPicked(file.file)} className={cn('cursor-pointer rounded-full border px-3.5 py-2 text-[14px] leading-none', picked === file.file ? 'border-foreground bg-foreground text-background' : 'border-foreground/20 bg-transparent text-foreground hover:border-foreground/50')}>
              {file.label}
            </button>
          ))}
        </div>
      ) : null}

      {error ? <p className="m-0 rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-800">{picked}: {error}</p> : null}

      {sheets ? (
        <section aria-label="Tailored resume" className={cn('group', COMPACT_HEAD)}>
          {/* ResumePreview marks itself data-over when the pages run past two (the limit for every tailored resume). */}
          <p className="m-0 mb-4 hidden rounded-xl bg-amber-100 px-4 py-3 text-[14px] text-amber-950 group-has-[[data-over]]:block">
            This runs past two pages. Tailored resumes keep the live resume's two-page limit.
          </p>
          <div className="mb-[-8px] flex flex-wrap justify-end gap-2">
            <a href={appHref(app.folder, 'print')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-4 py-2.5 text-[14px] leading-none no-underline hover:border-foreground/50">
              <Printer aria-hidden="true" className="size-4" /> Print view
            </a>
            {pdf ? (
              <a href={fileUrl(app.folder, pdf)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-[14px] leading-none text-background no-underline hover:opacity-85">
                <FileText aria-hidden="true" className="size-4" /> {pdf}
              </a>
            ) : (
              <span className="inline-flex items-center rounded-full border border-dashed border-foreground/25 px-4 py-2.5 text-[14px] leading-none text-muted-foreground">No PDF printed yet</span>
            )}
          </div>
          <ResumePreview
            title="Tailored resume"
            text={`${bullets} bullets. Switch on a highlight to see what each bullet is made of.`}
            data={sheets.data}
            contacts={tailoredContacts(JUSTIN_SHEET_CONTACTS, resume)}
            skillLines={sheets.skillLines}
            titles={sheets.titles}
            topSkills={sheets.topSkills}
            moreRoles={JUSTIN_MORE_ROLES}
            mark={<ResumeAvatar />}
            highlight={JUSTIN_RESUME_PAGE.highlight}
          />
        </section>
      ) : null}

      {diff ? <DiffView diff={diff} /> : null}

      <section aria-labelledby="stated-changes">
        <h2 id="stated-changes" className={label}>
          Changes the Resume Agent recorded ({changes.length})
        </h2>
        {changes.length ? (
          <ul className="m-0 mt-3 grid list-none gap-2 p-0">
            {changes.map((change, i) => (
              <li key={change.id ?? i} className={cn(card, 'grid gap-x-6 gap-y-1 text-[14px] leading-snug md:grid-cols-[200px_1fr]')}>
                <span>
                  <span className="block font-medium">{change.id}</span>
                  <span className="block text-muted-foreground">{change.area}</span>
                </span>
                <span>
                  <span className="block">{change.change}</span>
                  {change.reason ? <span className="mt-1 block text-muted-foreground">Why: {change.reason}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-0 mt-3 text-[14px] text-muted-foreground">None recorded in application.json yet.</p>
        )}
      </section>
    </div>
  );
}

const CHANGE_STYLE: Record<BulletChange['kind'], { name: string; className: string }> = {
  added: { name: 'Added', className: 'bg-emerald-100 text-emerald-900' },
  cut: { name: 'Cut', className: 'bg-rose-100 text-rose-900' },
  reworded: { name: 'Reworded', className: 'bg-amber-100 text-amber-900' },
  moved: { name: 'Moved', className: 'bg-sky-100 text-sky-900' },
};

function DiffView({ diff }: { diff: ReturnType<typeof diffResume> }) {
  const pill = (kind: BulletChange['kind']) => <span className={cn('shrink-0 rounded-full px-2.5 py-1 text-[12px] leading-none font-medium', CHANGE_STYLE[kind].className)}>{CHANGE_STYLE[kind].name}</span>;
  return (
    <section aria-labelledby="against-master">
      <h2 id="against-master" className={label}>
        Against the master ({diff.count} {diff.count === 1 ? 'change' : 'changes'})
      </h2>
      {diff.count === 0 ? <p className="m-0 mt-3 text-[14px] text-muted-foreground">Word for word the master resume.</p> : null}
      <div className="mt-3 grid gap-3">
        {diff.summary ? (
          <div className={card}>
            <p className="m-0 flex items-center gap-2 text-[15px] font-medium">{pill('reworded')} Summary</p>
            <p className="m-0 mt-3 text-[14px] leading-snug text-muted-foreground line-through decoration-foreground/30">{diff.summary.from}</p>
            <p className="m-0 mt-2 text-[14px] leading-snug">{diff.summary.to}</p>
          </div>
        ) : null}
        {diff.topSkills.added.length || diff.topSkills.cut.length ? (
          <div className={card}>
            <p className="m-0 text-[15px] font-medium">Top skills</p>
            <SkillChanges added={diff.topSkills.added} cut={diff.topSkills.cut} />
          </div>
        ) : null}
        {diff.skills.map((line) => (
          <div key={line.label} className={card}>
            <p className="m-0 text-[15px] font-medium">Skills: {line.label}</p>
            <SkillChanges added={line.added} cut={line.cut} />
          </div>
        ))}
        {diff.roleOrderChanged ? (
          <div className={card}>
            <p className="m-0 flex items-center gap-2 text-[15px] font-medium">{pill('moved')} The roles are in a different order</p>
          </div>
        ) : null}
        {diff.roles.map((role) => (
          <div key={role.company} className={card}>
            <p className="m-0 text-[15px] font-medium">
              {role.company}
              {role.state === 'added' ? <span className="ml-2 text-[13px] font-normal text-muted-foreground">role not on the master</span> : null}
              {role.state === 'cut' ? <span className="ml-2 text-[13px] font-normal text-muted-foreground">role left off</span> : null}
            </p>
            <ul className="m-0 mt-3 grid list-none gap-2.5 p-0">
              {role.changes.map((change, i) => (
                <li key={i} className="flex items-start gap-3 text-[14px] leading-snug">
                  {pill(change.kind)}
                  {change.kind === 'reworded' ? (
                    <span>
                      <span className="block text-muted-foreground line-through decoration-foreground/30">{change.from}</span>
                      <span className="mt-1 block">{change.to}</span>
                    </span>
                  ) : change.kind === 'moved' ? (
                    <span>
                      {change.text} <span className="text-muted-foreground">(bullet {change.from} → {change.to})</span>
                    </span>
                  ) : (
                    <span className={change.kind === 'cut' ? 'text-muted-foreground' : undefined}>{change.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function SkillChanges({ added, cut }: { added: string[]; cut: string[] }) {
  return (
    <p className="m-0 mt-2 flex flex-wrap gap-1.5 text-[13px] leading-none">
      {added.map((item) => <span key={`+${item}`} className="rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-900">+ {item}</span>)}
      {cut.map((item) => <span key={`-${item}`} className="rounded-full bg-rose-100 px-2.5 py-1 text-rose-900 line-through">{item}</span>)}
    </p>
  );
}

function LetterTab({ app, version }: { app: Application; version: number }) {
  const md = useFile(app.folder, app.files.includes('cover-letter.md') ? 'cover-letter.md' : undefined, version);
  const txt = useFile(app.folder, app.files.includes('cover-letter.txt') ? 'cover-letter.txt' : undefined, version);
  const [copied, setCopied] = useState(false);
  // The letter check (the cover-letter agent's LetterTool): the plan, the resume it goes out with and the posting.
  const planText = useFile(app.folder, app.files.includes('cover-letter-plan.json') ? 'cover-letter-plan.json' : undefined, version);
  const resumeText = useFile(app.folder, app.files.includes('resume.json') ? 'resume.json' : undefined, version);
  const postingText = useFile(app.folder, app.files.includes('posting.md') ? 'posting.md' : undefined, version);
  const pdf = app.files.find((file) => /^Justin-Girard-Cover-Letter.*\.pdf$/i.test(file));
  if (!app.files.includes('cover-letter.md') && !app.files.includes('cover-letter.txt')) return <Empty>No letter yet. The cover-letter session writes cover-letter.md, and a plain cover-letter.txt for form fields.</Empty>;
  const plain = txt ?? (md ? plainText(md) : '');
  // Salutation to sign-off, as the 250–350 target, the auditor and Walter count it (the cover-letter agent's rule).
  const count = countWords(letterBody(plain).body);
  const inRange = count >= 250 && count <= 350;
  const copy = () => {
    navigator.clipboard.writeText(plain).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };
  const letter = app.record.letter;
  const { resume } = parseResume(resumeText);
  const { plan, error: planError } = readPlan(planText);
  return (
    <div className="grid gap-8">
      <div className="flex flex-wrap items-center gap-3">
        <span className={cn('rounded-full px-3 py-1.5 text-[14px] leading-none tabular-nums', inRange ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900')}>
          {count} words {inRange ? '· in the 250–350 target' : count < 250 ? `· ${250 - count} under the 250–350 target` : `· ${count - 350} over the 250–350 target`}
        </span>
        <button type="button" onClick={copy} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-foreground/20 bg-transparent px-4 py-2.5 text-[14px] leading-none hover:border-foreground/50">
          {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
          {copied ? 'Copied' : `Copy plain text${txt ? '' : ' (from the Markdown)'}`}
        </button>
        <a href={appHref(app.folder, 'letter-print')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-4 py-2.5 text-[14px] leading-none no-underline hover:border-foreground/50">
          <Printer aria-hidden="true" className="size-4" /> Print view
        </a>
        {pdf ? (
          <a href={fileUrl(app.folder, pdf)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-[14px] leading-none text-background no-underline">
            <FileText aria-hidden="true" className="size-4" /> {pdf}
          </a>
        ) : null}
      </div>
      {letter?.formula || letter?.proofPoints?.length ? (
        <div className={cn(card, 'max-w-[80ch] text-[14px]')}>
          {letter.formula ? <p className="m-0"><span className="text-muted-foreground">Formula</span> {letter.formula}</p> : null}
          {letter.proofPoints?.length ? (
            <>
              <p className="m-0 mt-2 text-muted-foreground">Proof points</p>
              <ul className="m-0 mt-1 grid gap-1 pl-5">{letter.proofPoints.map((point) => <li key={point}>{point}</li>)}</ul>
            </>
          ) : null}
        </div>
      ) : null}
      {plain ? (
        <LetterTool
          letter={plain}
          plan={plan}
          planError={planError}
          resume={resume ?? null}
          posting={postingText ?? null}
          sheet={{ name: 'Justin Girard', headline: app.record.title, contacts: JUSTIN_PDF_CONTACTS, mark: <ResumeAvatar /> }}
        />
      ) : null}
    </div>
  );
}

/** A letter plan file read, or why it can't be. Missing: no plan and no error. */
function readPlan(text: string | null | undefined): { plan: LetterPlan | null; error?: string } {
  if (!text) return { plan: null };
  try {
    return { plan: JSON.parse(text) as LetterPlan };
  } catch (e) {
    return { plan: null, error: `It does not parse: ${(e as Error).message}` };
  }
}

/** The cover letter alone, as it prints: one US Letter page in the resume's look, for scripts/application-pdf.mjs --letter. */
function LetterPrintView({ app }: { app: Application }) {
  const hasLetter = app.files.includes('cover-letter.md') || app.files.includes('cover-letter.txt');
  const md = useFile(app.folder, app.files.includes('cover-letter.md') ? 'cover-letter.md' : undefined);
  const txt = useFile(app.folder, app.files.includes('cover-letter.txt') ? 'cover-letter.txt' : undefined);
  const planText = useFile(app.folder, app.files.includes('cover-letter-plan.json') ? 'cover-letter-plan.json' : undefined);
  // The letter's header matches the resume's: a copy's headerLocation (Benchling: "Everett, MA (Boston area)") swaps in on both.
  const resumeText = useFile(app.folder, app.files.includes('resume.json') ? 'resume.json' : undefined);
  if (!hasLetter) return <main className="p-10 font-sans text-[15px]">This application has no cover letter yet.</main>;
  if (md === undefined || txt === undefined || planText === undefined || resumeText === undefined) return null;
  const letter = txt ?? (md ? plainText(md) : '');
  const { plan } = readPlan(planText);
  const { body } = checkLetter(letter, plan);
  // The .md writes links as [text](url); the plain letter as "text (url)". The print shows the text, linked.
  const links = [...(md ?? '').matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => ({ text: withTypographicApostrophes(m[1]), url: m[2] }));
  return (
    <CoverLetterSheet
      name="Justin Girard"
      headline={withTypographicApostrophes(plan?.headerTitle ?? plan?.title ?? app.record.title ?? '')}
      heading={plan?.hideHeading ? false : undefined}
      contacts={tailoredContacts(JUSTIN_PDF_CONTACTS, parseResume(resumeText).resume)}
      mark={<ResumeAvatar />}
      body={withTypographicApostrophes(body)}
      links={links}
      date={letterDate(letter)}
      labels={(plan?.parts?.qualities ?? []).map((quality) => withTypographicApostrophes(quality.skill))}
      className="min-h-svh content-start bg-neutral-200 py-10 print:bg-white print:py-0"
    />
  );
}

function AuditsTab({ app, version }: { app: Application; version: number }) {
  const rounds = [...(app.record.audits ?? [])].filter((audit) => audit.resume || audit.coverLetter || audit.date).sort((a, b) => (a.round ?? 0) - (b.round ?? 0));
  const files = app.files.filter((file) => file.startsWith('audits/')).sort();
  const final = app.record.finalGrades;
  if (!rounds.length && !files.length) return <Empty>No audits yet. The hiring-auditor writes audits/round-N.md and its grades go in application.json.</Empty>;
  return (
    <div className="grid gap-10">
      {rounds.length ? (
        <section aria-labelledby="grades">
          <h2 id="grades" className={label}>Grades by round</h2>
          <table className="mt-3 w-full max-w-[640px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="text-[13px] text-muted-foreground">
                <th className="border-b border-foreground/15 py-2 pr-4 font-normal">Round</th>
                <th className="border-b border-foreground/15 py-2 pr-4 font-normal">Date</th>
                <th className="border-b border-foreground/15 py-2 pr-4 font-normal">Resume</th>
                <th className="border-b border-foreground/15 py-2 font-normal">Letter</th>
              </tr>
            </thead>
            <tbody>
              {rounds.map((audit, i) => (
                <tr key={i}>
                  <td className="border-b border-foreground/10 py-2 pr-4 tabular-nums">{audit.round}</td>
                  <td className="border-b border-foreground/10 py-2 pr-4 tabular-nums">{audit.date}</td>
                  <td className="border-b border-foreground/10 py-2 pr-4 font-medium">{audit.resume || '–'}</td>
                  <td className="border-b border-foreground/10 py-2 font-medium">{audit.coverLetter || '–'}</td>
                </tr>
              ))}
              {final?.resume || final?.coverLetter ? (
                <tr>
                  <td className="py-2 pr-4" colSpan={2}>Final{final.rounds ? ` (after ${final.rounds} rounds)` : ''}</td>
                  <td className="py-2 pr-4 font-medium">{final.resume || '–'}</td>
                  <td className="py-2 font-medium">{final.coverLetter || '–'}</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </section>
      ) : null}
      {files.map((file, i) => (
        <details key={file} open={i === files.length - 1} className={cn(card, 'max-w-[90ch]')}>
          <summary className="cursor-pointer text-[15px] font-medium">{file.replace(/^audits\//, '')}</summary>
          <div className="mt-4">
            <AuditFile folder={app.folder} name={file} version={version} />
          </div>
        </details>
      ))}
    </div>
  );
}

function AuditFile({ folder, name, version }: { folder: string; name: string; version: number }) {
  const text = useFile(folder, name, version);
  if (text == null) return null;
  return name.endsWith('.md') || name.endsWith('.txt') ? <Markdown text={text} /> : <a href={fileUrl(folder, name)} target="_blank" rel="noreferrer" className="underline">{name}</a>;
}

function LogTab({ app }: { app: Application }) {
  const { record } = app;
  const history = record.statusHistory?.filter((entry) => entry.status) ?? [];
  const contacts = record.contacts?.filter((contact) => contact.name || contact.role) ?? [];
  const followUps = record.followUps?.filter((step) => step.action) ?? [];
  return (
    <div className="grid max-w-[90ch] gap-10">
      <section aria-labelledby="history">
        <h2 id="history" className={label}>Status</h2>
        {history.length ? (
          <ol className="m-0 mt-3 grid list-none gap-0 border-l border-foreground/15 p-0 pl-5">
            {history.map((entry, i) => (
              <li key={i} className="relative pb-4 text-[15px] leading-snug last:pb-0">
                <span aria-hidden="true" className="absolute top-1.5 -left-[25px] size-2.5 rounded-full bg-foreground" />
                <span className="font-medium">{entry.status}</span> <span className="text-muted-foreground tabular-nums">{entry.date}</span>
                {entry.note ? <span className="block text-[14px] text-foreground/80">{entry.note}</span> : null}
              </li>
            ))}
          </ol>
        ) : (
          <p className="m-0 mt-3 text-[14px] text-muted-foreground">No status changes logged.</p>
        )}
      </section>
      <section aria-labelledby="submitted">
        <h2 id="submitted" className={label}>Submitted</h2>
        <p className="m-0 mt-3 text-[15px]">
          {record.submitted?.confirmedByJustin ? `Justin confirmed he submitted it${record.submitted.date ? ` on ${record.submitted.date}` : ''}.` : 'Not submitted. Only Justin submits, and it is marked here when he says so.'}
          {record.submitted?.resumeFile ? <span className="block text-[14px] text-muted-foreground">Resume: {record.submitted.resumeFile}</span> : null}
          {record.submitted?.coverLetterFile ? <span className="block text-[14px] text-muted-foreground">Letter: {record.submitted.coverLetterFile}</span> : null}
        </p>
      </section>
      <section aria-labelledby="contacts">
        <h2 id="contacts" className={label}>Contacts ({contacts.length})</h2>
        {contacts.length ? (
          <ul className="m-0 mt-3 grid list-none gap-2 p-0">
            {contacts.map((contact, i) => (
              <li key={i} className={cn(card, 'text-[14px] leading-snug')}>
                <span className="font-medium">{contact.name}</span> {contact.role ? <span className="text-muted-foreground">{contact.role}</span> : null}
                {contact.channel ? <span className="block text-muted-foreground">{contact.channel}</span> : null}
                {contact.note ? <span className="mt-1 block">{contact.note}</span> : null}
              </li>
            ))}
          </ul>
        ) : <p className="m-0 mt-3 text-[14px] text-muted-foreground">None yet.</p>}
      </section>
      <section aria-labelledby="follow-ups">
        <h2 id="follow-ups" className={label}>Follow-ups ({followUps.length})</h2>
        {followUps.length ? (
          <ul className="m-0 mt-3 grid list-none gap-1.5 p-0 text-[15px]">
            {followUps.map((step, i) => (
              <li key={i} className={cn('flex gap-3', step.done && 'text-muted-foreground line-through')}>
                <span className="w-[100px] shrink-0 tabular-nums">{step.date}</span>
                {step.action}
              </li>
            ))}
          </ul>
        ) : <p className="m-0 mt-3 text-[14px] text-muted-foreground">None yet.</p>}
      </section>
      {record.unverified?.length ? (
        <section aria-labelledby="unverified">
          <h2 id="unverified" className={label}>Not verified yet ({record.unverified.length})</h2>
          <ul className="m-0 mt-3 grid gap-1 pl-5 text-[15px]">{record.unverified.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      ) : null}
      {record.notes ? (
        <section aria-labelledby="notes">
          <h2 id="notes" className={label}>Notes</h2>
          <Markdown text={record.notes} className="mt-3" />
        </section>
      ) : null}
      <section aria-labelledby="files">
        <h2 id="files" className={label}>Files in the folder ({app.files.length})</h2>
        <p className="m-0 mt-2 font-mono text-[12px] break-all text-muted-foreground">Applications/{app.folder}/</p>
        <ul className="m-0 mt-2 grid list-none gap-1 p-0 font-mono text-[13px]">
          {app.files.map((file) => (
            <li key={file}>
              <a href={fileUrl(app.folder, file)} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">{file}</a>
              {file === 'suggestions.json' && app.drafts?.broken ? <span className="ml-2 font-sans text-[12px] text-amber-800">suggestions.json can't be read</span> : null}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Market                                                              */
/* ------------------------------------------------------------------ */

/** Below these, counts are anecdotes, and the view says so. */
const ENOUGH_SENT = 15;
const ENOUGH_ANSWERED = 5;

function tally(apps: Application[], pick: (record: ApplicationRecord) => string | undefined) {
  const rows = new Map<string, { all: number; sent: number; yes: number }>();
  for (const app of apps) {
    const key = pick(app.record)?.trim() || 'Not set';
    const row = rows.get(key) ?? { all: 0, sent: 0, yes: 0 };
    const status = statusOf(app.record);
    row.all++;
    if (SENT.includes(status)) row.sent++;
    if (MARKET_YES.includes(status)) row.yes++;
    rows.set(key, row);
  }
  return [...rows.entries()].sort((a, b) => b[1].all - a[1].all);
}

function Market({ applications }: { applications: Application[] }) {
  const sent = applications.filter((app) => SENT.includes(statusOf(app.record)));
  const answered = applications.filter((app) => MARKET_YES.includes(statusOf(app.record)));
  const enough = sent.length >= ENOUGH_SENT && answered.length >= ENOUGH_ANSWERED;
  const tables: { title: string; pick: (record: ApplicationRecord) => string | undefined }[] = [
    { title: 'Role family', pick: (record) => record.roleFamily },
    { title: 'Board it came from', pick: (record) => record.sourceBoard },
    { title: 'Letter formula', pick: (record) => record.letter?.formula },
    { title: 'Resume grade', pick: (record) => gradesOf(record).resume },
    { title: 'Letter grade', pick: (record) => gradesOf(record).coverLetter },
    { title: 'Fit', pick: (record) => record.fit?.rating },
  ];
  // Every resume change, and how the applications that carried it did.
  const changes = new Map<string, { area?: string; change?: string; sent: number; yes: number; apps: string[] }>();
  for (const app of sent) {
    for (const change of app.record.resumeChanges ?? []) {
      if (!change.change && !change.id) continue;
      const key = change.id || change.change!;
      const row = changes.get(key) ?? { area: change.area, change: change.change, sent: 0, yes: 0, apps: [] };
      row.sent++;
      if (MARKET_YES.includes(statusOf(app.record))) {
        row.yes++;
        row.apps.push(app.record.company || app.folder);
      }
      changes.set(key, row);
    }
  }
  const worked = [...changes.entries()].filter(([, row]) => row.yes > 0).sort((a, b) => b[1].yes - a[1].yes || a[1].sent - b[1].sent);
  const th = 'border-b border-foreground/15 py-2 pr-4 text-[13px] font-normal text-muted-foreground';
  const td = 'border-b border-foreground/10 py-2 pr-4 tabular-nums';

  return (
    <div data-market="">
      <h1 className="m-0 font-heading text-[clamp(30px,3.4vw,48px)] leading-[1.05] font-medium tracking-[-0.02em]">Market</h1>
      <p className="m-0 mt-3 max-w-[64ch] text-[16px] leading-snug text-muted-foreground">
        What the applications did. A change moves to the master resume only after the market rewards it, and only with Justin's OK.
      </p>
      <dl className="m-0 mt-8 grid max-w-[720px] grid-cols-2 gap-3 sm:grid-cols-4">
        {(
          [
            ['In the archive', applications.length],
            ['Sent', sent.length],
            ['Recruiter screen or later', answered.length],
            ['Answer rate', sent.length ? `${Math.round((answered.length / sent.length) * 100)}%` : '–'],
          ] as const
        ).map(([name, value]) => (
          <div key={name} className={card}>
            <dt className="text-[13px] text-muted-foreground">{name}</dt>
            <dd className="m-0 mt-1 text-[28px] leading-none font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      {!enough ? (
        <p data-too-few="" className="m-0 mt-6 max-w-[72ch] rounded-2xl bg-amber-50 px-5 py-4 text-[15px] leading-snug text-amber-950">
          Too few to read anything into yet: {sent.length} sent and {answered.length} at a recruiter screen or later. The counts mean something from about {ENOUGH_SENT} sent and {ENOUGH_ANSWERED} answered. Until then, read these as notes, not trends.
        </p>
      ) : null}

      <div className="mt-10 grid gap-8 xl:grid-cols-2">
        {tables.map((table) => {
          const rows = tally(applications, table.pick);
          return (
            <section key={table.title} aria-label={table.title}>
              <h2 className={label}>{table.title}</h2>
              {rows.length ? (
                <table className="mt-3 w-full border-collapse text-left text-[15px]">
                  <thead>
                    <tr>
                      <th className={th}></th>
                      <th className={th}>All</th>
                      <th className={th}>Sent</th>
                      <th className={th}>Screen or later</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map(([key, row]) => (
                      <tr key={key}>
                        <td className={td}>{key}</td>
                        <td className={td}>{row.all}</td>
                        <td className={td}>{row.sent}</td>
                        <td className={td}>{row.yes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="m-0 mt-3 text-[14px] text-muted-foreground">Nothing yet.</p>
              )}
            </section>
          );
        })}
      </div>

      <section aria-labelledby="worked" className="mt-12">
        <h2 id="worked" className={label}>Resume changes in applications that reached a recruiter screen or later ({worked.length})</h2>
        <p className="m-0 mt-2 max-w-[72ch] text-[14px] text-muted-foreground">The list to decide from: what to promote to the master. “Sent” counts every sent application that carried the change.</p>
        {worked.length ? (
          <table className="mt-3 w-full border-collapse text-left text-[15px]">
            <thead>
              <tr>
                <th className={th}>Change</th>
                <th className={th}>Area</th>
                <th className={th}>Screen or later</th>
                <th className={th}>Sent</th>
                <th className={th}>Where</th>
              </tr>
            </thead>
            <tbody>
              {worked.map(([key, row]) => (
                <tr key={key}>
                  <td className={cn(td, 'max-w-[48ch]')}>
                    <span className="block font-medium">{key}</span>
                    {row.change && row.change !== key ? <span className="block text-[14px] text-foreground/80">{stripMarks(row.change)}</span> : null}
                  </td>
                  <td className={td}>{row.area}</td>
                  <td className={td}>{row.yes}</td>
                  <td className={td}>{row.sent}</td>
                  <td className={td}>{row.apps.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="m-0 mt-3 text-[14px] text-muted-foreground">None yet: no application has reached a recruiter screen.</p>
        )}
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Print                                                               */
/* ------------------------------------------------------------------ */

/** The tailored resume alone, as it prints: the same path as #/resume/print, for scripts/application-pdf.mjs. */
function PrintView({ app }: { app: Application }) {
  const text = useFile(app.folder, app.files.includes('resume.json') ? 'resume.json' : undefined);
  const { resume, error } = parseResume(text);
  if (!app.files.includes('resume.json')) return <main className="p-10 font-sans text-[15px]">This application has no resume.json yet.</main>;
  if (error) return <main className="p-10 font-sans text-[15px]">resume.json: {error}</main>;
  if (!resume) return null;
  const sheets = tailoredSheets(resume);
  return (
    <div className={COMPACT_HEAD}>
      <ResumeSheets
      moreRoles={JUSTIN_MORE_ROLES}
      data={withTypographicApostrophes(sheets.data)}
      contacts={tailoredContacts(JUSTIN_PDF_CONTACTS, resume)}
      skillLines={withTypographicApostrophes(sheets.skillLines)}
      titles={sheets.titles}
      mark={<ResumeAvatar />}
      topSkills={withTypographicApostrophes(sheets.topSkills)}
      className="min-h-svh content-start bg-neutral-200 py-10 print:bg-white print:py-0"
      />
    </div>
  );
}

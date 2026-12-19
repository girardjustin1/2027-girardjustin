import { useCallback, useEffect, useState } from 'react';

import type { ResumeData } from '@/components/resume/resume';
import { stripMarks } from '@/components/resume-document/resume-marks';
import { RESUME_TWO_PAGE } from '@/content/justin-resume-two-page';
import { JUSTIN_RESUME_SHEETS, JUSTIN_SKILL_LINES, JUSTIN_TOP_SKILLS } from '@/content/justin-resume-sheets';

/**
 * Justin's job-application archive (Dec 15 2026: "start making an archive of all jobs applied ... a side rail
 * navigation that will keep each job we applied for and a suite of elements per each resume and cover letter we
 * tweak"). The folders are in the workspace (2026 Portfolio/Applications), written by the agents; the dev server
 * hands them over (vite.config.ts, /__applications). Nothing here is ever built into the site.
 */

/** One application's record, as Applications/_template/application.json lays it out. Every field may be missing. */
export type ApplicationRecord = {
  company?: string;
  title?: string;
  postingUrl?: string;
  sourceBoard?: string;
  dateFound?: string;
  workMode?: string;
  roleFamily?: string;
  fit?: { rating?: string; missingMustHaves?: string[] };
  status?: string;
  statusHistory?: { status?: string; date?: string; note?: string }[];
  resumeChanges?: { id?: string; area?: string; change?: string; reason?: string }[];
  letter?: { formula?: string; proofPoints?: string[] };
  audits?: { round?: number; date?: string; resume?: string; coverLetter?: string; file?: string }[];
  finalGrades?: { resume?: string; coverLetter?: string; rounds?: number };
  submitted?: { confirmedByJustin?: boolean; date?: string; resumeFile?: string; coverLetterFile?: string };
  contacts?: { name?: string; role?: string; channel?: string; note?: string }[];
  followUps?: { date?: string; action?: string; done?: boolean }[];
  unverified?: string[];
  notes?: string;
  /**
   * Which parts of the application an agent is working on now, by tab id (brief, sentiment, posting, documents,
   * prospects, audits, answers, rehearse): `"working"` while it does, removed when it's done. The tool shows a yellow
   * dot for these, a red one for a part no agent has touched yet, and nothing once the part is there.
   */
  work?: Partial<Record<string, 'working'>>;
};

export type Application = {
  folder: string;
  record: ApplicationRecord;
  error?: string;
  files: string[];
  changed: number;
  questions?: { total: number; unanswered: number };
  /** Drafted answers waiting beside unanswered questions; broken when suggestions.json is there but can't be read. */
  drafts?: { ready: number; broken: boolean };
};

/** A drafted answer to one question (suggestions.json, by the GJ Copywriter Agent; Dec 15 2026). Read only: a draft until Justin saves his own. */
export type Suggestion = {
  answer: string | string[];
  by?: string;
  on?: string;
  basis?: string;
  sources?: string[];
  needsJustin?: string | string[];
  walter?: number | null;
};

/** Whether a draft carries an answer to use, or only a note for Justin. */
export const hasDraft = (suggestion: Pick<Suggestion, 'answer'>) => (Array.isArray(suggestion.answer) ? suggestion.answer.some((item) => item.trim()) : !!suggestion.answer?.trim());
/** What the draft says only Justin can supply, as a list. */
export const needsOf = (suggestion: Pick<Suggestion, 'needsJustin'>) => (Array.isArray(suggestion.needsJustin) ? suggestion.needsJustin : [suggestion.needsJustin ?? '']).filter((item): item is string => typeof item === 'string' && !!item.trim()).map((item) => item.trim());

/** The drafts in a suggestions.json, by question id; empty when the file is missing or can't be read. */
export function readSuggestions(text: string | null | undefined): Record<string, Suggestion> {
  if (!text) return {};
  try {
    const drafts = JSON.parse(text).suggestions;
    if (!drafts || typeof drafts !== 'object' || Array.isArray(drafts)) return {};
    const out: Record<string, Suggestion> = {};
    for (const [id, value] of Object.entries(drafts as Record<string, Partial<Suggestion>>)) {
      if (!value || typeof value !== 'object') continue;
      const answer = Array.isArray(value.answer) ? value.answer.filter((item): item is string => typeof item === 'string' && !!item.trim()) : typeof value.answer === 'string' ? value.answer : '';
      // A draft with no answer still counts when it says what only Justin can supply ("Needs you").
      if (hasDraft({ answer }) || needsOf(value).length) out[id] = { ...value, answer } as Suggestion;
    }
    return out;
  } catch {
    return {};
  }
}

/** A question an agent asks Justin, in the folder's questions.json (Dec 15 2026). He answers it in the tool. */
export type Question = {
  id: string;
  askedBy?: string;
  askedOn?: string;
  question: string;
  why?: string;
  /** Where the answer goes ("application.json → sourceBoard"). */
  field?: string;
  kind?: 'choice' | 'multi' | 'text' | 'salary';
  options?: string[];
  /** For kind "salary": the range, the recommendation and how sure the agent is at each step. */
  salary?: SalaryData;
  answer?: string | string[];
  answeredOn?: string;
};

/** A pay question's figures (Dec 15 2026): a range to pick from, and the agent's confidence at each step. Private. */
export type SalaryBand = { at: number; confidence: number; zone: string; note?: string };
export type SalaryData = {
  currency?: string;
  min: number;
  max: number;
  step: number;
  recommended: number;
  postedFloor?: number;
  boardMinimum?: number;
  bands: SalaryBand[];
  answerTemplate?: string;
  sources?: string[];
  brief?: string;
};

const num = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);
/** The salary figures when they are whole enough to draw, or null (the question then falls back to a text box). */
export function readSalary(value: unknown): SalaryData | null {
  if (!value || typeof value !== 'object') return null;
  const s = value as Partial<SalaryData>;
  if (!num(s.min) || !num(s.max) || !num(s.step) || !num(s.recommended) || s.step <= 0 || s.max <= s.min) return null;
  const bands = Array.isArray(s.bands) ? s.bands.filter((b) => b && num(b.at) && num(b.confidence) && typeof b.zone === 'string').sort((a, b) => a.at - b.at) : [];
  if (!bands.length) return null;
  return { ...s, min: s.min, max: s.max, step: s.step, recommended: Math.min(s.max, Math.max(s.min, s.recommended)), bands } as SalaryData;
}

/** The band a figure falls in (the last one at or under it), and the confidence there, read between bands. */
export function bandAt(salary: SalaryData, value: number): { band: SalaryBand; confidence: number } {
  const { bands } = salary;
  const below = [...bands].reverse().find((b) => b.at <= value) ?? bands[0];
  const above = bands.find((b) => b.at > value);
  if (!above || below.at > value) return { band: below, confidence: Math.round(below.confidence) };
  const t = (value - below.at) / (above.at - below.at);
  return { band: below, confidence: Math.round(below.confidence + (above.confidence - below.confidence) * t) };
}

export const formatMoney = (value: number, currency = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);

/** The figure a saved answer names first ("$140,000 base; ..."), on the slider's steps, or null. */
export function figureIn(answer: string, salary: SalaryData): number | null {
  const match = /\$?\s*(\d{2,3}(?:,\d{3})+|\d{4,7}|\d{2,3}(?:\.\d+)?\s*k)\b/i.exec(answer);
  if (!match) return null;
  const raw = match[1].toLowerCase().replace(/[,\s]/g, '');
  const value = raw.endsWith('k') ? parseFloat(raw) * 1000 : Number(raw);
  if (!Number.isFinite(value)) return null;
  return snapSalary(value, salary);
}
export const snapSalary = (value: number, s: SalaryData) => Math.min(s.max, Math.max(s.min, s.min + Math.round((value - s.min) / s.step) * s.step));

export const fillTemplate = (salary: SalaryData, value: number) =>
  (salary.answerTemplate ?? '{base}').replaceAll('{base}', formatMoney(value, salary.currency));

export const isAnswered = (question: Question) => (Array.isArray(question.answer) ? question.answer.length > 0 : !!String(question.answer ?? '').trim());

/** Saves one answer through the dev server, which writes it into questions.json and nothing else. */
export async function saveAnswer(folder: string, id: string, answer: string | string[]): Promise<Question> {
  const res = await fetch('/__applications/answer', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ folder, id, answer }) });
  const body = (await res.json().catch(() => ({}))) as { question?: Question; error?: string };
  if (!res.ok || !body.question) throw new Error(body.error ?? `The dev server answered ${res.status}.`);
  return body.question;
}

/** The statuses, in the order an application moves through them (Applications/README.md). */
export const STATUSES = ['drafted', 'ready', 'applied', 'no response', 'declined', 'recruiter screen', 'interview', 'multiple interviews', 'offer', 'withdrawn'] as const;

/** The rail's groups: where an application is now. */
export const STATUS_GROUPS: { label: string; statuses: string[] }[] = [
  { label: 'Drafted', statuses: ['drafted'] },
  { label: 'Ready', statuses: ['ready'] },
  { label: 'Applied', statuses: ['applied'] },
  { label: 'Recruiter screen', statuses: ['recruiter screen'] },
  { label: 'Interviewing', statuses: ['interview', 'multiple interviews'] },
  { label: 'Offer', statuses: ['offer'] },
  { label: 'Closed', statuses: ['no response', 'declined', 'withdrawn'] },
];

/** Statuses that mean the market answered: a recruiter screen or further. */
export const MARKET_YES = ['recruiter screen', 'interview', 'multiple interviews', 'offer'];
/** Statuses that mean the application went out. */
export const SENT = ['applied', 'no response', 'declined', ...MARKET_YES];

export const statusOf = (record: ApplicationRecord) => (record.status ?? 'drafted').trim().toLowerCase();

/** The grade the auditor gave last: the final grades once set, or else the latest round's. */
export function gradesOf(record: ApplicationRecord): { resume?: string; coverLetter?: string } {
  const last = [...(record.audits ?? [])].filter((audit) => audit.resume || audit.coverLetter).sort((a, b) => (a.round ?? 0) - (b.round ?? 0)).at(-1);
  return { resume: record.finalGrades?.resume || last?.resume || undefined, coverLetter: record.finalGrades?.coverLetter || last?.coverLetter || undefined };
}

/** The archive, fetched from the dev server, with a way to read it again. */
export function useApplications() {
  const [state, setState] = useState<{ loading: boolean; error?: string; root?: string; applications: Application[] }>({ loading: true, applications: [] });
  const load = useCallback(() => {
    fetch('/__applications', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`The dev server answered ${res.status}.`))))
      .then((body: { root: string; applications: Application[] }) => setState({ loading: false, root: body.root, applications: body.applications.map((app) => ({ ...app, record: app.record ?? {} })) }))
      .catch((error: Error) => setState({ loading: false, error: error.message, applications: [] }));
  }, []);
  useEffect(() => {
    load();
    // Read again when the window comes back into focus: the agents write the files while it is open.
    window.addEventListener('focus', load);
    return () => window.removeEventListener('focus', load);
  }, [load]);
  return { ...state, reload: load };
}

export const fileUrl = (folder: string, name: string) => `/__applications/file?folder=${encodeURIComponent(folder)}&name=${encodeURIComponent(name)}`;

/** One text file of one application: undefined while it loads, null when it is not there. */
export function useFile(folder: string, name: string | undefined, version = 0) {
  const key = name ? `${folder}\n${name}\n${version}` : '';
  const [got, setGot] = useState<{ key: string; text: string | null }>({ key: '', text: null });
  useEffect(() => {
    if (!name) return;
    let live = true;
    fetch(fileUrl(folder, name), { cache: 'no-store' })
      .then((res) => (res.ok ? res.text() : null))
      .catch(() => null)
      .then((text) => {
        if (live) setGot({ key, text });
      });
    return () => {
      live = false;
    };
  }, [folder, name, key]);
  if (!name) return null;
  return got.key === key ? got.text : undefined;
}

/** A tailored resume: the exact keys of the JSON block in Resume-Master/resume-two-page-2026-12-03.md. */
export type TailoredResume = {
  sections?: string[];
  summary?: string;
  topSkills?: string[];
  experience: { company: string; title: string; location?: string; dates?: string; about?: string; links?: { label: string; url: string }[]; bullets?: string[] }[];
  /** Optional (Dec 15 2026): projects, shaped like an experience item; `company` (or `name`) is the project, `title` may be empty. */
  projects?: { company?: string; name?: string; title?: string; location?: string; dates?: string; about?: string; links?: { label: string; url: string }[]; bullets?: string[] }[];
  education?: { school: string; degree: string; location?: string; dates?: string };
  skills?: { label: string; items: string }[];
  /** Optional (Dec 18 2026): replaces "Everett, MA · Remote" in this copy's header only (Benchling: "Everett, MA (Boston area)", Justin's call). */
  headerLocation?: string;
};

/** The header contacts for one tailored copy: the standard line, with its location swapped when resume.json sets headerLocation. */
export function tailoredContacts<T extends { label: string }>(contacts: T[], resume?: TailoredResume | null): T[] {
  const location = resume?.headerLocation?.trim();
  return location ? contacts.map((contact) => (contact.label === 'Everett, MA · Remote' ? { ...contact, label: location } : contact)) : contacts;
}

/** A tailored resume as the pages draw it: the same mapping the live resume uses, with nothing filtered out. */
export function tailoredSheets(resume: TailoredResume) {
  const [summary, experience, education, skills] = resume.sections?.length ? resume.sections : RESUME_TWO_PAGE.sections;
  const data: ResumeData = {
    name: 'Justin Girard',
    headline: 'Product Designer',
    contact: [],
    summary: resume.summary,
    experience: (resume.experience ?? []).map((role) => {
      const [start, end = ''] = String(role.dates ?? '').split(' – ');
      return {
        company: role.company,
        title: role.title,
        start,
        end,
        location: role.location || undefined,
        about: role.about || undefined,
        links: Array.isArray(role.links) ? role.links.map((link) => ({ label: link.label, href: link.url })) : undefined,
        bullets: role.bullets ?? [],
      };
    }),
    projects: (resume.projects ?? []).map((project) => {
      const [start, end = ''] = String(project.dates ?? '').split(' \u2013 ');
      return {
        company: project.company ?? project.name ?? '',
        title: project.title ?? '',
        start,
        end,
        location: project.location || undefined,
        about: project.about || undefined,
        links: Array.isArray(project.links) ? project.links.map((link) => ({ label: link.label, href: link.url })) : undefined,
        bullets: project.bullets ?? [],
      };
    }),
    education: resume.education ? [{ school: resume.education.school, credential: resume.education.degree, location: resume.education.location, date: resume.education.dates }] : [],
  };
  return {
    data,
    titles: { summary, experience, education, skills },
    topSkills: resume.topSkills ?? [],
    skillLines: (resume.skills ?? []).map((line) => ({ label: line.label, items: line.items })),
  };
}

/** Reads a resume file, or says what is wrong with it. */
export function parseResume(text: string | null | undefined): { resume?: TailoredResume; error?: string } {
  if (text == null) return {};
  try {
    const resume = JSON.parse(text) as TailoredResume;
    if (!Array.isArray(resume.experience)) return { error: 'It has no "experience" list.' };
    return { resume };
  } catch (e) {
    return { error: `It does not parse: ${(e as Error).message}` };
  }
}

/* ------------------------------------------------------------------ */
/* What a tailored resume changed against the master (the live one)    */
/* ------------------------------------------------------------------ */

const words = (text: string) => new Set(text.toLowerCase().match(/[a-z0-9$%.,']+/g)?.map((word) => word.replace(/[.,]$/, '')) ?? []);
/** How alike two bullets are: shared words over all words (0 to 1). */
function likeness(a: string, b: string) {
  const x = words(a);
  const y = words(b);
  let shared = 0;
  for (const word of x) if (y.has(word)) shared++;
  return shared / Math.max(1, x.size + y.size - shared);
}
/** Two bullets this alike are one bullet reworded, not one cut and another added. */
const REWORDED_AT = 0.45;

export type BulletChange =
  | { kind: 'added'; text: string }
  | { kind: 'cut'; text: string }
  | { kind: 'reworded'; from: string; to: string }
  | { kind: 'moved'; text: string; from: number; to: number };

export type RoleDiff = { company: string; state: 'same' | 'changed' | 'added' | 'cut'; changes: BulletChange[] };

export type ResumeDiff = {
  summary: { from: string; to: string } | null;
  topSkills: { added: string[]; cut: string[] };
  skills: { label: string; added: string[]; cut: string[] }[];
  roles: RoleDiff[];
  roleOrderChanged: boolean;
  /** How many changes in all. */
  count: number;
};

const MASTER = {
  summary: JUSTIN_RESUME_SHEETS.summary ?? '',
  topSkills: [...JUSTIN_TOP_SKILLS],
  skills: JUSTIN_SKILL_LINES,
  roles: JUSTIN_RESUME_SHEETS.experience.map((role) => ({ company: role.company, bullets: role.bullets.map(stripMarks) })),
};

function diffBullets(master: string[], tailored: string[]): BulletChange[] {
  const changes: BulletChange[] = [];
  const left = master.filter((bullet) => !tailored.includes(bullet));
  const fresh = tailored.filter((bullet) => !master.includes(bullet));
  // Pair each new bullet with the most alike of the master's missing ones.
  const paired = new Set<string>();
  for (const bullet of fresh) {
    const best = left.filter((old) => !paired.has(old)).map((old) => ({ old, score: likeness(old, bullet) })).sort((a, b) => b.score - a.score)[0];
    if (best && best.score >= REWORDED_AT) {
      paired.add(best.old);
      changes.push({ kind: 'reworded', from: best.old, to: bullet });
    } else changes.push({ kind: 'added', text: bullet });
  }
  for (const old of left) if (!paired.has(old)) changes.push({ kind: 'cut', text: old });
  // Bullets kept word for word that changed place among the kept ones.
  const keptMaster = master.filter((bullet) => tailored.includes(bullet));
  const keptTailored = tailored.filter((bullet) => master.includes(bullet));
  keptTailored.forEach((bullet, i) => {
    const was = keptMaster.indexOf(bullet);
    if (was !== i) changes.push({ kind: 'moved', text: bullet, from: master.indexOf(bullet) + 1, to: tailored.indexOf(bullet) + 1 });
  });
  return changes;
}

const listDiff = (master: string[], tailored: string[]) => ({ added: tailored.filter((item) => !master.includes(item)), cut: master.filter((item) => !tailored.includes(item)) });
const items = (line: string) => line.split(/,\s*/).map((item) => item.trim()).filter(Boolean);

export function diffResume(resume: TailoredResume): ResumeDiff {
  const tailored = {
    summary: resume.summary ?? '',
    topSkills: [...(resume.topSkills ?? [])],
    roles: (resume.experience ?? []).map((role) => ({ company: role.company, bullets: (role.bullets ?? []).map(stripMarks) })),
  };
  const roles: RoleDiff[] = [];
  // Projects aren't on the master: each shows as added, marked as a project.
  for (const project of resume.projects ?? []) roles.push({ company: `${project.company ?? project.name ?? 'Project'} (project)`, state: 'added', changes: (project.bullets ?? []).map((text) => ({ kind: 'added', text: stripMarks(text) })) });
  for (const role of tailored.roles) {
    const master = MASTER.roles.find((other) => other.company === role.company);
    if (!master) roles.push({ company: role.company, state: 'added', changes: role.bullets.map((text) => ({ kind: 'added', text })) });
    else {
      const changes = diffBullets(master.bullets, role.bullets);
      roles.push({ company: role.company, state: changes.length ? 'changed' : 'same', changes });
    }
  }
  for (const master of MASTER.roles) if (!tailored.roles.some((role) => role.company === master.company)) roles.push({ company: master.company, state: 'cut', changes: master.bullets.map((text) => ({ kind: 'cut', text })) });
  const order = (list: { company: string }[], keep: string[]) => list.map((role) => role.company).filter((company) => keep.includes(company));
  const both = MASTER.roles.map((role) => role.company).filter((company) => tailored.roles.some((role) => role.company === company));
  const roleOrderChanged = order(MASTER.roles, both).join('|') !== order(tailored.roles, both).join('|');
  const skills = (resume.skills ?? []).map((line) => {
    const master = MASTER.skills.find((other) => other.label === line.label);
    return { label: line.label, ...listDiff(master ? items(master.items) : [], items(line.items)) };
  });
  for (const master of MASTER.skills) if (!(resume.skills ?? []).some((line) => line.label === master.label)) skills.push({ label: master.label, added: [], cut: items(master.items) });
  const summary = tailored.summary !== MASTER.summary ? { from: MASTER.summary, to: tailored.summary } : null;
  const topSkills = listDiff(MASTER.topSkills, tailored.topSkills);
  const count =
    (summary ? 1 : 0) +
    topSkills.added.length +
    topSkills.cut.length +
    skills.reduce((n, line) => n + line.added.length + line.cut.length, 0) +
    roles.reduce((n, role) => n + role.changes.length, 0) +
    (roleOrderChanged ? 1 : 0);
  return { summary, topSkills, skills: skills.filter((line) => line.added.length || line.cut.length), roles: roles.filter((role) => role.state !== 'same'), roleOrderChanged, count };
}

/** Words in a letter, as a person counts them. */
export const wordCount = (text: string) => text.trim().split(/\s+/).filter((word) => /[A-Za-z0-9]/.test(word)).length;

/** A letter in Markdown as plain text, for a form field. */
export const plainText = (markdown: string) =>
  markdown
    .replace(/^#+\s*/gm, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1$2')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

import { stripMarks } from '@/components/resume-document/resume-marks';

/** The band Justin set (Dec 18 2026): moderate coverage gets more interviews than the highest. */
export const COVERAGE_BAND = { low: 45, high: 59 } as const;

export type CoverageBand = 'low' | 'in band' | 'high';

export type KeywordCoverage = { found: string[]; missing: string[]; percent: number; band: CoverageBand };

/** Small words that don't have to appear for a term to count. */
const SKIP = new Set(['and', 'or', 'the', 'of', 'to', 'a', 'with', 'through', 'in', 'for', 'from']);

const normalize = (text: string) => text.toLowerCase().replace(/[‘’]/g, "'");

/**
 * The main words of a term, as they're matched: lowercase, the small words dropped, and a plural "s" taken off a
 * longer word so "states" also finds "state" and "ideas" finds "idea".
 */
export function termWords(term: string): string[] {
  // Notes in parentheses ("WCAG (knowledge only)") are for the reader, not part of the term.
  return (normalize(term).replace(/\([^)]*\)/g, ' ').match(/[a-z0-9][a-z0-9'+.#-]*/g) ?? [])
    .map((word) => word.replace(/\.$/, ''))
    .filter((word) => word && !SKIP.has(word))
    .map((word) => (word.length > 4 && word.endsWith('s') && !word.endsWith('ss') ? word.slice(0, -1) : word));
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** A term is found when every main word starts a word somewhere in the resume. */
export function termFound(term: string, resumeText: string): boolean {
  const text = normalize(resumeText);
  const words = termWords(term);
  return words.length > 0 && words.every((word) => new RegExp(`(?<![a-z0-9])${escape(word)}`).test(text));
}

export function bandOf(percent: number): CoverageBand {
  return percent < COVERAGE_BAND.low ? 'low' : percent > COVERAGE_BAND.high ? 'high' : 'in band';
}

/** How many of the posting's own terms the resume carries, as a share of all of them. */
export function keywordCoverage(terms: string[], resumeText: string): KeywordCoverage {
  const found = terms.filter((term) => termFound(term, resumeText));
  const missing = terms.filter((term) => !found.includes(term));
  const percent = terms.length ? Math.round((100 * found.length) / terms.length) : 0;
  return { found, missing, percent, band: bandOf(percent) };
}

/** The terms job-applications lists in intake.md under "## The posting's own terms": one paragraph, split on " · ". */
export function postingTerms(intake: string): string[] {
  const match = intake.match(/^## The posting.s own terms[^\n]*\n+([^\n]+)/m);
  return match ? match[1].split(' · ').map((term) => term.trim()).filter(Boolean) : [];
}

type ResumeLike = {
  summary?: string;
  topSkills?: string[];
  experience?: { company?: string; title?: string; about?: string; bullets?: string[] }[];
  projects?: { company?: string; name?: string; title?: string; about?: string; bullets?: string[] }[];
  skills?: { label: string; items: string }[];
};

/**
 * Everything a reader of the tailored resume sees that terms can match: summary, top skills, roles, bullets, skills.
 * Two things are left out because they match by accident: the summary's closing objective ("Now looking to bring that to
 * TeamSnap as Product Designer, Scheduling" made "scheduling experience" count), and the skills group labels ("Build and
 * tools" made "prototyping tools" count).
 */
export function resumeText(resume: ResumeLike): string {
  const roles = [...(resume.experience ?? []), ...(resume.projects ?? [])].flatMap((role) => [
    role.company,
    'name' in role ? role.name : undefined,
    role.title,
    role.about,
    ...(role.bullets ?? []),
  ]);
  const summary = resume.summary?.replace(/\s*Now looking to bring[^.]*\.?\s*$/i, '');
  return [summary, (resume.topSkills ?? []).join(' · '), ...roles, ...(resume.skills ?? []).map((skill) => skill.items)]
    .filter(Boolean)
    .map((part) => stripMarks(part as string))
    .join('\n');
}

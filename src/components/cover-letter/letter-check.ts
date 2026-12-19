import { stripMarks } from '@/components/resume-document/resume-marks';

/**
 * The checks behind the cover letter tool: where each part of the letter's template sits in the
 * letter, and whether the letter agrees with the resume it goes out with. Pure functions only; the
 * view (`letter-tool.tsx`) draws what these return.
 *
 * The template is the one Justin bought (Inès Mir): a header, "Dear <COMPANY NAME>", the
 * <JOB TITLE> and two <PASSION>s, two <PREV COMPANY>s and two <SKILL>s, then two or three
 * <QUALITY>s, each a skill backed by a sentence of experience, the context, the action and its
 * impact ("better with numbers"), then the close, the sign-off and the date.
 */

/** The parts of the template a letter is built from, in the order they appear. */
export type LetterPart = 'company' | 'title' | 'passion' | 'prevCompany' | 'skill' | 'quality' | 'experience' | 'context' | 'action' | 'impact' | 'number';
export const LETTER_PARTS: LetterPart[] = ['company', 'title', 'passion', 'prevCompany', 'skill', 'quality', 'experience', 'context', 'action', 'impact', 'number'];

/** What each switch is called, in the template's own words. */
export const PART_LABELS: Record<LetterPart, string> = {
  company: 'Company name',
  title: 'Job title',
  passion: 'Passions',
  prevCompany: 'Previous companies',
  skill: 'Skills',
  quality: 'Qualities',
  experience: 'Experience',
  context: 'Context',
  action: 'Action',
  impact: 'Impact',
  number: 'Numbers',
};


/** How each part of the template shows when it is lit: a tint and a style of underline, as the resume's marks do. */
export const LETTER_STYLE: Record<LetterPart, { tint: string; line: string }> = {
  company: { tint: '#e9d5ff', line: 'solid' },
  title: { tint: '#e9d5ff', line: 'dashed' },
  passion: { tint: '#fbcfe8', line: 'solid' },
  prevCompany: { tint: '#ffe1b8', line: 'dashed' },
  skill: { tint: '#fff3a6', line: 'dotted' },
  quality: { tint: '#d3e2ff', line: 'solid' },
  experience: { tint: '#cdeffb', line: 'solid' },
  context: { tint: '#e7e5e4', line: 'dotted' },
  action: { tint: '#ffd3ca', line: 'solid' },
  impact: { tint: '#c4f0d6', line: 'wavy' },
  number: { tint: '#c4f0d6', line: 'double' },
};


/** One quality: the skill it proves (its bold label) and the four sentences that back it. Each holds exact text from the letter. */
export type PlanQuality = { skill: string; experience?: string | string[]; context?: string | string[]; action?: string | string[]; impact?: string | string[] };

/** The letter's plan (cover-letter-plan.json): which words of the letter fill which slot of the template, and why. */
export type LetterPlan = {
  /** Which master and template the letter was built from. */
  template?: string;
  company?: string;
  title?: string;
  /** The line under his name on the printed letter, when it should differ from the posting's exact title (Benchling: "Applying for: Product Designer, Chemistry"). The title check still reads `title`. */
  headerTitle?: string;
  /** Leave the "Cover letter / from …" heading off the printed letter (Benchling only, Justin's call, Dec 18 2026). */
  hideHeading?: boolean;
  parts?: {
    passions?: string[];
    prevCompanies?: string[];
    skills?: string[];
    qualities?: PlanQuality[];
  };
  /** Names and figures that come from somewhere other than the resume, such as the company's own product, with where each was checked. */
  allow?: { text: string; source?: string }[];
  /** The posting's own terms, to count which the letter uses. */
  postingTerms?: string[];
  /** What the letter's author recommends: one row per slot or decision, with the reason. */
  recommendations?: { area: string; pick: string; why?: string }[];
  /** The strategy in a few lines: what the letter leads with and why. */
  strategy?: string[];
  /** What the posting asks for that the letter can't honestly claim yet. */
  gaps?: string[];
  /** Why each section of the letter reads as it does, in letter order: the decision, the reason, what it answers in the posting, where the facts come from, and what was weighed and left out. */
  decisions?: LetterDecision[];
};

/** One section's reasoning, shown beside the letter. */
export type LetterDecision = {
  /** The section, as a reader would name it ("Opening", "Quality 1: Scheduling a live event"). */
  section: string;
  /** Exact text from the letter this decision is about, to light it on the page. */
  anchor?: string;
  /** What was decided, in one line. */
  decision: string;
  /** Why. */
  why: string;
  /** The posting's own words this section answers. */
  answers?: string[];
  /** Where the facts come from (resume line, profile, Justin's answer). */
  source?: string;
  /** What else was weighed, and why it lost. */
  considered?: string;
  /** Who decided it: "Justin" when it was his call, otherwise the agent. */
  by?: string;
};

/** The parts of a resume the letter is checked against (the tailored resume.json keys). */
export type ResumeLike = {
  summary?: string;
  topSkills?: string[];
  experience: { company: string; title: string; about?: string; bullets?: string[] }[];
  skills?: { label: string; items: string }[];
};

export type Span = { part: LetterPart; from: number; to: number; text: string };
export type CheckState = 'pass' | 'warn' | 'fail';
export type Check = { id: string; state: CheckState; label: string; detail?: string };
export type Claim = { kind: 'number' | 'name'; text: string; found: 'resume' | 'posting' | 'allowed' | null; source?: string };

export const WORD_RANGE = { min: 250, max: 350 } as const;
/** Words the studio brief and CLAUDE.md bar from every piece of Justin's copy, plus claims he never makes. */
export const BANNED = ['passionate', 'leverage', 'leveraging', 'spearheaded', 'seamless', 'seamlessly', 'results-driven', 'utilized', 'secured', '20 years'];

const NUMBER_WORDS: Record<string, string> = {
  two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12',
  thirteen: '13', fifteen: '15', twenty: '20', hundred: '100', thousand: '1,000', dozen: '12',
};
/** Template lines that hold a number word but make no claim. */
const FIXED_PHRASES = ['Two things I can bring from day one', 'two or three'];
/** Words that start a sentence or a line and are not names. */
const NOT_NAMES = new Set(
  'I Im Ive Id Ill A An The This That These Those There Then Dear Sincerely Best Thanks Thank Two Three Four Five Six Seven Eight Nine Ten At In On Over With Without From For If When While After Before Because And But Or So As By To My Our Your Their Its We You Youll Youve They He She It Every Each All Most Some One Also Since Today Yes No Not Here What Why How Who Where Please Cover Letter Hello Hi January February March April May June July August September October November December'.split(' '),
);

const asList = (value: string | string[] | undefined) => (value == null ? [] : Array.isArray(value) ? value : [value]).map((item) => item.trim()).filter(Boolean);
const norm = (text: string) => text.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-');

/** The letter's body: from the salutation to the sign-off, the part that is counted and checked. */
export function letterBody(letter: string): { body: string; header: string; after: string } {
  const start = letter.search(/^[ \t]*(dear|hello|hi)\b/im);
  const from = start < 0 ? 0 : start;
  const rest = letter.slice(from);
  const sign = rest.search(/^[ \t]*(sincerely|best|kind regards|regards|thank you|thanks),?[ \t]*$/im);
  let end = rest.length;
  if (sign >= 0) {
    // The sign-off line, then the name on the line after it.
    const signEnd = rest.indexOf('\n', sign);
    const nameEnd = signEnd < 0 ? -1 : rest.indexOf('\n', signEnd + 1);
    end = signEnd < 0 || nameEnd < 0 ? rest.length : nameEnd;
  }
  return { body: rest.slice(0, end).trim(), header: letter.slice(0, from), after: rest.slice(end).trim() };
}

const MONTH_YEAR = /^[ \t]*((?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4})[ \t]*$/m;
/** The letter's date line ("December 2026"), wherever it sits outside the body. */
export function letterDate(letter: string): string | undefined {
  const { header, after } = letterBody(letter);
  return (header.match(MONTH_YEAR) ?? after.match(MONTH_YEAR))?.[1];
}

export const countWords = (text: string) => text.trim().split(/\s+/).filter((word) => /[A-Za-z0-9]/.test(word)).length;

/** Every place a piece of text sits in the letter, matched without caring about curly quotes or case. */
function findAll(letter: string, needle: string): { from: number; to: number }[] {
  const hay = norm(letter);
  const want = norm(needle.trim());
  if (!want) return [];
  const out: { from: number; to: number }[] = [];
  let at = hay.indexOf(want);
  while (at >= 0) {
    out.push({ from: at, to: at + want.length });
    at = hay.indexOf(want, at + want.length);
  }
  return out;
}

/** Where each slot of the plan sits in the letter, and which plan texts the letter no longer holds (a stale plan). */
export function locateParts(letter: string, plan?: LetterPlan | null): { spans: Span[]; stale: { part: LetterPart; text: string }[] } {
  const spans: Span[] = [];
  const stale: { part: LetterPart; text: string }[] = [];
  const put = (part: LetterPart, text: string, all = false) => {
    let hits = findAll(letter, text);
    if (!hits.length) return stale.push({ part, text });
    // A skill can also turn up earlier as a plain word; the template's slot is the one in the "… skills" sentence.
    if (part === 'skill' && hits.length > 1) {
      const inSlot = hits.filter((hit) => /\bskills?\b/i.test(letter.slice(hit.to, hit.to + 60)));
      if (inSlot.length) hits = [inSlot[0]];
    }
    for (const hit of all ? hits : hits.slice(0, 1)) spans.push({ part, ...hit, text: letter.slice(hit.from, hit.to) });
  };
  if (plan?.company) put('company', plan.company, true);
  if (plan?.title) put('title', plan.title, true);
  for (const text of plan?.parts?.passions ?? []) put('passion', text);
  for (const text of plan?.parts?.prevCompanies ?? []) put('prevCompany', text);
  for (const text of plan?.parts?.skills ?? []) put('skill', text);
  for (const quality of plan?.parts?.qualities ?? []) {
    put('quality', quality.skill);
    for (const part of ['experience', 'context', 'action', 'impact'] as const) for (const text of asList(quality[part])) put(part, text);
  }
  for (const claim of findNumbers(letter)) spans.push({ part: 'number', from: claim.from, to: claim.to, text: claim.text });
  return { spans, stale };
}

/** Figures in a piece of text: digits ($6.5M, 95%, 1,000+, 92) and counting words (five, eight). */
export function findNumbers(text: string): { text: string; from: number; to: number }[] {
  const out: { text: string; from: number; to: number }[] = [];
  const digits = /\$?\d[\d,]*(?:\.\d+)?\s?(?:%|percent|[KkMmBb]\b|\+)?/g;
  for (const m of text.matchAll(digits)) out.push({ text: m[0].trim(), from: m.index!, to: m.index! + m[0].trimEnd().length });
  const wordsRe = new RegExp(`\\b(${Object.keys(NUMBER_WORDS).join('|')})\\b`, 'gi');
  for (const m of text.matchAll(wordsRe)) out.push({ text: m[0], from: m.index!, to: m.index! + m[0].length });
  const fixed = FIXED_PHRASES.flatMap((phrase) => findAll(text, phrase));
  return out.filter((n) => !fixed.some((f) => n.from >= f.from && n.to <= f.to)).sort((a, b) => a.from - b.from);
}

/** Capitalised names in the body that are not ordinary sentence openers: companies, products, features, tools. */
export function findNames(body: string): string[] {
  const seen = new Set<string>();
  // A possessive ends a name ("Northwind Pro's Planner" is two), so cut there first.
  const text = body.replace(/(\w)['’]s\b/g, '$1 |');
  const re = /\b([A-Z][A-Za-z0-9&'’.-]*[A-Za-z0-9]|[A-Z]{2,})((?:[ \t]+(?:[A-Z][A-Za-z0-9&'’.-]*[A-Za-z0-9]|[A-Z]{2,}|of|&))*)/g;
  for (const m of text.matchAll(re)) {
    let words = m[0].split(/\s+/);
    // At the start of a sentence or a line, a capital proves nothing: drop an opener with no capital inside it ("Bringing").
    const before = text.slice(0, m.index!).trimEnd();
    const opens = before === '' || /[.!?:\n]$/.test(before) || /\n\s*$/.test(text.slice(0, m.index!));
    if (opens && !/[A-Z0-9]/.test(words[0].slice(1))) words = words.slice(1);
    while (words.length && NOT_NAMES.has(words[0].replace(/['’]/g, ''))) words = words.slice(1);
    while (words.length && /^(of|&)$/.test(words[words.length - 1])) words = words.slice(0, -1);
    if (!words.length) continue;
    const name = words.join(' ');
    if (name.length < 2) continue;
    seen.add(name);
  }
  return [...seen];
}

/** The body without its sign-off and the name under it: the part that makes claims. */
export function claimText(body: string): string {
  const sign = body.search(/^[ \t]*(sincerely|best|kind regards|regards|thank you|thanks),?[ \t]*$/im);
  return sign < 0 ? body : body.slice(0, sign);
}

/** All the resume's words in one string, marks stripped, to look figures and names up in. */
export function resumeText(resume?: ResumeLike | null): string {
  if (!resume) return '';
  return [
    resume.summary,
    ...(resume.topSkills ?? []),
    ...resume.experience.flatMap((role) => [role.company, role.title, role.about, ...(role.bullets ?? []).map(stripMarks)]),
    ...(resume.skills ?? []).map((line) => `${line.label}: ${line.items}`),
  ]
    .filter(Boolean)
    .join('\n');
}

/** Each figure and name in the body, and where it was found: the resume, the posting, or the plan's checked list. */
export function checkClaims(body: string, resume?: ResumeLike | null, posting?: string | null, plan?: LetterPlan | null): Claim[] {
  const inResume = norm(resumeText(resume));
  const inPosting = norm(posting ?? '');
  const allowed = (plan?.allow ?? []).map((row) => ({ ...row, n: norm(row.text) }));
  const has = (hay: string, needle: string) => {
    const n = norm(needle);
    if (hay.includes(n)) return true;
    const asDigit = NUMBER_WORDS[n];
    return asDigit ? new RegExp(`(^|[^\\d.,])${asDigit.replace(/[.,]/g, '\\$&')}(?![\\d.,]*\\d)`).test(hay) : false;
  };
  const where = (kind: Claim['kind'], text: string): Claim => {
    const allow = allowed.find((row) => row.n.includes(norm(text)));
    if (has(inResume, text)) return { kind, text, found: 'resume' };
    if (allow) return { kind, text, found: 'allowed', source: allow.source };
    if (has(inPosting, text)) return { kind, text, found: 'posting' };
    return { kind, text, found: null };
  };
  const numbers = [...new Map(findNumbers(body).map((n) => [norm(n.text), n.text])).values()];
  return [...numbers.map((text) => where('number', text)), ...findNames(body).map((text) => where('name', text))];
}

/** The letter checked against the template's list, the resume and the house rules. */
export function checkLetter(letter: string, plan?: LetterPlan | null, resume?: ResumeLike | null, posting?: string | null): { checks: Check[]; claims: Claim[]; spans: Span[]; words: number; body: string } {
  const { body, header } = letterBody(letter);
  const words = countWords(body);
  // Offsets are into the body, so the sheet can light the parts where it draws them.
  const { spans, stale } = locateParts(body, plan);
  const claims = checkClaims(claimText(body), resume, posting, plan);
  const checks: Check[] = [];
  const add = (id: string, state: CheckState, label: string, detail?: string) => checks.push({ id, state, label, detail });

  add('length', words >= WORD_RANGE.min && words <= WORD_RANGE.max ? 'pass' : 'warn', `${words} words, salutation to sign-off`, `Target ${WORD_RANGE.min}–${WORD_RANGE.max}, one page.`);

  const phone = /\+?\d[\d\s().-]{8,}\d/.test(header);
  const email = /[\w.+-]+@[\w-]+\.[\w.]+/.test(header);
  const links = /linkedin/i.test(header) && /portfolio|https?:\/\/|\.com/i.test(header.replace(/linkedin[^\s·]*/gi, ''));
  const contactMissing = [!phone && 'phone', !email && 'email', !links && 'LinkedIn and portfolio'].filter(Boolean);
  add('contact', contactMissing.length ? 'warn' : 'pass', 'Contact details in the header', contactMissing.length ? `Missing: ${contactMissing.join(', ')}.` : undefined);

  if (plan?.company) add('company', findAll(body, plan.company).length ? 'pass' : 'fail', `Company named: ${plan.company}`);
  if (plan?.title) add('title', findAll(letter, plan.title).length ? 'pass' : 'fail', `Exact job title: ${plan.title}`);

  if (plan?.parts) {
    const parts = plan.parts;
    const pair = (id: string, label: string, list: string[] | undefined) => add(id, (list?.length ?? 0) >= 2 ? 'pass' : 'warn', `${label}: ${list?.length ?? 0} of 2`, list?.length ? list.join(' · ') : undefined);
    pair('passions', 'Passions', parts.passions);
    pair('prevCompanies', 'Previous companies', parts.prevCompanies);
    pair('skills', 'Skills', parts.skills);
    const qualities = parts.qualities ?? [];
    add('qualities', qualities.length >= 2 && qualities.length <= 3 ? 'pass' : 'warn', `Qualities: ${qualities.length} (two or three)`);
    for (const [i, quality] of qualities.entries()) {
      const missing = (['experience', 'context', 'action', 'impact'] as const).filter((part) => !asList(quality[part]).length);
      const impactText = asList(quality.impact).join(' ');
      const proofText = [quality.experience, quality.context, quality.action, quality.impact].flatMap(asList).join(' ');
      const numbered = findNumbers(impactText).length > 0 || findNumbers(proofText).length > 0;
      add(
        `quality-${i}`,
        missing.length ? 'warn' : numbered ? 'pass' : 'warn',
        `Quality ${i + 1}, “${quality.skill.replace(/\.$/, '')}”`,
        missing.length ? `No ${missing.join(', ')} marked.` : numbered ? 'Experience, context, action and impact, with a number.' : 'The impact has no number. The template says it is better with one.',
      );
    }
    const companies = new Set((resume?.experience ?? []).map((role) => norm(role.company)));
    const offResume = (parts.prevCompanies ?? []).filter((name) => resume && ![...companies].some((company) => company.includes(norm(name)) || norm(name).includes(company)));
    if (resume && parts.prevCompanies?.length) add('prevOnResume', offResume.length ? 'fail' : 'pass', 'Previous companies are on this resume', offResume.length ? `Not on the resume: ${offResume.join(', ')}.` : undefined);
  } else {
    add('plan', 'warn', 'No plan for this letter', 'Without cover-letter-plan.json the template parts cannot be shown. Figures, names and rules are still checked.');
  }
  if (stale.length) add('stale', 'warn', `${stale.length} plan ${stale.length === 1 ? 'text is' : 'texts are'} no longer in the letter`, stale.map((row) => `“${row.text}”`).join(' · '));

  if (resume) {
    const missing = claims.filter((claim) => !claim.found);
    const numbers = missing.filter((claim) => claim.kind === 'number');
    const names = missing.filter((claim) => claim.kind === 'name');
    add('numbers', numbers.length ? 'fail' : 'pass', numbers.length ? `${numbers.length} ${numbers.length === 1 ? 'figure is' : 'figures are'} not on the resume` : 'Every figure is on the resume', numbers.map((claim) => claim.text).join(' · ') || undefined);
    add('names', names.length ? 'warn' : 'pass', names.length ? `${names.length} ${names.length === 1 ? 'name is' : 'names are'} not on the resume or posting` : 'Every name is on the resume, the posting or the checked list', names.map((claim) => claim.text).join(' · ') || undefined);
  } else {
    add('resume', 'warn', 'No resume to check against', 'Figures and names are listed but not checked.');
  }

  const banned = BANNED.filter((word) => new RegExp(`\\b${word.replace(/[-\s]/g, '[-\\s]')}\\b`, 'i').test(body));
  add('banned', banned.length ? 'fail' : 'pass', banned.length ? `Banned words: ${banned.join(', ')}` : 'No banned words');

  // His own speed claims: a figure the plan lists as checked from elsewhere (the company's product) is not one.
  let own = claimText(body);
  for (const row of plan?.allow ?? []) own = own.split(row.text).join(' ');
  const speed = own.match(/\b(hours|minutes)\b/gi)?.length ?? 0;
  add('speed', speed > 1 ? 'warn' : 'pass', speed > 1 ? `${speed} speed claims (hours or minutes)` : 'One speed claim at most', speed > 1 ? 'One speed claim per letter: keep the strongest.' : undefined);

  if (plan?.postingTerms?.length) {
    const used = plan.postingTerms.filter((term) => findAll(body, term).length);
    add('terms', used.length / plan.postingTerms.length >= 0.4 ? 'pass' : 'warn', `${used.length} of ${plan.postingTerms.length} posting terms used`);
  }

  return { checks, claims, spans, words, body };
}

/** The template's own idea lists (the guide's pages), with Justin's rule beside the ones he doesn't use. */
export const TEMPLATE_IDEAS: { slot: string; tip: string; ideas: { text: string; match: RegExp; rule?: string }[] }[] = [
  {
    slot: 'Passions',
    tip: 'One industry word is fine, as long as the focus stays on UX design.',
    ideas: [
      { text: 'Design process', match: /design process/i },
      { text: 'Design systems', match: /design system/i },
      { text: 'Design thinking', match: /design thinking/i },
      { text: 'Interaction design', match: /interaction design/i },
      { text: 'Prototyping in code', match: /prototyp/i },
      { text: "Solving users' problems", match: /users?['’]? problems|solving|problem/i },
      { text: 'User experience', match: /user experience|\bux\b/i },
      { text: 'User research', match: /user research|usability|interview/i },
      { text: 'Visual design', match: /visual design|\bui design/i },
    ],
  },
  {
    slot: 'Skills',
    tip: 'Change these with each posting, in its own words.',
    ideas: [
      { text: 'Coding skills', match: /\bcode\b|coding|react|typescript|front-?end/i },
      { text: 'Deep understanding of the design process', match: /design process|problem framing/i },
      { text: 'Design thinking methods', match: /design thinking/i },
      { text: 'Experience in quantitative research', match: /quantitative|metrics|data/i },
      { text: 'Experience in a similar field', match: /experience (in|with)/i },
      { text: 'Interaction design skills', match: /interaction design/i },
      { text: 'Prototyping skills', match: /prototyp/i },
      { text: 'Stakeholder management skills', match: /stakeholder|cross-functional|partner/i },
      { text: 'Team leadership skills', match: /lead(ership)? (a|the)? ?team|manage designers/i, rule: 'Not claimed: Justin has not managed designers.' },
      { text: 'User experience design skills', match: /user experience|\bux\b/i },
      { text: 'User research skills', match: /user research|usability|interview/i },
      { text: 'Visual design skills', match: /visual design|\bui design/i },
    ],
  },
];

/** The five steps of a quality, as the guide lays them out. */
export const QUALITY_STEPS: { part: Exclude<LetterPart, 'company' | 'title' | 'passion' | 'prevCompany' | 'skill' | 'number'>; label: string; hint: string }[] = [
  { part: 'quality', label: 'Skill', hint: 'The quality, named as the posting names it.' },
  { part: 'experience', label: 'Experience', hint: 'A sentence about your experience.' },
  { part: 'context', label: 'Context', hint: 'A few words about the context.' },
  { part: 'action', label: 'Action', hint: 'The action you took.' },
  { part: 'impact', label: 'Impact', hint: 'The impact of the action, better with numbers.' },
];

/** Which template ideas this posting asks for, and which this letter uses. */
export function ideaStates(plan?: LetterPlan | null, posting?: string | null) {
  const used = [...(plan?.parts?.passions ?? []), ...(plan?.parts?.skills ?? []), ...(plan?.parts?.qualities ?? []).map((q) => q.skill)].join(' · ');
  return TEMPLATE_IDEAS.map((group) => ({
    ...group,
    ideas: group.ideas.map((idea) => ({ ...idea, inLetter: idea.match.test(used), asked: !!posting && idea.match.test(posting) })),
  }));
}

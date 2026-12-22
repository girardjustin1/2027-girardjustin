/**
 * The five things a resume bullet is made of, after the annotated resume Justin gave as a reference
 * (references/120126/IMG_2922.PNG): the action word, hard skills and tools, soft skills, numbers,
 * and the result.
 */
export type MarkKind = 'action' | 'tool' | 'soft' | 'metric' | 'win';

/** In the order the switches show them. */
export const MARK_KINDS: MarkKind[] = ['action', 'tool', 'soft', 'metric', 'win'];

/**
 * The parts of an X-Y-Z line (result, measure, how) and a STAR line (situation, task, action, result), marked as
 * `[[x|…]]` and so on by the Playground so its sheets can colour each writing method (Dec 22 2026). They are kept
 * apart from MarkKind, so the live resume's switches and counts are unchanged.
 */
export type PartKind = 'x' | 'y' | 'z' | 's' | 't' | 'a' | 'r';
export const PART_KINDS: PartKind[] = ['x', 'y', 'z', 's', 't', 'a', 'r'];
/** Anything a sheet can light: a mark kind or a writing-method part. */
export type SheetMark = MarkKind | PartKind;

/** A stretch of a bullet and every kind it belongs to (none: plain text). */
export type MarkedRun = { text: string; kinds: SheetMark[] };

/** Words to look for when a bullet carries no marks of its own. */
export type MarkTerms = {
  /** Hard skills and tools, as they are written in the bullets ("Storybook", "design system"). */
  tools?: string[];
  /** Phrases that show a soft skill ("with project managers", "weekly review cycles"). */
  soft?: string[];
};

const OPEN = /^\[\[(action|tool|soft|metric|win|x|y|z|s|t|a|r)\|/;

/** The bullet as it prints: any `[[kind|...]]` marks taken out. */
export function stripMarks(text: string): string {
  return readMarked(text).text;
}

/** Reads `[[kind|words]]` marks, which may sit inside one another. */
function readMarked(source: string): { text: string; kinds: SheetMark[][] } {
  let text = '';
  const kinds: SheetMark[][] = [];
  const open: SheetMark[] = [];
  for (let i = 0; i < source.length; ) {
    const start = OPEN.exec(source.slice(i, i + 10));
    if (start) {
      open.push(start[1] as SheetMark);
      i += start[0].length;
    } else if (open.length > 0 && source.startsWith(']]', i)) {
      open.pop();
      i += 2;
    } else {
      text += source[i];
      kinds.push([...open]);
      i += 1;
    }
  }
  return { text, kinds };
}

const escaped = (term: string) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** A term as a whole word or phrase, whatever its case. */
const whole = (term: string) => new RegExp(`(?<![A-Za-z0-9])${escaped(term)}(?![A-Za-z0-9])`, 'gi');

/** A count, a share or a sum: 95%, $6.5M, 13+, 2,100%, 43 (of "43-screen"). */
const NUMBER = /\$?\d[\d,]*(?:\.\d+)?(?:%|\+|[MKB]\b)?/g;

/**
 * Marks worked out by rule, for a bullet written result first ("Cut X 30% by doing Y"):
 * - the result is everything before " by " and the doing word after it;
 * - the action is the first word;
 * - hard skills and soft skills are the given terms, wherever they stand;
 * - numbers are counts, shares and sums, leaving out those inside a tool's name (React 19), version
 *   numbers (v2), years and numbers inside a web address.
 */
function readByRule(text: string, terms: MarkTerms): MarkKind[][] {
  const kinds: MarkKind[][] = Array.from({ length: text.length }, () => []);
  const put = (kind: MarkKind, from: number, to: number) => {
    for (let i = from; i < to; i++) if (!kinds[i].includes(kind)) kinds[i].push(kind);
  };
  const result = /^(.+?) by (?=[a-z]+ing\b)/.exec(text);
  if (result) put('win', 0, result[1].length);
  const first = /^[A-Z][a-z]+/.exec(text);
  if (first) put('action', 0, first[0].length);
  // Longest first, so "React 19" is taken whole before "React".
  for (const term of [...(terms.tools ?? [])].sort((a, b) => b.length - a.length)) {
    for (const match of text.matchAll(whole(term))) {
      if (!kinds[match.index].includes('tool')) put('tool', match.index, match.index + match[0].length);
    }
  }
  for (const term of [...(terms.soft ?? [])].sort((a, b) => b.length - a.length)) {
    for (const match of text.matchAll(whole(term))) {
      if (!kinds[match.index].includes('soft')) put('soft', match.index, match.index + match[0].length);
    }
  }
  for (const match of text.matchAll(NUMBER)) {
    const from = match.index;
    const to = from + match[0].length;
    const before = text[from - 1] ?? ' ';
    const inTool = kinds.slice(from, to).some((at) => at.includes('tool'));
    const year = /^(19|20)\d\d$/.test(match[0]);
    // Part of a word, a version or an address: "v2", "nimbus-v1", "2.1".
    const joined = /[A-Za-z./_]/.test(before) || (before === '-' && /[A-Za-z]/.test(text[from - 2] ?? ''));
    if (!inTool && !year && !joined) put('metric', from, to);
  }
  return kinds;
}

/**
 * A bullet cut into stretches, each with the kinds it belongs to. A bullet that carries its own
 * marks (`[[action|Cut]] ticket time [[metric|95%]]`, which may sit inside `[[win|...]]`) is read as
 * marked; any other is marked by rule (see `readByRule`), from `terms`.
 */
export function markBullet(source: string, terms: MarkTerms = {}): MarkedRun[] {
  const marked = readMarked(source);
  const kinds: SheetMark[][] = source.includes('[[') ? marked.kinds : readByRule(marked.text, terms);
  const runs: MarkedRun[] = [];
  for (let i = 0; i < marked.text.length; i++) {
    const here = [...MARK_KINDS, ...PART_KINDS].filter((kind) => kinds[i].includes(kind));
    const last = runs[runs.length - 1];
    if (last && last.kinds.join() === here.join()) last.text += marked.text[i];
    else runs.push({ text: marked.text[i], kinds: here });
  }
  return runs;
}

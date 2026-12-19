import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

/**
 * Just enough Markdown for the archive's files (postings, intakes, letters, audits, answers): headings, lists,
 * quotes, tables, rules and paragraphs, with bold, italics, code and links inside them. Built as React elements,
 * never as HTML, so nothing in a file can run on the page.
 */

function inline(text: string, key = 'i'): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /(\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|(?<![\w*])\*(?!\s)(.+?)\*(?!\w)|(https?:\/\/[^\s)]+))/g;
  let at = 0;
  let n = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > at) out.push(text.slice(at, match.index));
    const k = `${key}-${n++}`;
    if (match[2] != null) out.push(<strong key={k}>{inline(match[2], k)}</strong>);
    else if (match[3] != null) out.push(<code key={k} className="rounded bg-foreground/[0.06] px-1 py-0.5 font-mono text-[0.9em]">{match[3]}</code>);
    else if (match[4] != null) out.push(<a key={k} href={match[5]} target="_blank" rel="noreferrer" className="underline underline-offset-2">{inline(match[4], k)}</a>);
    else if (match[6] != null) out.push(<em key={k}>{inline(match[6], k)}</em>);
    else if (match[7] != null) out.push(<a key={k} href={match[7]} target="_blank" rel="noreferrer" className="break-all underline underline-offset-2">{match[7]}</a>);
    at = match.index + match[0].length;
  }
  if (at < text.length) out.push(text.slice(at));
  return out;
}

const cells = (row: string) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());

export function Markdown({ text, className }: { text: string; className?: string }) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const key = `b${i}`;
    if (!line.trim()) {
      i++;
      continue;
    }
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) {
      const size = heading[1].length <= 1 ? 'text-[22px]' : heading[1].length === 2 ? 'text-[18px]' : 'text-[15px]';
      blocks.push(<p key={key} role="heading" aria-level={Math.min(6, heading[1].length + 2)} className={cn('m-0 mt-6 font-medium first:mt-0', size)}>{inline(heading[2], key)}</p>);
      i++;
      continue;
    }
    if (/^(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
      blocks.push(<hr key={key} className="my-6 border-foreground/15" />);
      i++;
      continue;
    }
    if (/^```/.test(line)) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) body.push(lines[i++]);
      i++;
      blocks.push(<pre key={key} className="mt-4 overflow-x-auto rounded-xl bg-foreground/[0.05] p-4 font-mono text-[13px] leading-snug whitespace-pre-wrap">{body.join('\n')}</pre>);
      continue;
    }
    if (/^\s*\|/.test(line)) {
      const rows: string[][] = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        if (!/^\s*\|?\s*:?-{2,}/.test(lines[i])) rows.push(cells(lines[i]));
        i++;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div key={key} className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-[14px] leading-snug">
            <thead>
              <tr>{head.map((cell, c) => <th key={c} className="border-b border-foreground/20 px-2 py-1.5 align-bottom font-medium">{inline(cell, `${key}h${c}`)}</th>)}</tr>
            </thead>
            <tbody>
              {body.map((row, r) => (
                <tr key={r}>{row.map((cell, c) => <td key={c} className="border-b border-foreground/10 px-2 py-1.5 align-top">{inline(cell, `${key}${r}-${c}`)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }
    if (/^>\s?/.test(line)) {
      const body: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) body.push(lines[i++].replace(/^>\s?/, ''));
      blocks.push(<blockquote key={key} className="m-0 mt-4 border-l-2 border-foreground/25 pl-4 text-foreground/80">{inline(body.join(' '), key)}</blockquote>);
      continue;
    }
    const bullet = /^(\s*)([-*+]|\d+[.)])\s+/;
    if (bullet.test(line)) {
      const ordered = /\d/.test(bullet.exec(line)![2]);
      const entries: { depth: number; text: string }[] = [];
      while (i < lines.length && (bullet.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && entries.length))) {
        const m = bullet.exec(lines[i]);
        if (m) entries.push({ depth: Math.floor(m[1].length / 2), text: lines[i].slice(m[0].length) });
        else entries[entries.length - 1].text += ` ${lines[i].trim()}`;
        i++;
      }
      const List = ordered ? 'ol' : 'ul';
      blocks.push(
        <List key={key} className={cn('m-0 mt-3 grid gap-1 pl-5', ordered ? 'list-decimal' : 'list-disc')}>
          {entries.map((entry, e) => (
            <li key={e} style={{ marginLeft: entry.depth * 18 }}>
              {inline(entry.text.replace(/^\[( |x)\]\s*/i, (box) => (/x/i.test(box) ? '☑ ' : '☐ ')), `${key}${e}`)}
            </li>
          ))}
        </List>,
      );
      continue;
    }
    const body: string[] = [lines[i++]];
    while (i < lines.length && lines[i].trim() && !/^(#{1,6}\s|```|\s*\||>|(\s*)([-*+]|\d+[.)])\s+|-{3,}\s*$)/.test(lines[i])) body.push(lines[i++]);
    blocks.push(<p key={key} className="m-0 mt-3 first:mt-0">{inline(body.join(' '), key)}</p>);
  }
  return <div className={cn('text-[15px] leading-relaxed text-foreground/90', className)}>{blocks}</div>;
}

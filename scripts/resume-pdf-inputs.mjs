// The files the resume PDF is printed from, and a hash of them. Shared by resume-pdf.mjs (writes the
// stamp) and check-resume-pdf.mjs (refuses a build whose PDF is older than its resume).
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const PDF = join(ROOT, 'public/Justin-Girard-Resume.pdf');
export const STAMP = join(ROOT, 'scripts/resume-pdf.stamp.json');
export const INPUTS = [
  'src/content/justin-resume-two-page.ts',
  'src/content/justin-resume-sheets.ts',
  'src/components/resume-document/resume-sheets.tsx',
];

const md5 = (buf) => createHash('md5').update(buf).digest('hex');
// Line endings are left out, so a checkout on another system hashes the same.
export const inputsHash = () => md5(INPUTS.map((file) => readFileSync(join(ROOT, file), 'utf8').replace(/\r\n/g, '\n')).join('\0'));
export const pdfHash = () => md5(readFileSync(PDF));

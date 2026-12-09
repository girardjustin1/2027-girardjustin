// Refuses a build when the resume PDF is out of date: when the resume changed since it was printed, or
// the PDF was replaced by hand. Fix: run `node scripts/resume-pdf.mjs` with the site running, then commit.
import { existsSync, readFileSync } from 'node:fs';
import { STAMP, inputsHash, pdfHash } from './resume-pdf-inputs.mjs';

const stamp = existsSync(STAMP) ? JSON.parse(readFileSync(STAMP, 'utf8')) : {};
const problems = [];
if (stamp.inputs !== inputsHash()) problems.push('the resume changed after the PDF was printed');
if (stamp.pdf !== pdfHash()) problems.push('public/Justin-Girard-Resume.pdf is not the one the script printed');
if (problems.length) {
  console.error(`Resume PDF out of date: ${problems.join('; ')}.\nRun: node scripts/resume-pdf.mjs   (with the site running on localhost:5180), then commit the PDF and stamp.`);
  process.exit(1);
}
console.log('Resume PDF is up to date.');

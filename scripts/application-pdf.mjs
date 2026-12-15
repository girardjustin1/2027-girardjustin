// Prints one application's tailored resume to a PDF in its own folder, from the archive's print page
// (#/resume/tool/<folder>/print, the same pages and print path as #/resume/print). Local only: the folders are in
// 2026 Portfolio/Applications, outside this repo, and the dev server is what reads them.
//   node scripts/application-pdf.mjs "<Company> - <Title> - <YYYY-MM-DD>" [http://localhost:5180] [--letter]
// Writes Applications/<folder>/Justin-Girard-Resume-<Company>.pdf, or with --letter the cover letter from
// #/resume/tool/<folder>/letter-print to Justin-Girard-Cover-Letter-<Company>.pdf. The site's own resume PDF is not touched.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ROOT } from './resume-pdf-inputs.mjs';

const args = process.argv.slice(2);
const letter = args.includes('--letter');
const [folder, baseArg] = args.filter((arg) => arg !== '--letter');
const base = (baseArg ?? 'http://localhost:5180').replace(/\/$/, '');
const APPS = join(ROOT, '../../Applications');
if (!folder) throw new Error('Name the application folder: node scripts/application-pdf.mjs "<Company> - <Title> - <YYYY-MM-DD>"');
const dir = join(APPS, folder);
if (!existsSync(join(dir, 'application.json'))) throw new Error(`No application.json in Applications/${folder}.`);
if (letter && !existsSync(join(dir, 'cover-letter.md')) && !existsSync(join(dir, 'cover-letter.txt'))) throw new Error(`No cover-letter.md or .txt in Applications/${folder}.`);
if (!letter && !existsSync(join(dir, 'resume.json'))) throw new Error(`No resume.json in Applications/${folder}.`);
const company = JSON.parse(readFileSync(join(dir, 'application.json'), 'utf8')).company || folder.split(' - ')[0];
const out = join(dir, `Justin-Girard-${letter ? 'Cover-Letter' : 'Resume'}-${company.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '')}.pdf`);

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9400 + Math.floor(Math.random() * 400);
// Its own profile and cache, both in a temporary folder, so no cache is left behind in ~/Library/Caches.
const profile = mkdtempSync(join(tmpdir(), 'application-pdf-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, `--disk-cache-dir=${join(profile, 'cache')}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  try {
    await fetch(`${base}/__applications`);
  } catch {
    throw new Error(`No dev server at ${base}. Start it first (npx vite --port 5180).`);
  }
  let tab;
  for (let i = 0; i < 50 && !tab; i++) {
    try {
      tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
    } catch {
      await sleep(200);
    }
  }
  if (!tab) throw new Error('Chrome did not start.');
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d.result); pending.delete(d.id); } };
  await new Promise((r) => (ws.onopen = r));
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Page.navigate', { url: `${base}/#/resume/tool/${encodeURIComponent(folder)}/${letter ? 'letter-print' : 'print'}` });
  let pages = 0;
  for (let i = 0; i < 80 && !pages; i++) {
    await sleep(250);
    const expression = letter ? 'document.fonts.status === "loaded" ? document.querySelectorAll(".resume-page").length : 0' : 'Number(document.querySelector("[data-resume-sheets]")?.dataset.pages || 0)';
    pages = (await send('Runtime.evaluate', { expression, returnByValue: true })).result.value;
  }
  if (!pages) throw new Error(`The ${letter ? 'letter' : 'tailored resume'} did not lay out.`);
  await sleep(500);
  const { data } = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0, displayHeaderFooter: false });
  writeFileSync(out, Buffer.from(data, 'base64'));
  console.log(`Printed ${pages} page(s) to ${out.slice(join(ROOT, '../..').length + 1)}${pages > (letter ? 1 : 2) ? `  (over the ${letter ? 'one-page' : 'two-page'} limit)` : ''}.`);
  ws.close();
} finally {
  chrome.kill();
}
process.exit(0);

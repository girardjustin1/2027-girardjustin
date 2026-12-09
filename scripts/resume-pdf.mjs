// Reprints public/Justin-Girard-Resume.pdf from the site's own print page, then records what it was
// printed from (scripts/resume-pdf.stamp.json). Run it after any change to the resume, with the site
// running locally:  node scripts/resume-pdf.mjs [http://localhost:5180]
// It starts its own headless Chrome. The PDF keeps its address (girardjustin.com/Justin-Girard-Resume.pdf),
// which LinkedIn links to (Justin, Dec 9 2026), so there is no Drive copy to make.
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PDF, STAMP, inputsHash, pdfHash } from './resume-pdf-inputs.mjs';

const base = (process.argv[2] ?? 'http://localhost:5180').replace(/\/$/, '');
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9400 + Math.floor(Math.random() * 400);
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'resume-pdf-'))}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  try {
    await fetch(`${base}/`);
  } catch {
    throw new Error(`No site at ${base}. Start it first (npx vite --port 5180).`);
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
  await send('Page.navigate', { url: `${base}/#/resume/print` });
  // Laid out once the fonts are in: wait for the pages to be counted.
  let pages = 0;
  for (let i = 0; i < 60 && !pages; i++) {
    await sleep(250);
    pages = (await send('Runtime.evaluate', { expression: 'Number(document.querySelector("[data-resume-sheets]")?.dataset.pages || 0)', returnByValue: true })).result.value;
  }
  if (!pages) throw new Error('The resume did not lay out.');
  await sleep(500);
  const { data } = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0, displayHeaderFooter: false });
  writeFileSync(PDF, Buffer.from(data, 'base64'));
  writeFileSync(STAMP, JSON.stringify({ inputs: inputsHash(), pdf: pdfHash() }, null, 2) + '\n');
  console.log(`Printed ${pages} page(s) to public/Justin-Girard-Resume.pdf (md5 ${pdfHash()}).`);
  ws.close();
} finally {
  chrome.kill();
}
process.exit(0);

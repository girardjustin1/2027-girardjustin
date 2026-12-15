import { existsSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Justin's job-application archive (Dec 15 2026), read by the resume tool (#/resume/tool) on the dev server only.
 * The folders live in the workspace beside this repo (2026 Portfolio/Applications), never in it: the repo is
 * public, so nothing of theirs is committed, built or deployed. `apply: 'serve'` keeps this out of every build.
 *   GET /__applications                         the folders that hold an application.json, with their file lists
 *   GET /__applications/file?folder=…&name=…    one file of one folder (text, JSON or PDF)
 *   POST /__applications/answer                 { folder, id, answer }: Justin's answer to one question in that folder's
 *                                               questions.json (Dec 15 2026). Only `answer` and `answeredOn` of that one
 *                                               question are written; no other file is ever written.
 * And Justin's interview flash cards (Dec 15 2026), from Profile and Team/Interview Prep, at fixed paths only:
 *   GET /__interview/deck                       interview-deck.json (the GJ Interview Prep Agent's deck)
 *   GET /__interview/scores                     rehearsal-scores.json ({ entries: [] } when there is none yet)
 *   POST /__interview/score                     appends one self-score entry to rehearsal-scores.json
 */
function applicationsArchive(): Plugin {
  const root = path.resolve(import.meta.dirname, '../../Applications')
  const prep = path.resolve(import.meta.dirname, '../../Profile and Team/Interview Prep')
  const DECK = path.join(prep, 'interview-deck.json')
  const SCORES = path.join(prep, 'rehearsal-scores.json')
  const folders = () =>
    existsSync(root)
      ? readdirSync(root, { withFileTypes: true })
          .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_') && existsSync(path.join(root, entry.name, 'application.json')))
          .map((entry) => entry.name)
      : []
  // Every file under a folder, as paths relative to it (audits/round-1.md), dot files left out.
  const filesOf = (dir: string, prefix = ''): string[] =>
    readdirSync(dir, { withFileTypes: true })
      .filter((entry) => !entry.name.startsWith('.'))
      .flatMap((entry) => (entry.isDirectory() ? filesOf(path.join(dir, entry.name), `${prefix}${entry.name}/`) : [`${prefix}${entry.name}`]))
  /** How many questions a folder's questions.json holds, and how many wait for an answer. */
  const questionCount = (dir: string) => {
    try {
      const list = JSON.parse(readFileSync(path.join(dir, 'questions.json'), 'utf8')).questions
      if (!Array.isArray(list)) return undefined
      const open = list.filter((q: { answer?: unknown }) => (Array.isArray(q.answer) ? q.answer.length === 0 : !String(q.answer ?? '').trim())).length
      return { total: list.length, unanswered: open }
    } catch {
      return undefined
    }
  }
  /**
   * Drafted answers (suggestions.json, written by the GJ Copywriter Agent; read only here): how many are for questions
   * still waiting, or broken: true when the file is there but can't be read.
   */
  const draftCount = (dir: string) => {
    const file = path.join(dir, 'suggestions.json')
    if (!existsSync(file)) return undefined
    try {
      const drafts = JSON.parse(readFileSync(file, 'utf8')).suggestions
      if (!drafts || typeof drafts !== 'object' || Array.isArray(drafts)) return { ready: 0, broken: true }
      let open: { id?: unknown; answer?: unknown }[] = []
      try {
        const list = JSON.parse(readFileSync(path.join(dir, 'questions.json'), 'utf8')).questions
        if (Array.isArray(list)) open = list.filter((q: { answer?: unknown }) => (Array.isArray(q.answer) ? q.answer.length === 0 : !String(q.answer ?? '').trim()))
      } catch {
        open = []
      }
      // Only drafts with an answer to use count as ready; "only you can answer this" notes don't.
      const usable = (d: { answer?: unknown } | undefined) => !!d && (Array.isArray(d.answer) ? d.answer.some((item) => typeof item === 'string' && item.trim()) : typeof d.answer === 'string' && !!d.answer.trim())
      return { ready: open.filter((q) => typeof q.id === 'string' && usable(drafts[q.id])).length, broken: false }
    } catch {
      return { ready: 0, broken: true }
    }
  }
  /** Today on this machine, as YYYY-MM-DD. */
  const today = () => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  }
  const types: Record<string, string> = { '.json': 'application/json', '.md': 'text/plain', '.txt': 'text/plain', '.pdf': 'application/pdf' }
  return {
    name: 'applications-archive',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__interview', (req, res) => {
        const url = new URL(req.url ?? '/', 'http://local')
        const send = (status: number, body: string) => {
          res.statusCode = status
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.setHeader('Cache-Control', 'no-store')
          res.end(body)
        }
        if (req.method === 'GET' && url.pathname === '/deck') {
          if (!existsSync(DECK)) return send(404, JSON.stringify({ error: 'No interview-deck.json yet.' }))
          return send(200, readFileSync(DECK, 'utf8'))
        }
        if (req.method === 'GET' && url.pathname === '/scores') return send(200, existsSync(SCORES) ? readFileSync(SCORES, 'utf8') : JSON.stringify({ entries: [] }))
        if (req.method === 'POST' && url.pathname === '/score') {
          let raw = ''
          req.on('data', (chunk: Buffer) => {
            raw += chunk
            if (raw.length > 10000) req.destroy()
          })
          req.on('end', () => {
            try {
              const e = JSON.parse(raw) as Record<string, unknown>
              const keys = ['clarity', 'specificity', 'structure', 'seniority', 'length']
              const scores = e.scores as Record<string, unknown> | undefined
              const ok =
                typeof e.cardId === 'string' && e.cardId.length > 0 && e.cardId.length <= 120 &&
                typeof e.date === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(e.date) &&
                (e.mode === '20s' || e.mode === '90s') &&
                typeof e.seconds === 'number' && Number.isInteger(e.seconds) && e.seconds >= 0 && e.seconds <= 3600 &&
                !!scores && keys.every((key) => Number.isInteger(scores[key]) && (scores[key] as number) >= 1 && (scores[key] as number) <= 10) &&
                (e.note === undefined || (typeof e.note === 'string' && e.note.length <= 2000))
              if (!ok) return send(400, JSON.stringify({ error: 'That is not a score entry.' }))
              const entry = { cardId: e.cardId, date: e.date, mode: e.mode, seconds: e.seconds, scores: Object.fromEntries(keys.map((key) => [key, scores![key]])), note: (e.note as string | undefined) ?? '' }
              const data = existsSync(SCORES) ? JSON.parse(readFileSync(SCORES, 'utf8')) : { entries: [] }
              if (!Array.isArray(data.entries)) data.entries = []
              data.entries.push(entry)
              const temp = `${SCORES}.${process.pid}.tmp`
              writeFileSync(temp, `${JSON.stringify(data, null, 2)}\n`)
              renameSync(temp, SCORES)
              send(200, JSON.stringify({ ok: true, entry, count: data.entries.length }))
            } catch (err) {
              send(400, JSON.stringify({ error: (err as Error).message }))
            }
          })
          return
        }
        send(404, JSON.stringify({ error: 'Not found.' }))
      })
      server.middlewares.use('/__applications', (req, res) => {
        const url = new URL(req.url ?? '/', 'http://local')
        const send = (status: number, body: string | Buffer, type = 'application/json') => {
          res.statusCode = status
          res.setHeader('Content-Type', type.startsWith('text/') || type === 'application/json' ? `${type}; charset=utf-8` : type)
          res.setHeader('Cache-Control', 'no-store')
          res.end(body)
        }
        try {
          if (url.pathname === '/' || url.pathname === '') {
            const list = folders().map((folder) => {
              const dir = path.join(root, folder)
              let record: unknown = null
              let error: string | undefined
              try {
                record = JSON.parse(readFileSync(path.join(dir, 'application.json'), 'utf8'))
              } catch (e) {
                error = `application.json does not parse: ${(e as Error).message}`
              }
              return { folder, record, error, files: filesOf(dir), changed: statSync(dir).mtimeMs, questions: questionCount(dir), drafts: draftCount(dir) }
            })
            return send(200, JSON.stringify({ root, applications: list }))
          }
          if (url.pathname === '/answer') {
            if (req.method !== 'POST') return send(405, JSON.stringify({ error: 'POST only.' }))
            let raw = ''
            req.on('data', (chunk: Buffer) => {
              raw += chunk
              if (raw.length > 20000) req.destroy()
            })
            req.on('end', () => {
              try {
                const body = JSON.parse(raw) as { folder?: unknown; id?: unknown; answer?: unknown }
                const folder = typeof body.folder === 'string' ? body.folder : ''
                const id = typeof body.id === 'string' ? body.id : ''
                const answer = body.answer
                const valid = typeof answer === 'string' || (Array.isArray(answer) && answer.every((item) => typeof item === 'string'))
                if (!folders().includes(folder)) return send(404, JSON.stringify({ error: 'No such application.' }))
                if (!valid) return send(400, JSON.stringify({ error: 'An answer is text, or a list of texts.' }))
                const file = path.join(root, folder, 'questions.json')
                if (!existsSync(file)) return send(404, JSON.stringify({ error: 'This application has no questions.json.' }))
                // Read it fresh, so whatever an agent added since the page loaded is kept.
                const data = JSON.parse(readFileSync(file, 'utf8'))
                const question = Array.isArray(data.questions) ? data.questions.find((q: { id?: unknown }) => q.id === id) : undefined
                if (!question) return send(404, JSON.stringify({ error: `No question "${id}".` }))
                const clean = Array.isArray(answer) ? answer.map((item) => item.trim()).filter(Boolean) : (answer as string).trim()
                const empty = Array.isArray(clean) ? clean.length === 0 : !clean
                question.answer = clean
                question.answeredOn = empty ? '' : today()
                const out = `${JSON.stringify(data, null, 2)}\n`
                JSON.parse(out)
                // Written beside it, then moved into place, so a half-written file is never read.
                const temp = `${file}.${process.pid}.tmp`
                writeFileSync(temp, out)
                renameSync(temp, file)
                send(200, JSON.stringify({ ok: true, question, counts: questionCount(path.join(root, folder)) }))
              } catch (e) {
                send(400, JSON.stringify({ error: (e as Error).message }))
              }
            })
            return
          }
          if (url.pathname === '/file') {
            const folder = url.searchParams.get('folder') ?? ''
            const name = url.searchParams.get('name') ?? ''
            // Only a listed folder, and only a file inside it.
            if (!folders().includes(folder)) return send(404, JSON.stringify({ error: 'No such application.' }))
            const dir = path.join(root, folder)
            const file = path.resolve(dir, name)
            if (!file.startsWith(dir + path.sep) || !existsSync(file) || !statSync(file).isFile()) return send(404, JSON.stringify({ error: 'No such file.' }))
            return send(200, readFileSync(file), types[path.extname(file).toLowerCase()] ?? 'application/octet-stream')
          }
          send(404, JSON.stringify({ error: 'Not found.' }))
        } catch (e) {
          send(500, JSON.stringify({ error: (e as Error).message }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // Relative, so the built site works from any folder (GitHub Pages serves it under /2027-girardjustin/).
  // The site's own addresses are all after the #, so nothing else depends on where it is served.
  base: './',
  plugins: [react(), tailwindcss(), applicationsArchive()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})

import { execFile, spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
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
 *   POST /__interview/recording?cardId=…        v2 (Dec 15 2026): one spoken answer (WebM audio). Saved as
 *                                               rehearsals/<date>/<cardId>-<n>.webm (names made here), turned into
 *                                               16 kHz WAV by ffmpeg and into text by whisper-cli, both on this Mac
 *                                               only; answers { file, transcript }. Nothing goes over the network.
 *   GET /__interview/audio?file=<date>/<name>   a saved recording, to listen back
 *   GET /__interview/log                        rehearsal-log.json, every take
 *   POST /__interview/log                       appends one take (card, interview, transcript, checks, scores), giving it
 *                                               a stable id, <date>-<cardId>-<n> (v3)
 *   GET /__interview/answers                    my-answers.json, the answers Justin approved, by card (v3)
 *   POST /__interview/answer                    { cardId, takeId, text, interview }: approves an answer; the one it
 *                                               replaces moves to that card's history[] (v3)
 *   POST /__interview/flag                      { takeId, type, note }: flags a take for the agents (v3)
 *   POST /__interview/followup                  { takeId, followUp }: adds a mock follow-up take to its take (v4)
 *   POST /__interview/ai-score                  { takeId, followUp?, input }: scores a take with Justin's own signed-in
 *                                               Claude Code (claude -p, no API key, no tools), from a new empty temp
 *                                               folder, with the Prep Agent's scoring-prompt.md and scoring-schema.json
 *                                               read fresh each time. The result is saved on the take as `ai` (and a
 *                                               rehearsal-scores.json row, source "ai"). A failure is saved as aiError.
 */
function applicationsArchive(): Plugin {
  const root = path.resolve(import.meta.dirname, '../../Applications')
  const prep = path.resolve(import.meta.dirname, '../../Profile and Team/Interview Prep')
  const DECK = path.join(prep, 'interview-deck.json')
  const SCORES = path.join(prep, 'rehearsal-scores.json')
  const LOG = path.join(prep, 'rehearsal-log.json')
  const ANSWERS = path.join(prep, 'my-answers.json')
  const CLAUDE = path.join(homedir(), '.local/bin/claude')
  /** Scores one take with the claude CLI: the input on stdin, the structured result back. */
  const scoreWithClaude = (input: unknown) =>
    new Promise<Record<string, unknown>>((resolve, reject) => {
      const cwd = mkdtempSync(path.join(tmpdir(), 'rehearsal-score-'))
      const env = { ...process.env }
      // This server may itself run under Claude Code; the scorer is a fresh, plain session.
      delete env.CLAUDECODE
      delete env.CLAUDE_CODE_ENTRYPOINT
      const args = [
        '-p', 'Score this take. Input JSON follows on stdin.',
        '--system-prompt-file', path.join(prep, 'scoring-prompt.md'),
        '--json-schema', readFileSync(path.join(prep, 'scoring-schema.json'), 'utf8'),
        '--output-format', 'json', '--model', 'sonnet', '--tools', '', '--setting-sources', '', '--no-session-persistence',
      ]
      const child = spawn(CLAUDE, args, { cwd, env, stdio: ['pipe', 'pipe', 'pipe'] })
      let out = ''
      let err = ''
      const timer = setTimeout(() => child.kill('SIGTERM'), 90000)
      child.stdout.on('data', (chunk: Buffer) => (out += chunk))
      child.stderr.on('data', (chunk: Buffer) => (err += chunk))
      child.on('error', (e) => {
        clearTimeout(timer)
        reject(e)
      })
      child.on('close', (code, signal) => {
        clearTimeout(timer)
        if (signal) return reject(new Error('Scoring took longer than 90 seconds.'))
        try {
          const result = JSON.parse(out) as { structured_output?: Record<string, unknown>; is_error?: boolean; result?: string; total_cost_usd?: number }
          if (result.is_error || !result.structured_output) return reject(new Error(String(result.result ?? (err.trim() || `claude exited ${code}`)).slice(0, 300)))
          resolve({ ...result.structured_output, cost: result.total_cost_usd })
        } catch {
          reject(new Error((err.trim() || out.trim() || `claude exited ${code}`).slice(0, 300)))
        }
      })
      child.stdin.end(JSON.stringify(input))
    })
  /** Writes a JSON file beside itself and then moves it into place. */
  const writeJson = (file: string, data: unknown) => {
    const temp = `${file}.${process.pid}.tmp`
    writeFileSync(temp, `${JSON.stringify(data, null, 2)}\n`)
    renameSync(temp, file)
  }
  const readJson = (file: string, empty: unknown) => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : empty)
  const TAKES = path.join(prep, 'rehearsals')
  const FFMPEG = '/opt/homebrew/bin/ffmpeg'
  const WHISPER = '/opt/homebrew/bin/whisper-cli'
  const MODEL = path.join(homedir(), 'Documents/instagram/_pipeline/models/ggml-large-v3-turbo.bin')
  /** Runs a local program with arguments (no shell) and gives back what it printed. */
  const run = (file: string, args: string[], timeout: number) =>
    new Promise<string>((resolve, reject) =>
      execFile(file, args, { timeout, maxBuffer: 8 * 1024 * 1024 }, (error, stdout, stderr) => (error ? reject(new Error(`${path.basename(file)}: ${String(stderr || error.message).trim().split('\n').slice(-2).join(' ')}`)) : resolve(stdout))),
    )
  /** Appends one entry to a JSON file of { entries: [] }, written beside it and then moved into place. */
  const append = (file: string, entry: unknown) => {
    const data = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { entries: [] }
    if (!Array.isArray(data.entries)) data.entries = []
    data.entries.push(entry)
    const temp = `${file}.${process.pid}.tmp`
    writeFileSync(temp, `${JSON.stringify(data, null, 2)}\n`)
    renameSync(temp, file)
    return data.entries.length
  }
  /** A request body, up to a size. */
  const body = (req: import('node:http').IncomingMessage, limit: number) =>
    new Promise<Buffer>((resolve, reject) => {
      const chunks: Buffer[] = []
      let size = 0
      req.on('data', (chunk: Buffer) => {
        size += chunk.length
        if (size > limit) {
          reject(new Error('Too large.'))
          req.destroy()
        } else chunks.push(chunk)
      })
      req.on('end', () => resolve(Buffer.concat(chunks)))
      req.on('error', reject)
    })
  const localDate = () => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  }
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
        if (req.method === 'GET' && url.pathname === '/log') return send(200, existsSync(LOG) ? readFileSync(LOG, 'utf8') : JSON.stringify({ entries: [] }))
        if (req.method === 'POST' && url.pathname === '/log') {
          body(req, 200000)
            .then((raw) => {
              const take = JSON.parse(raw.toString('utf8')) as Record<string, unknown>
              if (typeof take.cardId !== 'string' || !/^[A-Za-z0-9._-]{1,80}$/.test(take.cardId) || typeof take.date !== 'string' || (take.transcript != null && typeof take.transcript !== 'string')) return send(400, JSON.stringify({ error: 'That is not a take.' }))
              // A stable id, made here: the take's date, its card and a count (2026-12-15-v1-q141-1).
              const day = /^\d{4}-\d{2}-\d{2}/.exec(take.date)?.[0] ?? localDate()
              const log = readJson(LOG, { entries: [] }) as { entries?: { id?: string }[] }
              const prefix = `${day}-${take.cardId}-`
              let n = 1
              while ((log.entries ?? []).some((entry) => entry.id === `${prefix}${n}`)) n++
              const id = `${prefix}${n}`
              send(200, JSON.stringify({ ok: true, id, count: append(LOG, { id, ...take, flags: [] }) }))
            })
            .catch((err: Error) => send(400, JSON.stringify({ error: err.message })))
          return
        }
        if (req.method === 'GET' && url.pathname === '/answers') return send(200, existsSync(ANSWERS) ? readFileSync(ANSWERS, 'utf8') : JSON.stringify({ answers: {} }))
        if (req.method === 'POST' && url.pathname === '/answer') {
          body(req, 50000)
            .then((raw) => {
              const a = JSON.parse(raw.toString('utf8')) as Record<string, unknown>
              const ok =
                typeof a.cardId === 'string' && /^[A-Za-z0-9._-]{1,80}$/.test(a.cardId) &&
                typeof a.takeId === 'string' && a.takeId.length <= 120 &&
                typeof a.text === 'string' && a.text.trim().length > 0 && a.text.length <= 8000 &&
                (a.interview === undefined || (typeof a.interview === 'string' && a.interview.length <= 200))
              if (!ok) return send(400, JSON.stringify({ error: 'An answer needs a card, a take and some text.' }))
              const data = readJson(ANSWERS, { answers: {} }) as { answers?: Record<string, { history?: unknown[] } & Record<string, unknown>> }
              if (!data.answers || typeof data.answers !== 'object') data.answers = {}
              const before = data.answers[a.cardId as string]
              const { history = [], ...previous } = before ?? {}
              const answer = { text: (a.text as string).trim(), takeId: a.takeId, interview: a.interview ?? 'General', approvedOn: localDate(), history: before ? [...history, previous] : [] }
              data.answers[a.cardId as string] = answer
              writeJson(ANSWERS, data)
              send(200, JSON.stringify({ ok: true, answer }))
            })
            .catch((err: Error) => send(400, JSON.stringify({ error: err.message })))
          return
        }
        if (req.method === 'POST' && url.pathname === '/flag') {
          body(req, 10000)
            .then((raw) => {
              const f = JSON.parse(raw.toString('utf8')) as Record<string, unknown>
              const types = ['new-fact', 'wording', 'correction', 'gap']
              if (typeof f.takeId !== 'string' || !types.includes(f.type as string) || typeof f.note !== 'string' || !f.note.trim() || f.note.length > 1000) return send(400, JSON.stringify({ error: 'A flag needs a take, a type (new-fact, wording, correction, gap) and a note.' }))
              const log = readJson(LOG, { entries: [] }) as { entries?: { id?: string; flags?: unknown[] }[] }
              const take = (log.entries ?? []).find((entry) => entry.id === f.takeId)
              if (!take) return send(404, JSON.stringify({ error: `No take "${f.takeId}".` }))
              const now = new Date()
              const stamp = `${localDate()}T${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
              const flag = { type: f.type, note: (f.note as string).trim(), on: stamp }
              take.flags = [...(Array.isArray(take.flags) ? take.flags : []), flag]
              writeJson(LOG, log)
              send(200, JSON.stringify({ ok: true, flag }))
            })
            .catch((err: Error) => send(400, JSON.stringify({ error: err.message })))
          return
        }
        if (req.method === 'POST' && url.pathname === '/followup') {
          body(req, 200000)
            .then((raw) => {
              const f = JSON.parse(raw.toString('utf8')) as { takeId?: unknown; followUp?: Record<string, unknown> }
              if (typeof f.takeId !== 'string' || !f.followUp || typeof f.followUp.question !== 'string' || typeof f.followUp.transcript !== 'string') return send(400, JSON.stringify({ error: 'A follow-up needs its take, question and transcript.' }))
              const log = readJson(LOG, { entries: [] }) as { entries?: { id?: string; followUps?: unknown[] }[] }
              const take = (log.entries ?? []).find((entry) => entry.id === f.takeId)
              if (!take) return send(404, JSON.stringify({ error: `No take "${f.takeId}".` }))
              take.followUps = [...(Array.isArray(take.followUps) ? take.followUps : []), f.followUp]
              writeJson(LOG, log)
              send(200, JSON.stringify({ ok: true, index: take.followUps.length - 1 }))
            })
            .catch((err: Error) => send(400, JSON.stringify({ error: err.message })))
          return
        }
        if (req.method === 'POST' && url.pathname === '/ai-score') {
          body(req, 300000)
            .then(async (raw) => {
              const a = JSON.parse(raw.toString('utf8')) as { takeId?: unknown; followUp?: unknown; input?: Record<string, unknown> }
              if (typeof a.takeId !== 'string' || !a.input || typeof a.input.transcript !== 'string') return send(400, JSON.stringify({ error: 'Scoring needs a take and its input.' }))
              const findTake = () => {
                const log = readJson(LOG, { entries: [] }) as { entries?: Record<string, unknown>[] }
                const take = (log.entries ?? []).find((entry) => entry.id === a.takeId)
                const follow = typeof a.followUp === 'number' && take && Array.isArray(take.followUps) ? (take.followUps[a.followUp] as Record<string, unknown> | undefined) : undefined
                return { log, take, target: typeof a.followUp === 'number' ? follow : take }
              }
              if (!findTake().target) return send(404, JSON.stringify({ error: `No take "${a.takeId}".` }))
              const now = new Date()
              const stamp = `${localDate()}T${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
              try {
                const ai: Record<string, unknown> = { ...(await scoreWithClaude(a.input)), scoredAt: stamp }
                // Read the log again: other takes may have been added while Claude was scoring.
                const { log, take, target } = findTake()
                if (target) {
                  target.ai = ai
                  delete target.aiError
                  writeJson(LOG, log)
                }
                let row: unknown = null
                if (take && typeof a.followUp !== 'number' && ai.scores && typeof ai.scores === 'object') {
                  row = { cardId: take.cardId, date: stamp, mode: take.mode === '90s' ? '90s' : '20s', seconds: take.seconds, scores: ai.scores, overall: ai.overall, note: '', source: 'ai', takeId: a.takeId }
                  append(SCORES, row)
                }
                send(200, JSON.stringify({ ok: true, ai, row }))
              } catch (err) {
                const { log, target } = findTake()
                if (target) {
                  target.aiError = (err as Error).message
                  writeJson(LOG, log)
                }
                send(502, JSON.stringify({ error: (err as Error).message }))
              }
            })
            .catch((err: Error) => send(400, JSON.stringify({ error: err.message })))
          return
        }
        if (req.method === 'GET' && url.pathname === '/audio') {
          const rel = url.searchParams.get('file') ?? ''
          const file = path.resolve(TAKES, rel)
          if (!/^\d{4}-\d{2}-\d{2}\/[A-Za-z0-9._-]+\.webm$/.test(rel) || !file.startsWith(TAKES + path.sep) || !existsSync(file)) return send(404, JSON.stringify({ error: 'No such recording.' }))
          res.statusCode = 200
          res.setHeader('Content-Type', 'audio/webm')
          res.setHeader('Cache-Control', 'no-store')
          return res.end(readFileSync(file))
        }
        if (req.method === 'POST' && url.pathname === '/recording') {
          const cardId = url.searchParams.get('cardId') ?? ''
          if (!/^[A-Za-z0-9._-]{1,80}$/.test(cardId)) return send(400, JSON.stringify({ error: 'A card id is letters, digits, dots, dashes and underscores.' }))
          body(req, 40 * 1024 * 1024)
            .then(async (audio) => {
              if (audio.length < 1000) return send(400, JSON.stringify({ error: 'No sound came through. Check the microphone and try again.' }))
              const day = localDate()
              const dir = path.join(TAKES, day)
              mkdirSync(dir, { recursive: true })
              let n = 1
              while (existsSync(path.join(dir, `${cardId}-${n}.webm`))) n++
              const name = `${cardId}-${n}.webm`
              writeFileSync(path.join(dir, name), audio)
              // The WAV whisper-cli reads is a working copy, kept out of the workspace in the system's temp folder.
              const workDir = path.join(tmpdir(), 'rehearsal-wav')
              mkdirSync(workDir, { recursive: true })
              const wav = path.join(workDir, `${day}-${cardId}-${n}.wav`)
              await run(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-y', '-i', path.join(dir, name), '-ar', '16000', '-ac', '1', '-c:a', 'pcm_s16le', wav], 60000)
              const text = await run(WHISPER, ['-m', MODEL, '-f', wav, '-l', 'en', '-nt', '-np'], 180000)
              const transcript = text.replace(/\s+/g, ' ').replace(/\[(BLANK_AUDIO|MUSIC|Music)\]/g, '').trim()
              send(200, JSON.stringify({ ok: true, file: `${day}/${name}`, transcript }))
            })
            .catch((err: Error) => send(500, JSON.stringify({ error: err.message })))
          return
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

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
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
 */
function applicationsArchive(): Plugin {
  const root = path.resolve(import.meta.dirname, '../../Applications')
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
  const types: Record<string, string> = { '.json': 'application/json', '.md': 'text/markdown', '.txt': 'text/plain', '.pdf': 'application/pdf' }
  return {
    name: 'applications-archive',
    apply: 'serve',
    configureServer(server) {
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
              return { folder, record, error, files: filesOf(dir), changed: statSync(dir).mtimeMs }
            })
            return send(200, JSON.stringify({ root, applications: list }))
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

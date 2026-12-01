@AGENTS.md

# Project: girardjustin.com 2027 portfolio

- Stack: React 19 + Vite + TypeScript, Tailwind v4, shadcn/ui (radix-nova), React Bits Pro, Storybook 11.
- Storybook-first: build every component and section in Storybook before wiring it into the app. Every component gets a colocated `*.stories.tsx` (CSF Next `preview.meta()` / `meta.story()` format, see `src/components/ui/button.stories.tsx`).
- React Bits Pro components/blocks are installed via the React Bits Pro MCP (or `npx shadcn@latest add @reactbits-starter/...` / `@reactbits-pro/...`). Prefer the `-tw` (Tailwind) variants. Install in small batches; on HTTP 429 wait for `Retry-After`.
- Path alias: `@/` -> `src/`.
- Never commit `.env.local` (holds `REACTBITS_LICENSE_KEY`). This repo is public.

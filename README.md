# girardjustin.com — 2027 Portfolio

Justin Girard's 2027 portfolio site.

**Stack:** React 19 · Vite · TypeScript · Tailwind CSS v4 · shadcn/ui · React Bits Pro · Storybook 11

## Getting started

```bash
npm install
npm run storybook   # component workshop at http://localhost:6006
npm run dev         # the site at http://localhost:5173
```

## React Bits Pro

Components come from [React Bits Pro](https://pro.reactbits.dev) through its MCP server and the shadcn registry.

One-time setup (needs your license key from https://pro.reactbits.dev/profile):

```bash
npx react-bits-pro init     # stores REACTBITS_LICENSE_KEY in .env.local, adds registries, connects Claude Code
npx react-bits-pro whoami   # verify
```

`.env.local` is gitignored. Never commit it.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check and build the site |
| `npm run storybook` | Storybook dev server |
| `npm run build-storybook` | Static Storybook build |
| `npm run lint` | oxlint |

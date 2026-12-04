# girardjustin.com — 2027 Portfolio

Justin Girard's 2027 portfolio site, built Storybook-first: every section is made and reviewed in Storybook before it goes into the site.

**Stack:** React 19 · Vite · TypeScript · Tailwind CSS v4 · shadcn/ui · React Bits Pro · Storybook 11

## Live links

| What | Link |
| --- | --- |
| Portfolio (Vercel; girardjustin.com points here once its DNS is switched) | https://girardjustin-2027.vercel.app/ |
| Storybook (Vercel) | https://girardjustin-2027.vercel.app/storybook/ |
| Portfolio (GitHub Pages) | https://girardjustin1.github.io/2027-girardjustin/ |
| Storybook (GitHub Pages) | https://girardjustin1.github.io/2027-girardjustin/storybook/ |
| About | https://girardjustin1.github.io/2027-girardjustin/#/about |
| Resume (two pages) | https://girardjustin1.github.io/2027-girardjustin/#/resume |
| Resume as a PDF | https://girardjustin1.github.io/2027-girardjustin/Justin-Girard-Resume.pdf |
| Resume tool (highlights what each bullet is made of; not linked from the site) | https://girardjustin1.github.io/2027-girardjustin/#/resume/tool |

The site is one static page with addresses after the `#`, so every section and project has a link of its own:

- Home sections: [`#/what-i-do`](https://girardjustin1.github.io/2027-girardjustin/#/what-i-do), [`#/work`](https://girardjustin1.github.io/2027-girardjustin/#/work), [`#/why`](https://girardjustin1.github.io/2027-girardjustin/#/why), [`#/clients`](https://girardjustin1.github.io/2027-girardjustin/#/clients), [`#/faq`](https://girardjustin1.github.io/2027-girardjustin/#/faq), [`#/contact`](https://girardjustin1.github.io/2027-girardjustin/#/contact)
- Projects: [`#/showcase/fusion-worldwide`](https://girardjustin1.github.io/2027-girardjustin/#/showcase/fusion-worldwide), [`#/showcase/pawlicy-advisor`](https://girardjustin1.github.io/2027-girardjustin/#/showcase/pawlicy-advisor), [`#/showcase/cheers-cash`](https://girardjustin1.github.io/2027-girardjustin/#/showcase/cheers-cash), and so on (`#/showcase/<project>/<picture>` opens one picture)
- About sections: `#/about/me`, `#/about/convictions`, `#/about/fit`, [`#/about/experience`](https://girardjustin1.github.io/2027-girardjustin/#/about/experience), [`#/about/projects`](https://girardjustin1.github.io/2027-girardjustin/#/about/projects), `#/about/contact`; a role in the work history: `#/about/experience/<company>` (for example [`#/about/experience/nimbus`](https://girardjustin1.github.io/2027-girardjustin/#/about/experience/nimbus))
- The first build, kept for comparison: `#/first-build`, `#/first-build/about`, `#/first-build/resume`

### Work the site links to

| Work | Site | Storybook |
| --- | --- | --- |
| SEA Cup 2026 (side project) | https://seacup2026.com/ | https://seacup-storybook.vercel.app/ |
| ROAR (side project) | https://www.roarbet.app/ | https://roar-storybook.vercel.app/ (behind a Vercel login) |
| MA Ticket Winners (side project) | https://girardjustin1.github.io/ma-scratch-2026/ | https://girardjustin1.github.io/ma-scratch-2026/storybook/ |
| Nimbus blog design kit | | https://girardjustin1.github.io/nimbus-webflow/ |
| EventPipe: Presto 2026 | | https://epprestodesign.github.io/presto-2026/?path=/docs/start-here-overview--docs |
| EventPipe design system | | https://epprestodesign.github.io/eventpipe-prototype-ds/?path=/docs/start-here-overview--docs |
| Fusion Worldwide | https://www.fusionww.com/ | |
| Pawlicy Advisor | https://www.pawlicy.com/ | |
| DraftKings | https://draftkings.com/ | |
| One Bite (Barstool Sports) | https://apps.apple.com/us/app/one-bite-by-barstool-sports/id1356660515 | |
| Tablelist | https://apps.apple.com/us/app/tablelist/id634444177 | |

## Getting started

```bash
npm install
npm run storybook   # component workshop at http://localhost:6006
npm run dev         # the site at http://localhost:5173
```

A map of the Storybook sidebar is its first page: **Start Here / Map** (`src/start-here/overview.mdx`).

## Deploying

**Vercel** (project `girardjustin-2027`) builds the site with Storybook under `/storybook/` (`vercel.json`). It is the deployment behind girardjustin.com once its DNS points at Vercel. Until the Vercel GitHub app is given access to this repository, deploy it by hand from `main`:

```bash
npx vercel deploy --prod
```

After access is granted and the repository is connected in the project's settings, every merge to `main` deploys by itself.

**Analytics:** the site reports page views to Google Analytics (GA4) from `src/lib/analytics.ts`: one each time the visitor moves to another page, not for sections within a page. It is not loaded on a local machine.

**GitHub Pages** is published by hand:

```bash
scripts/deploy-pages.sh
```

It builds the site and Storybook from the committed files only (a clean copy of `HEAD`) and publishes them to the `gh-pages` branch, which GitHub Pages serves. Nothing that is on your machine but not in git can end up on the public site.

The resume PDF is printed from the site's own pages (`#/resume/print`) and committed as `public/Justin-Girard-Resume.pdf`; print it again after the resume changes.

## Where the words come from

The site's copy and resume are not written in this repository. They are copied in, as written, from Justin's workspace (the master profile, the resume master and the copy decks), and the files that hold them say so at the top: for example `src/content/justin-resume.ts`, `src/content/justin-resume-two-page.ts` and `src/content/about-page.ts`. Change the source first, then copy again.

## React Bits Pro

Components come from [React Bits Pro](https://pro.reactbits.dev) through its MCP server and the shadcn registry.

One-time setup (needs your license key from https://pro.reactbits.dev/profile):

```bash
npx react-bits-pro init     # stores REACTBITS_LICENSE_KEY in .env.local, adds registries, connects Claude Code
npx react-bits-pro whoami   # verify
```

`.env.local` is gitignored. Never commit it. This repository is public.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check and build the site |
| `npm run storybook` | Storybook dev server |
| `npm run build-storybook` | Static Storybook build |
| `npm run lint` | oxlint |
| `scripts/deploy-pages.sh` | Build the site and Storybook and publish them to GitHub Pages |

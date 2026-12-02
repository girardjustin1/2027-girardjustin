import { cn } from '@/lib/utils';
import {
  LEGACY_COPY,
  LEGACY_FLAGS,
  LEGACY_PROJECTS,
  LEGACY_SITE_FILES,
  hasLegacyAsset,
  legacyAsset,
  type LegacyProject,
} from '@/content/legacy-site';

const wrap = 'mx-auto w-full max-w-[1100px] px-6 py-10 text-foreground';
const eyebrow = 'font-mono text-[11px] tracking-wide text-muted-foreground uppercase';

function Flags({ items, className }: { items: readonly string[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <div className={cn('rounded-lg border border-amber-600/30 bg-amber-500/10 p-4', className)}>
      <p className={cn(eyebrow, 'text-amber-800 dark:text-amber-300')}>Check before reuse</p>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
        {items.map((flag) => (
          <li key={flag}>{flag}</li>
        ))}
      </ul>
    </div>
  );
}

/** What was captured, how much of it, and where the full-size originals live. */
export function LegacyInventory() {
  const images = LEGACY_PROJECTS.reduce((n, p) => n + p.shots.filter((s) => s.kind === 'image').length, 0);
  const videos = LEGACY_PROJECTS.reduce((n, p) => n + p.shots.filter((s) => s.kind === 'video').length, 0);
  return (
    <div className={wrap}>
      <p className={eyebrow}>Archive · captured Dec 2 2026</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold">Old girardjustin.com</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        The Framer site had two pages, Home and About. Home held six case studies as slide carousels. Every image,
        video, logo and line of copy from both pages is logged here. Web copies are in{' '}
        <code>src/assets/legacy/</code>; full-size originals and the two HTML snapshots are in the workspace folder{' '}
        <code>Assets/old-portfolio-site-2025/</code>, outside this repo.
      </p>
      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ['Case studies', LEGACY_PROJECTS.length],
          ['Slides', images],
          ['Videos', videos],
          ['Logos, icons, other', LEGACY_PROJECTS.length + LEGACY_SITE_FILES.length],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-muted p-4">
            <dd className="font-heading text-2xl font-semibold tabular-nums">{v}</dd>
            <dt className="mt-1 text-xs text-muted-foreground">{k}</dt>
          </div>
        ))}
      </dl>
      <table className="mt-8 w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border text-xs text-muted-foreground">
            <th className="py-2 pr-4 font-medium">Case study</th>
            <th className="py-2 pr-4 font-medium">Old-site headline</th>
            <th className="py-2 pr-4 text-right font-medium">Slides</th>
            <th className="py-2 pr-4 text-right font-medium">Videos</th>
            <th className="py-2 text-right font-medium">Flags</th>
          </tr>
        </thead>
        <tbody>
          {LEGACY_PROJECTS.map((p) => (
            <tr key={p.slug} className="border-b border-border align-top">
              <td className="py-3 pr-4 font-medium whitespace-nowrap">{p.name}</td>
              <td className="py-3 pr-4 text-muted-foreground">{p.oldCopy.headline}</td>
              <td className="py-3 pr-4 text-right tabular-nums">{p.shots.filter((s) => s.kind === 'image').length}</td>
              <td className="py-3 pr-4 text-right tabular-nums">{p.shots.filter((s) => s.kind === 'video').length}</td>
              <td className="py-3 text-right tabular-nums">{p.flags.length}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Flags items={LEGACY_FLAGS} className="mt-8" />
    </div>
  );
}

/** One case study from the old site: its copy word for word, the flags, and every slide. */
export function LegacyProjectSheet({ project }: { project: LegacyProject }) {
  return (
    <div className={wrap}>
      <p className={eyebrow}>Archive · old site case study</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        <h1 className="font-heading text-3xl font-semibold">{project.name}</h1>
        <img src={project.logo} alt={`${project.name} logo from the old site`} className="h-6 w-auto max-w-[180px] dark:invert" />
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section aria-label="Old-site copy">
          <p className={eyebrow}>Old-site copy, word for word</p>
          <p className="mt-3 text-lg leading-snug font-medium">{project.oldCopy.headline}</p>
          {project.oldCopy.paragraphs.map((p) => (
            <p key={p} className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
        </section>
        <div className="flex flex-col gap-6">
          <Flags items={project.flags} />
          <section aria-label="Panel copy" className="rounded-lg bg-muted p-4">
            <p className={eyebrow}>Copywriter's panel copy in the new base</p>
            <p className="mt-2 text-sm">
              {project.role || 'Role not confirmed'}
              {project.years ? ` · ${project.years}` : ' · dates not confirmed'}
            </p>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-relaxed">
              {project.outcomes.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ol>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.engagement}</p>
          </section>
        </div>
      </div>
      <section aria-label="Slides" className="mt-10">
        <p className={eyebrow}>
          {project.shots.length} files, in old-site order · src/assets/legacy/{project.slug}/
        </p>
        <ul className="mt-3 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {project.shots.map((s) => (
            <li key={s.id}>
              <figure>
                {s.kind === 'video' ? (
                  <video src={s.src} poster={s.thumb} controls muted playsInline preload="none" className="aspect-video w-full bg-muted" />
                ) : (
                  <a href={s.src} target="_blank" rel="noreferrer">
                    <img src={s.thumb} alt={s.alt} loading="lazy" className="aspect-video w-full bg-muted object-cover" />
                  </a>
                )}
                <figcaption className="mt-1.5 text-xs leading-snug text-muted-foreground">
                  <span className="font-mono text-foreground">
                    {s.n}
                    {s.kind === 'video' ? '.mp4' : '.webp'}
                  </span>{' '}
                  · {s.alt}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const TAG_STYLE: Record<string, string> = {
  h1: 'text-2xl font-semibold',
  h2: 'text-base leading-relaxed',
  h3: 'text-lg font-medium',
  h4: 'text-xl font-semibold',
  p: 'text-sm text-muted-foreground',
};

function CopyBlocks({ blocks }: { blocks: readonly { tag: string; text: string }[] }) {
  return (
    <ul className="mt-3 list-none space-y-3 p-0">
      {blocks.map((b, i) => (
        <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-3">
          <span className="pt-1 font-mono text-[11px] text-muted-foreground">{b.tag}</span>
          <span className={TAG_STYLE[b.tag] ?? 'text-sm'}>{b.text}</span>
        </li>
      ))}
    </ul>
  );
}

/** Page-level copy from the old site (hero, About, call to action, search metadata), word for word. */
export function LegacyPageCopy({ page }: { page: 'home' | 'about' }) {
  const meta = LEGACY_COPY[page].meta;
  return (
    <div className={wrap}>
      <p className={eyebrow}>Archive · old site {page} page copy, word for word</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold">{page === 'home' ? 'Home page' : 'About page'}</h1>
      <section aria-label="Search metadata" className="mt-6 rounded-lg bg-muted p-4 text-sm">
        <p className={eyebrow}>Browser title and search description</p>
        <p className="mt-2 font-medium">{meta.title}</p>
        <p className="mt-1 leading-relaxed text-muted-foreground">{meta.description}</p>
      </section>
      {page === 'home' ? (
        <>
          <section aria-label="Hero" className="mt-8">
            <p className={eyebrow}>Hero</p>
            <CopyBlocks blocks={LEGACY_COPY.home.hero} />
          </section>
          <section aria-label="Call to action" className="mt-8">
            <p className={eyebrow}>Closing call to action</p>
            <CopyBlocks blocks={LEGACY_COPY.home.cta} />
          </section>
        </>
      ) : (
        <section aria-label="About" className="mt-8">
          <p className={eyebrow}>Page, top to bottom</p>
          <CopyBlocks blocks={LEGACY_COPY.about.blocks} />
        </section>
      )}
      <Flags items={LEGACY_FLAGS} className="mt-8" />
    </div>
  );
}

/** Files that belonged to the old site as a whole: About image, logo strip, icons, arrows, share image. */
export function LegacySiteFiles() {
  return (
    <div className={wrap}>
      <p className={eyebrow}>Archive · src/assets/legacy/site/</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold">Site files</h1>
      <ul className="mt-6 grid list-none grid-cols-2 gap-4 p-0 sm:grid-cols-3 lg:grid-cols-4">
        {LEGACY_SITE_FILES.map((f) => (
          <li key={f.file} className={cn(f.file.includes('ticker') || f.file.includes('about-image') ? 'col-span-2' : '')}>
            <figure>
              <div className="flex h-36 items-center justify-center rounded-lg bg-muted p-4">
                {hasLegacyAsset(f.file) ? (
                  <img
                    src={legacyAsset(f.file)}
                    alt={f.label}
                    className={cn('max-h-full max-w-full object-contain', f.file.endsWith('.svg') && 'dark:invert')}
                  />
                ) : (
                  <span className="text-xs text-muted-foreground">Not in this checkout</span>
                )}
              </div>
              <figcaption className="mt-1.5 text-xs leading-snug text-muted-foreground">
                <span className="font-mono text-foreground">{f.file.replace('site/', '')}</span> · {f.label}
                {f.note ? <span className="mt-1 block text-amber-800 dark:text-amber-300">{f.note}</span> : null}
              </figcaption>
            </figure>
          </li>
        ))}
        {LEGACY_PROJECTS.map((p) => (
          <li key={p.slug}>
            <figure>
              <div className="flex h-36 items-center justify-center rounded-lg bg-muted p-6">
                <img src={p.logo} alt={`${p.name} logo`} className="max-h-full max-w-full object-contain dark:invert" />
              </div>
              <figcaption className="mt-1.5 text-xs text-muted-foreground">
                <span className="font-mono text-foreground">{p.slug}/logo.svg</span> · case study logo
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

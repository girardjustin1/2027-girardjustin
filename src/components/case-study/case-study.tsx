import { useEffect, useState, type ReactNode } from 'react';

import { cn } from '@/lib/utils';

import { ComponentCollage, type Collage } from './component-collage';
import { CompositeFigure, type CsComposite } from './composite-figure';
import { LiveCarousel } from './live-carousel';
import { type LiveTab } from './live-frame';
import { PhoneRow, type PhoneScreen } from './phone-browser';

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

export type CsFigure = {
  caption?: string;
  /** Image URL; without it a tinted placeholder shows the caption. */
  src?: string;
  /** Background behind the figure (CSS color/gradient). */
  background?: string;
  aspect?: string;
  /** Show the image inset on its background with a soft shadow (screenshots on a colour). */
  inset?: boolean;
};

export type CsBlock =
  | { type: 'heading'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'figure'; figure: CsFigure }
  | { type: 'figureRow'; figures: CsFigure[]; columns?: 2 | 3 }
  | { type: 'options'; items: { title: string; text: string; figure: CsFigure }[] }
  | { type: 'decision'; title: string; text: string; figure?: CsFigure }
  | { type: 'reflections'; items: { title: string; text: string }[] }
  /** Big numbers row (carlthomasiv.com "Outcomes"). */
  | { type: 'stats'; items: { value: string; label: string }[] }
  /** Numbered cards, e.g. principles or a flow: 01 Title / text. */
  | { type: 'steps'; items: { title: string; text?: string }[] }
  /** Live screens in a large carousel of browser frames (no tabs), with an Expand view. */
  | { type: 'browser'; tabs: LiveTab[]; caption?: string; aspect?: number; designWidth?: number }
  /** Real components from the design system, arranged on the container surface. */
  | { type: 'collage'; collage: Collage }
  /** Backdrop + device cut-outs layered in code. */
  | { type: 'composite'; composite: CsComposite }
  /** Row of composites, optionally with a title and a line under each. */
  | { type: 'tiles'; items: { composite: CsComposite; title?: string; text?: string }[]; columns?: 2 | 3 }
  /** Turnaround bars on one shared linear scale (minutes). */
  | { type: 'timeline'; items: { value: string; label: string; minutes: number }[]; scaleLabel?: string; caption?: string }
  /** Lettered alternatives stacked at full width, e.g. options A to D from one review. */
  | { type: 'choices'; items: { key: string; title: string; src: string }[]; background?: string; caption?: string }
  /** Mobile web screens, live, each in a phone with a browser around it. */
  | { type: 'phones'; screens: PhoneScreen[]; caption?: string }
  /** Quiet bordered note, e.g. the limits of the work. */
  | { type: 'note'; title?: string; text: string };

export type CsSection = {
  id: string;
  /** Label in the table of contents and above the section. */
  label: string;
  blocks: CsBlock[];
};

export type CaseStudy = {
  title: string;
  /** One line under the title. */
  subtitle?: string;
  /** Small tags above the title, e.g. company and disciplines. */
  tags?: string[];
  /** Role and status line, e.g. "Design Systems Designer (Contract) · 2026". */
  role?: string;
  /** Lead image under the header. */
  hero?: CsFigure;
  /** Lead composite (backdrop + devices); used instead of `hero` when set. */
  heroComposite?: CsComposite;
  /** Lead image built from real components; used first when set. */
  heroCollage?: Collage;
  /** Breadcrumb project name, e.g. "Nimbus". */
  project: string;
  meta: { label: string; values: string[] }[];
  sections: CsSection[];
};

/* ------------------------------------------------------------------ */
/* Blocks                                                              */
/* ------------------------------------------------------------------ */

function Figure({ figure, className }: { figure: CsFigure; className?: string }) {
  return (
    <figure className={cn('flex flex-col gap-2.5', className)}>
      <div
        className="flex w-full items-center justify-center overflow-hidden"
        style={{
          aspectRatio: figure.aspect ?? '16 / 10',
          background: figure.background ?? 'var(--color-muted)',
        }}
      >
        {figure.src ? (
          figure.inset ? (
            <img
              src={figure.src}
              alt={figure.caption ?? ''}
              className="max-h-[86%] max-w-[88%] rounded-[4px] object-contain shadow-[0_2px_6px_rgba(0,0,0,0.08),0_16px_40px_rgba(0,0,0,0.12)]"
            />
          ) : (
            <img src={figure.src} alt={figure.caption ?? ''} className="size-full object-cover" />
          )
        ) : (
          <span className="px-6 text-center font-mono text-xs tracking-wide text-foreground/50">
            {figure.caption ?? 'Figure'}
          </span>
        )}
      </div>
      {figure.caption && <figcaption className="text-sm text-muted-foreground">{figure.caption}</figcaption>}
    </figure>
  );
}

/** Bars on one linear scale, so a 43-minute turnaround reads as a sliver beside a full day. */
function Timeline({
  items,
  scaleLabel,
  caption,
}: {
  items: { value: string; label: string; minutes: number }[];
  scaleLabel?: string;
  caption?: string;
}) {
  const max = Math.max(...items.map((i) => i.minutes));
  return (
    <figure className="flex flex-col gap-4">
      <ol className="flex flex-col border-t border-border">
        {items.map((item) => (
          <li
            key={item.label}
            className="grid grid-cols-[84px_minmax(0,1fr)] items-center gap-x-5 gap-y-2 border-b border-border py-4 sm:grid-cols-[104px_minmax(0,1fr)]"
          >
            <span className="font-heading text-xl tracking-tight text-foreground sm:text-2xl">{item.value}</span>
            <div className="flex min-w-0 flex-col gap-2">
              <span className="text-sm text-foreground/85">{item.label}</span>
              <span className="relative block h-1.5 w-full overflow-hidden rounded-full bg-muted" aria-hidden>
                <span
                  className="absolute inset-y-0 left-0 rounded-full bg-brand"
                  style={{ width: `${Math.max((item.minutes / max) * 100, 1.5)}%` }}
                />
              </span>
            </div>
          </li>
        ))}
      </ol>
      {(scaleLabel || caption) && (
        <figcaption className="flex flex-wrap justify-between gap-2 text-sm text-muted-foreground">
          {caption && <span>{caption}</span>}
          {scaleLabel && <span className="font-mono text-xs">{scaleLabel}</span>}
        </figcaption>
      )}
    </figure>
  );
}

function Block({ block }: { block: CsBlock }) {
  switch (block.type) {
    case 'heading':
      return (
        <h2 className="font-heading text-2xl leading-snug font-normal tracking-tight text-foreground sm:text-[28px]">
          {block.text}
        </h2>
      );
    case 'subheading':
      return <h3 className="font-heading text-lg font-medium text-foreground">{block.text}</h3>;
    case 'paragraph':
      return <p className="text-[15px] leading-relaxed text-muted-foreground">{block.text}</p>;
    case 'figure':
      return <Figure figure={block.figure} />;
    case 'figureRow':
      return (
        <div className={cn('grid grid-cols-1 gap-4', block.columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3')}>
          {block.figures.map((f, i) => (
            <Figure key={i} figure={f} />
          ))}
        </div>
      );
    case 'options':
      return (
        <div className="flex flex-col gap-10">
          {block.items.map((item) => (
            <div key={item.title} className="grid grid-cols-1 items-end gap-4 sm:grid-cols-[2fr_1fr]">
              <Figure figure={{ ...item.figure, caption: undefined }} />
              <div className="flex flex-col gap-1.5 pb-1">
                <p className="text-sm font-medium text-foreground">{item.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      );
    case 'decision':
      return (
        <div className="flex flex-col gap-3">
          <h3 className="font-heading text-lg font-medium text-foreground">{block.title}</h3>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{block.text}</p>
          {block.figure && <Figure figure={block.figure} />}
        </div>
      );
    case 'stats':
      return (
        <dl className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-3">
          {block.items.map((st) => (
            <div key={st.label} className="flex flex-col gap-1 bg-background p-5">
              <dt className="order-2 text-sm text-muted-foreground">{st.label}</dt>
              <dd className="order-1 font-heading text-4xl tracking-tight text-foreground">{st.value}</dd>
            </div>
          ))}
        </dl>
      );
    case 'steps':
      return (
        <ol className={cn('grid grid-cols-1 gap-4', block.items.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>
          {block.items.map((st, i) => (
            <li key={st.title} className="flex flex-col gap-2 bg-muted p-5">
              <span className="font-mono text-xs text-brand">{String(i + 1).padStart(2, '0')}</span>
              <p className="text-sm font-medium text-foreground">{st.title}</p>
              {st.text && <p className="text-sm leading-relaxed text-muted-foreground">{st.text}</p>}
            </li>
          ))}
        </ol>
      );
    case 'browser':
      return (
        <LiveCarousel slides={block.tabs} aspect={block.aspect} designWidth={block.designWidth} caption={block.caption} />
      );
    case 'collage':
      return <ComponentCollage collage={block.collage} />;
    case 'composite':
      return <CompositeFigure composite={block.composite} />;
    case 'tiles':
      return (
        <div className={cn('grid grid-cols-1 gap-4', block.columns === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>
          {block.items.map((item, i) => (
            <div key={i} className="flex flex-col gap-2.5">
              <CompositeFigure composite={item.composite} />
              {item.title && <p className="text-sm font-medium text-foreground">{item.title}</p>}
              {item.text && <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>}
            </div>
          ))}
        </div>
      );
    case 'timeline':
      return <Timeline items={block.items} scaleLabel={block.scaleLabel} caption={block.caption} />;
    case 'choices':
      return (
        <figure className="flex flex-col gap-2.5">
          <ol className="flex flex-col gap-3">
            {block.items.map((c) => (
              <li
                key={c.key}
                className="grid grid-cols-1 items-start gap-3 p-4 sm:grid-cols-[132px_minmax(0,1fr)] sm:gap-5 sm:p-5"
                style={{ background: block.background ?? 'var(--color-muted)' }}
              >
                <p className="flex items-baseline gap-2.5 sm:flex-col sm:gap-1">
                  <span className="font-heading text-2xl tracking-tight text-foreground">{c.key}</span>
                  <span className="text-sm text-muted-foreground">{c.title}</span>
                </p>
                <img
                  src={c.src}
                  alt={`Option ${c.key}: ${c.title}`}
                  className="w-full rounded-[4px] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_10px_28px_rgba(0,0,0,0.08)]"
                />
              </li>
            ))}
          </ol>
          {block.caption && <figcaption className="text-sm text-muted-foreground">{block.caption}</figcaption>}
        </figure>
      );
    case 'phones':
      return <PhoneRow screens={block.screens} caption={block.caption} />;
    case 'note':
      return (
        <div className="flex flex-col gap-2 border-l-2 border-line-strong bg-muted px-5 py-4">
          {block.title && <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">{block.title}</p>}
          <p className="text-sm leading-relaxed text-muted-foreground">{block.text}</p>
        </div>
      );
    case 'reflections':
      return (
        <div className={cn('grid grid-cols-1 gap-4', block.items.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>
          {block.items.map((r) => (
            <div key={r.title} className="flex flex-col gap-2 bg-muted p-5">
              <p className="text-sm font-medium text-foreground">{r.title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{r.text}</p>
            </div>
          ))}
        </div>
      );
  }
}

/* ------------------------------------------------------------------ */
/* Table of contents with scroll-spy                                   */
/* ------------------------------------------------------------------ */

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

export function CaseStudyToc({ sections, active }: { sections: CsSection[]; active: string }) {
  return (
    <nav aria-label="On this page">
      <ul className="flex flex-col gap-1.5">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              onClick={(e) => {
                // Scroll instead of changing the hash, so it also works inside a hash-routed app.
                const el = document.getElementById(s.id);
                if (!el) return;
                e.preventDefault();
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              aria-current={s.id === active ? 'location' : undefined}
              className={cn(
                'relative text-sm transition-colors',
                s.id === active ? 'text-brand' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {s.id === active && (
                <span
                  aria-hidden
                  className="absolute top-1/2 -left-2.5 size-1 -translate-y-1/2 rounded-full bg-brand"
                />
              )}
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

/** Case study page modelled on rachelchen.tech: breadcrumb, sticky TOC, title + meta, sectioned story. */
export function CaseStudyPage({
  study,
  workHref = '#',
  topBar,
}: {
  study: CaseStudy;
  workHref?: string;
  /** The global nav (SiteNav), rendered above the breadcrumb. */
  topBar?: ReactNode;
}) {
  const ids = study.sections.map((s) => s.id);
  const active = useActiveSection(ids);

  return (
    <div className="min-h-svh overflow-x-clip bg-background text-foreground">
      {topBar}
      <header className={cn('text-sm', topBar ? 'mx-auto w-full max-w-[1100px] px-6 pt-6' : 'px-6 py-5')}>
        <a href={workHref} target="_top" className="text-muted-foreground hover:text-foreground">
          Work
        </a>
        <span className="mx-1.5 text-muted-foreground/60">/</span>
        <span className="text-foreground">{study.project}</span>
      </header>

      <div className="mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-10 px-6 pt-10 pb-28 lg:grid-cols-[180px_minmax(0,720px)] lg:gap-16">
        <aside className="hidden lg:block">
          <div className="sticky top-24 pl-2.5">
            <CaseStudyToc sections={study.sections} active={active} />
          </div>
        </aside>

        <article className="flex min-w-0 flex-col gap-16">
          <header className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              {study.tags && (
                <p className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                  {study.tags.map((t, i) =>
                    i === 0 ? (
                      <span key={t}>{t} ·</span>
                    ) : (
                      <span key={t} className="rounded-sm border border-border px-1.5 py-0.5">
                        {t}
                      </span>
                    ),
                  )}
                </p>
              )}
              <h1 className="font-heading text-3xl leading-tight font-normal tracking-tight sm:text-[40px]">
                {study.title}
              </h1>
              {study.subtitle && <p className="text-lg leading-relaxed text-muted-foreground">{study.subtitle}</p>}
              {study.role && <p className="font-mono text-xs text-muted-foreground">{study.role}</p>}
            </div>
            {study.heroCollage ? (
              <ComponentCollage collage={study.heroCollage} />
            ) : study.heroComposite ? (
              <CompositeFigure composite={study.heroComposite} />
            ) : (
              study.hero && <Figure figure={study.hero} />
            )}
            <dl className="grid grid-cols-2 gap-6 text-sm sm:grid-cols-3">
              {study.meta.map((m) => (
                <div key={m.label}>
                  <dt className="text-muted-foreground">{m.label}</dt>
                  {m.values.map((v) => (
                    <dd key={v} className="mt-1 text-foreground/85">
                      {v}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </header>

          {study.sections.map((section) => (
            <section key={section.id} id={section.id} className="flex scroll-mt-24 flex-col gap-6">
              <p className="text-sm text-muted-foreground">{section.label}</p>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}

import { Fragment, type ReactNode } from 'react';

import { CoverRow, type CoverRowItem } from '@/components/cover-row/cover-row';
import { LogoMark } from '@/components/logos/logo-mark';
import type { LogoEntry } from '@/content/logos';
import { cn } from '@/lib/utils';

import { HairlineFigure, type HairlineName } from './hairline-figure';
import { LineArt } from './line-art';
import { OfferingList } from './offering-list';
import { ScrollSteps } from './scroll-steps';

/**
 * A picture for a card or a step. Decorative.
 * image: a still. line: an icon that draws itself. figure: an isometric figure that answers the pointer.
 */
export type AboutArt =
  | { kind: 'image'; src: string }
  | { kind: 'line'; svg: string }
  | { kind: 'figure'; figure: HairlineName; accent?: boolean };

export type AboutItem = { title: string; text: string; art?: AboutArt; link?: { label: string; href: string } };

export type AboutQuote = { quote: string; name: string; role: string };

/** The sections that can follow the hero. */
export type AboutSectionKey = 'work' | 'design' | 'logos' | 'process' | 'audiences' | 'facts' | 'quotes' | 'personal' | 'closing';

const ABOUT_ORDER: AboutSectionKey[] = ['design', 'logos', 'process', 'audiences', 'facts', 'quotes', 'personal', 'closing'];

export type AboutSummaryProps = {
  /** Top bar: name and role on the left, links on the right. */
  name: string;
  role: string;
  links?: { label: string; href: string }[];
  /** Hero. */
  eyebrow?: string;
  title: string;
  lead: string;
  intro?: string;
  heroArt?: AboutArt;
  /** A photo of Justin for the hero, in a tall round card. Shown in place of `heroArt`. */
  heroPhoto?: { src: string; alt: string; position?: string };
  /** Links under the hero text, as pills. The first is the main one. */
  heroActions?: { label: string; href: string }[];
  /** Project cards in rows of four that grow on hover (the Showcase covers). Shown only when `order` includes 'work'. */
  work?: {
    title: string;
    text?: string;
    items: CoverRowItem[];
    /** A card to keep in place but not draw, while the Showcase stands in for it. */
    hiddenId?: string | null;
    /** Hold the cards at rest, e.g. while the Showcase lies over the page. */
    still?: boolean;
    /** Further links under the row, e.g. case studies that are not among the cards. */
    more?: { label: string; links: { label: string; href: string }[] };
  };
  /** Which sections follow the hero, in order. Default: the About page's. */
  order?: AboutSectionKey[];
  /** "What I design": cards with a picture. */
  design: { title: string; items: AboutItem[] };
  /**
   * How "What I design" is shown. 'cards' (default): a picture, title and text each. 'list': a centred
   * list of large headings, one open at a time with its text and a link to a case study.
   */
  designLayout?: 'cards' | 'list';
  /** Logos, drawn in the text colour. Leave out to hide the row. */
  logos?: { title: string; logos: LogoEntry[] };
  /** "How I work": numbered steps with a picture. */
  process: { title: string; steps: AboutItem[] };
  /**
   * How the steps are told. 'list' (default): one under another. 'scroll': the section pins while
   * the pictures stack and the step headings light up one at a time (wide screens; a list on phones).
   */
  processLayout?: 'list' | 'scroll';
  /** "Who I work with": short columns, no pictures. */
  audiences: { title: string; items: { title: string; text: string }[] };
  /** One large figure (or, with no figure, a short line in heading size) with a few plain facts beside it. */
  facts?: { figure?: string; label: string; points: string[] };
  /** Feedback from people Justin has worked with. Leave out until there is real text to show. */
  quotes?: { title: string; items: AboutQuote[] };
  /** A short personal note. */
  personal?: { title: string; text: string };
  /** Closing panel. */
  closing: { title: string; text: string; actions: { label: string; href: string }[] };
  /** One line at the foot of the page. */
  footer?: string;
  className?: string;
};

/* Type scale from the Type Hierarchy draft: sizes follow the window, 18px body at 1440. */
const LABEL = 'text-[clamp(12px,1vw,14.4px)] leading-none font-semibold tracking-normal uppercase text-muted-foreground';
const H1 = 'font-heading text-[clamp(44px,5.625vw,81px)] leading-none font-medium tracking-[-0.01em] text-balance';
const H2 = 'font-heading text-[clamp(36px,5vw,72px)] leading-none font-medium tracking-[-0.02em] text-balance';
const H3 = 'font-heading text-[clamp(24px,2.5vw,36px)] leading-[1.05] font-medium tracking-[-0.02em]';
const LEAD = 'text-[clamp(20px,1.75vw,25.2px)] leading-[1.25] tracking-[-0.015em]';
const BODY_LARGE = 'text-[clamp(17px,1.6vw,23px)] leading-[1.3] tracking-[0.01em]';
const BODY = 'text-[clamp(16px,1.25vw,18px)] leading-[1.45]';

const CONTAINER = 'mx-auto w-full max-w-[1600px] px-[clamp(20px,5vw,80px)]';
const SECTION = 'py-[clamp(56px,8vw,128px)]';
/* A hairline above a section, kept inside the page margins. */
const DIVIDER = 'relative before:absolute before:inset-x-[clamp(20px,5vw,80px)] before:top-0 before:h-px before:bg-border';

/** A picture filling whatever box it is put in. `play` (when given) says whether it may move by itself. */
function ArtFill({ art, play }: { art?: AboutArt; play?: boolean }) {
  if (!art) return null;
  if (art.kind === 'image') return <img src={art.src} alt="" loading="lazy" decoding="async" className="size-full object-cover" />;
  if (art.kind === 'line') return <LineArt svg={art.svg} play={play} className="[--line-art-surface:var(--card)]" />;
  return (
    // Figures are 5:4: fit the height and centre, so nothing is cropped.
    <div className="flex size-full items-center justify-center p-[3%]">
      <HairlineFigure figure={art.figure} accent={art.accent} play={play ?? true} className="h-full w-auto" />
    </div>
  );
}

function Art({ art, className }: { art?: AboutArt; className?: string }) {
  if (!art) return null;
  return (
    <div className={cn('aspect-[1024/688] overflow-hidden rounded-[clamp(18px,2.2vw,32px)] bg-muted', className)}>
      <ArtFill art={art} />
    </div>
  );
}

/** A link drawn as a pill. `main` fills it. */
const pill = (main: boolean) =>
  cn(
    'inline-flex h-[clamp(44px,3.6vw,56px)] items-center rounded-full border px-[clamp(20px,2vw,32px)] text-[clamp(15px,1.25vw,18px)] font-medium outline-offset-4 transition-colors',
    main ? 'border-foreground bg-foreground text-background hover:bg-foreground/85' : 'border-foreground/25 hover:border-foreground',
  );

function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className={H2}>
      {children}
    </h2>
  );
}

/**
 * About as a design summary: what Justin designs, how he works and who he works with, with one
 * abstract picture per idea. Layout reference: a design studio's service page (cuberto.com, looked
 * at Dec 2 2026). Nothing of theirs is used.
 */
export function AboutSummary({
  name,
  role,
  links = [],
  eyebrow,
  title,
  lead,
  intro,
  heroArt,
  heroPhoto,
  heroActions = [],
  work,
  order = ABOUT_ORDER,
  design,
  designLayout = 'cards',
  logos,
  process,
  processLayout = 'list',
  audiences,
  facts,
  quotes,
  personal,
  closing,
  footer,
  className,
}: AboutSummaryProps) {
  /** Every section after the hero, by name, so a page can choose which to show and in what order. */
  const blocks: Record<AboutSectionKey, ReactNode> = {
    work: work && work.items.length > 0 && (
        <section aria-labelledby="about-work" className={cn(SECTION, DIVIDER)}>
          <div className={CONTAINER}>
            <SectionHeading id="about-work">{work.title}</SectionHeading>
            {work.text && <p className={cn(BODY_LARGE, 'mt-5 max-w-[46ch] text-muted-foreground')}>{work.text}</p>}
            <CoverRow label={work.title} items={work.items} hiddenId={work.hiddenId} still={work.still} className="mt-[clamp(32px,5vw,72px)]" />
            {work.more && work.more.links.length > 0 && (
              <div className="mt-[clamp(28px,3.5vw,48px)] flex flex-wrap items-center gap-x-6 gap-y-4">
                <h3 className={LABEL}>{work.more.label}</h3>
                <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
                  {work.more.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className={pill(false)}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      ),
    design:
      designLayout === 'list' ? (
        <section aria-labelledby="about-design" className={cn(CONTAINER, SECTION, DIVIDER)}>
          <OfferingList title={design.title} titleId="about-design" items={design.items} />
        </section>
      ) : (
        <section aria-labelledby="about-design" className={cn(CONTAINER, SECTION, DIVIDER)}>
          <SectionHeading id="about-design">{design.title}</SectionHeading>
          <div className="mt-[clamp(32px,5vw,72px)] grid gap-x-[clamp(20px,2.5vw,40px)] gap-y-[clamp(40px,5vw,72px)] sm:grid-cols-2">
            {design.items.map((item) => (
              <article key={item.title}>
                <Art art={item.art} />
                <h3 className={cn(H3, 'mt-[clamp(18px,2vw,28px)]')}>{item.title}</h3>
                <p className={cn(BODY, 'mt-3 max-w-[44ch] text-muted-foreground')}>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      ),
    logos: logos && logos.logos.length > 0 && (
          <section aria-labelledby="about-logos" className={cn(CONTAINER, DIVIDER, 'py-[clamp(40px,5vw,72px)]')}>
            <h2 id="about-logos" className={LABEL}>
              {logos.title}
            </h2>
            <ul className="m-0 mt-[clamp(28px,3.5vw,48px)] grid list-none grid-cols-2 gap-x-[clamp(24px,4vw,64px)] gap-y-[clamp(28px,3.5vw,48px)] p-0 sm:grid-cols-3 lg:grid-cols-6">
              {logos.logos.map((logo) => (
                <li key={logo.id} className="flex items-center justify-center text-foreground/70">
                  <LogoMark id={logo.id} name={logo.name} className="h-[clamp(22px,2.2vw,32px)] max-w-[160px]" style={{ scale: logo.scale }} />
                </li>
              ))}
            </ul>
          </section>
        ),
    process: processLayout === 'scroll' ? (
          <section aria-labelledby="about-process" className={DIVIDER}>
            <ScrollSteps
              label={process.title}
              labelId="about-process"
              steps={process.steps}
              renderArt={(i, active) => <ArtFill art={process.steps[i].art} play={active} />}
              className={CONTAINER}
            />
          </section>
        ) : (
          <section aria-labelledby="about-process" className={cn(CONTAINER, SECTION, DIVIDER)}>
            <SectionHeading id="about-process">{process.title}</SectionHeading>
            <ol className="m-0 mt-[clamp(32px,5vw,72px)] list-none p-0">
              {process.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="grid items-center gap-x-[clamp(24px,4vw,64px)] gap-y-6 border-t border-border py-[clamp(28px,4vw,56px)] md:grid-cols-12"
                >
                  <Art art={step.art} className="md:col-span-5" />
                  <div className="md:col-span-6 md:col-start-7">
                    <p aria-hidden="true" className={LABEL}>
                      {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className={cn(H3, 'mt-4')}>{step.title}</h3>
                    <p className={cn(BODY_LARGE, 'mt-4 max-w-[40ch] text-muted-foreground')}>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ),
    audiences: (
        <section aria-labelledby="about-audiences" className={cn(CONTAINER, SECTION, DIVIDER)}>
          <SectionHeading id="about-audiences">{audiences.title}</SectionHeading>
          <div className="mt-[clamp(32px,5vw,72px)] grid gap-x-[clamp(24px,4vw,64px)] gap-y-10 md:grid-cols-3">
            {audiences.items.map((item) => (
              <article key={item.title} className="border-t border-foreground pt-5">
                <h3 className={H3}>{item.title}</h3>
                <p className={cn(BODY, 'mt-4 max-w-[36ch] text-muted-foreground')}>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
    ),
    facts: facts && (
          <section aria-label={facts.figure ? `${facts.figure} ${facts.label}` : facts.label} className={cn(CONTAINER, SECTION, DIVIDER)}>
            <div className="grid items-end gap-x-[clamp(24px,4vw,64px)] gap-y-10 md:grid-cols-12">
              {facts.figure ? (
                <p className="m-0 md:col-span-6">
                  <span className="block font-heading text-[clamp(88px,11vw,180px)] leading-[0.9] font-light tracking-[-0.05em]">
                    {facts.figure}
                  </span>
                  <span className={cn(LEAD, 'mt-3 block')}>{facts.label}</span>
                </p>
              ) : (
                <p className="m-0 max-w-[14ch] font-heading text-[clamp(40px,4.5vw,72px)] leading-[1.02] font-light tracking-[-0.03em] text-balance md:col-span-6">
                  {facts.label}
                </p>
              )}
              <ul className="m-0 list-none p-0 md:col-span-6">
                {facts.points.map((point) => (
                  <li key={point} className={cn(BODY_LARGE, 'border-t border-border py-4 last:border-b')}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ),
    quotes: quotes && quotes.items.length > 0 && (
          <section aria-labelledby="about-quotes" className={cn(CONTAINER, SECTION, DIVIDER)}>
            <SectionHeading id="about-quotes">{quotes.title}</SectionHeading>
            <div className="mt-[clamp(32px,5vw,72px)] grid gap-[clamp(16px,2vw,32px)] md:grid-cols-3">
              {quotes.items.map((item) => (
                <figure key={`${item.name}-${item.role}`} className="m-0 flex flex-col justify-between gap-10 rounded-[clamp(18px,2.2vw,32px)] bg-muted p-[clamp(20px,2.5vw,40px)]">
                  <blockquote className={cn(BODY_LARGE, 'm-0')}>{item.quote}</blockquote>
                  <figcaption className={BODY}>
                    <span className="block font-medium">{item.name}</span>
                    <span className="block text-muted-foreground">{item.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ),
    personal: personal && (
          <section aria-labelledby="about-personal" className={cn(CONTAINER, SECTION, DIVIDER)}>
            <div className="grid gap-x-[clamp(24px,4vw,64px)] gap-y-6 md:grid-cols-12">
              <h2 id="about-personal" className={cn(LABEL, 'md:col-span-4 md:pt-2')}>
                {personal.title}
              </h2>
              <p className={cn(LEAD, 'm-0 max-w-[40ch] md:col-span-8')}>{personal.text}</p>
            </div>
          </section>
        ),
    closing: (
        <section aria-labelledby="about-closing" className={cn(CONTAINER, 'pb-[clamp(40px,6vw,96px)]')}>
          <div className="rounded-[clamp(24px,3vw,48px)] bg-muted px-[clamp(24px,5vw,80px)] py-[clamp(40px,7vw,112px)]">
            <SectionHeading id="about-closing">{closing.title}</SectionHeading>
            <p className={cn(BODY_LARGE, 'mt-[clamp(20px,2.5vw,36px)] max-w-[40ch] text-muted-foreground')}>{closing.text}</p>
            <ul className="m-0 mt-[clamp(28px,3.5vw,48px)] flex list-none flex-wrap gap-3 p-0">
              {closing.actions.map((action, i) => (
                <li key={action.href}>
                  <a
                    href={action.href}
                    className={pill(i === 0)}
                  >
                    {action.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
    ),
  };

  return (
    <div className={cn('min-h-svh bg-background font-sans text-foreground', className)}>
      <header className={cn(CONTAINER, 'flex items-center justify-between gap-6 py-6 text-[clamp(14px,1.25vw,18px)]')}>
        <p className="m-0 font-medium">
          {name}
          <span className="font-normal text-muted-foreground">, {role}</span>
        </p>
        {links.length > 0 && (
          <nav aria-label="Site">
            <ul className="m-0 flex list-none items-center gap-[clamp(16px,2vw,32px)] p-0">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="rounded-sm underline-offset-4 outline-offset-4 hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main>
        <section aria-labelledby="about-title" className={cn(CONTAINER, 'pt-[clamp(40px,7vw,112px)] pb-[clamp(56px,8vw,128px)]')}>
          <div className="grid items-end gap-x-[clamp(24px,4vw,64px)] gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {eyebrow && <p className={LABEL}>{eyebrow}</p>}
              <h1 id="about-title" className={cn(H1, eyebrow && 'mt-[clamp(20px,2.5vw,36px)]')}>
                {title}
              </h1>
              <p className={cn(LEAD, 'mt-[clamp(24px,3vw,44px)] max-w-[26ch] font-medium')}>{lead}</p>
              {intro && <p className={cn(BODY_LARGE, 'mt-5 max-w-[46ch] text-muted-foreground')}>{intro}</p>}
              {heroActions.length > 0 && (
                <ul className="m-0 mt-[clamp(28px,3.5vw,48px)] flex list-none flex-wrap gap-3 p-0">
                  {heroActions.map((action, i) => (
                    <li key={action.href}>
                      <a href={action.href} className={pill(i === 0)}>
                        {action.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {heroPhoto ? (
              <div className="lg:col-span-5">
                <img
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  decoding="async"
                  className="ml-auto block aspect-[4/5] w-full max-w-[min(100%,58svh)] rounded-[clamp(28px,3.4vw,52px)] bg-muted object-cover"
                  style={{ objectPosition: heroPhoto.position ?? '50% 50%' }}
                />
              </div>
            ) : (
              <Art art={heroArt} className="lg:col-span-5" />
            )}
          </div>
        </section>

        {order.map((key) => (
          <Fragment key={key}>{blocks[key]}</Fragment>
        ))}
      </main>
      {footer && (
        <footer className={cn(CONTAINER, 'pb-[clamp(32px,4vw,64px)]')}>
          <p className={cn(BODY, 'm-0 max-w-[46ch] text-muted-foreground')}>{footer}</p>
        </footer>
      )}
    </div>
  );
}

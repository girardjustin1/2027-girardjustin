import { useLayoutEffect, useMemo, useRef, useState, type ComponentType } from 'react';

import { HairlineFigure, type HairlineName } from '@/components/about-summary/hairline-figure';
import { AppDock } from '@/components/app-dock/app-dock';
import { CoverRow, type CoverRowItem } from '@/components/cover-row/cover-row';
import type { LogoEntry } from '@/content/logos';
import { cn } from '@/lib/utils';

import { BookingFooter, type BookingFooterProps } from './booking-footer';
import { FaqList, type Faq } from './faq-list';
import { LandingHeader, type LandingHeaderProps } from './landing-header';
import { LandingNav, type LandingNavProps } from './landing-nav';
import { useLandingSection, type LandingSection } from './landing-sections';
import { LogoGrid } from './logo-grid';
import { PillButton } from './pill-button';
import { QuotePile, type Quote } from './quote-pile';
import { ServiceCards, type ServiceCard } from './service-cards';
import { StepCards, type StepCard } from './step-cards';
import { BODY_LARGE, CONTAINER, H2, LABEL, SECTION } from './tokens';
import { WhyGrid, type WhyCard } from './why-grid';

export type LandingPageProps = {
  /**
   * The bar fixed to the top of the window: initials that open into the name, and the page's links.
   * With it, the header leaves out its own row of name and links. Leave out for the header's row.
   */
  nav?: LandingNavProps;
  /**
   * The bar is drawn by whoever holds the page, outside it (the app does, because its smooth
   * scrolling moves the page with a transform, and nothing fixed can live inside that). The page
   * then only keeps the bar's room.
   */
  navOutside?: boolean;
  header: LandingHeaderProps;
  /** Project cards in rows of four. `hiddenId` and `still` are for the Showcase when it lies over the page. */
  work: {
    title: string;
    text?: string;
    items: CoverRowItem[];
    hiddenId?: string | null;
    still?: boolean;
    /** A card to show grown the first time the row comes into view (see CoverRow). */
    grownOnArrival?: number;
    /** How many cards sit in one row on a wide screen. Default 4. */
    perRow?: number;
    /** Words for the small button beside the name on the grown card, e.g. "View Project" (see CoverRow). */
    action?: string;
    /**
     * Tabs above the cards that narrow them to one kind of work. Each names a tag carried by the
     * items (`tags`); a tab with no tag shows every project. Leave out for no tabs.
     */
    filters?: { label: string; tag?: string }[];
    more?: { label: string; links: { label: string; href: string }[] };
  };
  /**
   * "How I work": cards that open dark as they scroll in, each with an isometric figure. Leave out to
   * hide the section (the landing page does, since Dec 3 2026; the cards live on in Storybook).
   */
  steps?: { title: string; intro?: string; items: (StepCard & { figure?: HairlineName })[] };
  logos: { title: string; logos: LogoEntry[] };
  /** "What I do": a dark sheet of cards two across, each with a heading, a sentence or two and a picture. */
  design: {
    title: string;
    intro?: string;
    label?: string;
    statement?: string;
    items: (ServiceCard & { figure?: HairlineName })[];
    /** A picture for each card, in card order. Where one is given it takes the place of the card's `figure`. */
    art?: ComponentType<{ className?: string }>[];
    /** A heading for the dock of apps Justin works in, at the foot of the sheet. Leave out for no dock. */
    tools?: { title: string };
  };
  why: { label: string; text: string; cards: WhyCard[] };
  /** Client quotes. Leave out to hide the section. */
  quotes?: { title: string; quotes: Quote[]; placeholder?: boolean };
  faq?: { title: string; intro?: string; items: Faq[]; openOnArrival?: number };
  booking: Omit<BookingFooterProps, 'titleId' | 'className'>;
  /**
   * Called as the page scrolls, each time another section comes into view (`null`: the header, above
   * the first). For keeping an address in step with the page; see `LANDING_SECTIONS` for the names.
   */
  onSection?: ((section: LandingSection | null) => void) | null;
  className?: string;
};

/** How many icons wide the dock is at rest, its gaps and edge counted (measured: ten icons make about eleven). */
const DOCK_ICONS_WIDE = 11.1;
/** Below this width (the dock's box, in px) the dock is on a phone: a tap grows an icon more. */
const PHONE_DOCK_WIDTH = 520;

/**
 * The tools Justin works in, as the dock on his own Mac, closing the "What I do" sheet. At rest it
 * takes four fifths of the width and stays still; under a pointer the icons near it grow, as on a
 * Mac, and the one it is on shows its name. (Until Dec 3 2026 a swell ran along it with the scroll;
 * Justin took that out.) It is a section of its own, so it has an address (`tools`).
 */
function ToolsDock({ title }: { title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setWidth(el.clientWidth);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  // At rest the dock takes four fifths of the width: the icon's size comes from that. (With its
  // gaps and its edge, the dock at rest is about DOCK_ICONS_WIDE icons wide.)
  const base = Math.round(Math.min(120, Math.max(24, (width * 0.8) / DOCK_ICONS_WIDE)));
  // Under the pointer an icon grows by half again, which keeps the dock inside the page at its widest.
  // On a phone a tap grows it two and a half times, and its neighbours swell with it (Justin, Dec 4 2026,
  // from samples on his phone: "C2 · Wider"): a 1.5x tap was hard to see at phone size.
  const phone = width > 0 && width < PHONE_DOCK_WIDTH;
  const swollen = Math.round(base * (phone ? 2.5 : 1.5));
  const reach = base * (phone ? 3.2 : 2.4);
  return (
    <section aria-labelledby="about-tools" className="mt-[clamp(64px,9vw,144px)] text-center">
      <h3 id="about-tools" className="m-0 font-heading text-[clamp(22px,2.4vw,36px)] leading-none font-medium tracking-[-0.02em] text-foreground/80">
        {title}
      </h3>
      {/* The room above the dock is for an icon at its largest and its name. */}
      <div ref={box} role="group" aria-labelledby="about-tools" className="relative mx-auto mt-2" style={{ height: swollen + Math.max(56, base * 0.9) }}>
        {width > 0 && (
          // Still until a pointer is on it: then the icons under the pointer grow, and the one it is on shows its name.
          <AppDock theme="dark" position="bottom" baseItemSize={base} magnification={swollen} distance={reach} running={false} linkOut={false} labelSize={Math.round(Math.max(13, base * 0.2))} />
        )}
      </div>
    </section>
  );
}

/**
 * The landing page, in this order: a header with a headline as wide as the page; "What I do" as a
 * dark sheet of cards; project cards ("Selected work"); reasons to work with Justin; logos in cards
 * that grow into a grid; and a dark close with questions and answers and a booking calendar. Two
 * sections are optional and off the page for now: "How I work" (cards that turn dark, after the
 * work) and client quotes (after the logos).
 * Layout references Justin picked on Dec 3 2026: klarna.com/us (project cards), cuberto.com (step
 * cards, reasons, quotes, FAQ, dark close), outcrowd.io (logos, "What I do", the foot) and a
 * designer's portfolio header. Nothing of theirs is used.
 * Each section has a name for an address (`LANDING_SECTIONS`: what-i-do, tools, work, process, why,
 * clients, quotes, faq, contact): `landingSectionElement` finds one to scroll to, `onSection` reports the one in view.
 */
export function LandingPage({ nav, navOutside = false, header, work, steps, logos, design, why, quotes, faq, booking, onSection, className }: LandingPageProps) {
  const root = useRef<HTMLDivElement>(null);
  useLandingSection(root, onSection);

  // The work tabs: the one picked, and the cards it leaves. The row fades out, changes, and fades in.
  const [picked, setPicked] = useState(0);
  const [shown, setShown] = useState(0);
  const swapping = picked !== shown;
  const swap = useRef(0);
  const pick = (i: number) => {
    if (i === picked) return;
    setPicked(i);
    window.clearTimeout(swap.current);
    swap.current = window.setTimeout(() => setShown(i), 200);
  };
  const shownTag = work.filters?.[shown]?.tag;
  const shownItems = useMemo(() => (shownTag ? work.items.filter((item) => item.tags?.includes(shownTag)) : work.items), [work.items, shownTag]);
  return (
    <div ref={root} className={cn('min-h-svh bg-background font-sans text-foreground', className)}>
      {nav && !navOutside ? <LandingNav {...nav} /> : null}
      <LandingHeader {...header} bar={header.bar ?? !nav} />

      <main>
        {/* The work, straight under the hero on a dark sheet (Justin, Dec 14 2026: "right under the hero is good, lets use
            the black section ... keep the alternating contrasts"). From here down the sections alternate: dark work, light
            Why Justin, dark What I do, light logos, then the dark close. */}
        <section aria-labelledby="about-work" className={cn(SECTION, 'dark mx-[clamp(6px,0.8vw,14px)] rounded-[clamp(32px,5vw,72px)] bg-background py-[clamp(72px,10vw,176px)] text-foreground')}>
          <div className={CONTAINER}>
            <div className="text-center">
              <h2 id="about-work" className={H2}>
                {work.title}
              </h2>
              {work.text && <p className={cn(BODY_LARGE, 'mx-auto mt-5 max-w-[46ch] text-balance text-muted-foreground')}>{work.text}</p>}
            </div>
            {work.filters && work.filters.length > 1 && (
              <ul aria-label="Show projects" className="m-0 mt-[clamp(28px,3.6vw,56px)] flex list-none flex-wrap justify-center gap-x-[clamp(20px,3.4vw,56px)] gap-y-3 p-0">
                {work.filters.map((filter, i) => (
                  <li key={filter.label}>
                    <button
                      type="button"
                      aria-pressed={i === picked}
                      onClick={() => pick(i)}
                      className={cn(
                        'cursor-pointer border-b pb-1.5 text-[clamp(17px,1.55vw,24px)] outline-offset-4 transition-colors duration-300',
                        i === picked ? 'border-foreground text-foreground' : 'border-transparent text-foreground/55 hover:text-foreground',
                      )}
                    >
                      {filter.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {/* The cards step aside for a moment while the row changes to the kind picked. */}
            <div className={cn('transition-opacity duration-200 ease-out motion-reduce:transition-none', swapping && 'opacity-0')}>
              <CoverRow
                label={work.title}
                items={shownItems}
                perRow={work.perRow}
                action={work.action}
                hiddenId={work.hiddenId}
                still={work.still}
                grownOnArrival={work.grownOnArrival}
                className={work.filters && work.filters.length > 1 ? 'mt-[clamp(24px,3.4vw,52px)]' : 'mt-[clamp(32px,5vw,72px)]'}
              />
            </div>
            {work.more && work.more.links.length > 0 && (
              <div className="mt-[clamp(28px,3.5vw,48px)] flex flex-wrap items-center gap-x-6 gap-y-4">
                <h3 className={LABEL}>{work.more.label}</h3>
                <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
                  {work.more.links.map((link) => (
                    <li key={link.href}>
                      <PillButton href={link.href}>{link.label}</PillButton>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {steps && steps.items.length > 0 && (
          <StepCards
            title={steps.title}
            titleId="about-process"
            intro={steps.intro}
            steps={steps.items}
            renderArt={(i, open) => {
              const figure = steps.items[i].figure;
              return figure ? <HairlineFigure figure={figure} play={open} accent tone="bright" className="h-full w-auto" /> : null;
            }}
          />
        )}

        <WhyGrid label={why.label} labelId="about-why" text={why.text} cards={why.cards} />

        <ServiceCards
          title={design.title}
          titleId="about-design"
          intro={design.intro}
          label={design.label}
          statement={design.statement}
          items={design.items}
          // Phones only (Justin, Dec 13 2026: "This would just be for mobile"): one large drawing above a
          // row of cards to swipe, changing to the card in the middle. Two across, the cards are as before.
          carouselOnPhone={!!design.art}
          renderArt={(i, where) => {
            const Art = design.art?.[i];
            // Wide or tall, a picture keeps inside the same middle part of its card, so none looms over the others.
            if (Art) return <Art className={cn('h-auto max-h-full w-auto', where === 'carousel' ? 'max-w-[88%] text-white/85' : 'max-w-[62%] text-white/80')} />;
            const figure = design.items[i].figure;
            return figure ? <HairlineFigure figure={figure} accent tone="bright" className="h-full w-auto max-w-full" /> : null;
          }}
        >
          {design.tools && <ToolsDock title={design.tools.title} />}
        </ServiceCards>

        <LogoGrid title={logos.title} titleId="about-logos" logos={logos.logos} />

        {quotes && quotes.quotes.length > 0 && <QuotePile title={quotes.title} titleId="about-quotes" quotes={quotes.quotes} placeholder={quotes.placeholder} />}
      </main>

      {/* The dark close: its top corners are round, so the light page reads as a sheet lying over it. */}
      <div className="dark rounded-t-[clamp(32px,5vw,72px)] bg-background text-foreground">
        {faq && faq.items.length > 0 && <FaqList title={faq.title} titleId="about-faq" intro={faq.intro} items={faq.items} openOnArrival={faq.openOnArrival} />}
        <BookingFooter {...booking} titleId="about-booking" />
      </div>
    </div>
  );
}

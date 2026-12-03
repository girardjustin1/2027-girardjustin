import { useRef, type ComponentType } from 'react';

import { HairlineFigure, type HairlineName } from '@/components/about-summary/hairline-figure';
import { AppDock } from '@/components/app-dock/app-dock';
import { CoverRow, type CoverRowItem } from '@/components/cover-row/cover-row';
import type { LogoEntry } from '@/content/logos';
import { cn } from '@/lib/utils';

import { BookingFooter, type BookingFooterProps } from './booking-footer';
import { FaqList, type Faq } from './faq-list';
import { LandingHeader, type LandingHeaderProps } from './landing-header';
import { useLandingSection, type LandingSection } from './landing-sections';
import { LogoGrid } from './logo-grid';
import { QuotePile, type Quote } from './quote-pile';
import { ServiceCards, type ServiceCard } from './service-cards';
import { StepCards, type StepCard } from './step-cards';
import { BODY_LARGE, CONTAINER, H2, LABEL, SECTION, pill } from './tokens';
import { WhyGrid, type WhyCard } from './why-grid';

export type LandingPageProps = {
  header: LandingHeaderProps;
  /** Project cards in rows of four. `hiddenId` and `still` are for the Showcase when it lies over the page. */
  work: {
    title: string;
    text?: string;
    items: CoverRowItem[];
    hiddenId?: string | null;
    still?: boolean;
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
  faq?: { title: string; intro?: string; items: Faq[] };
  booking: Omit<BookingFooterProps, 'titleId' | 'className'>;
  /**
   * Called as the page scrolls, each time another section comes into view (`null`: the header, above
   * the first). For keeping an address in step with the page; see `LANDING_SECTIONS` for the names.
   */
  onSection?: ((section: LandingSection | null) => void) | null;
  className?: string;
};

/**
 * The landing page, in this order: a header with a headline as wide as the page; "What I do" as a
 * dark sheet of cards; project cards ("Selected work"); reasons to work with Justin; logos in cards
 * that grow into a grid; and a dark close with questions and answers and a booking calendar. Two
 * sections are optional and off the page for now: "How I work" (cards that turn dark, after the
 * work) and client quotes (after the logos).
 * Layout references Justin picked on Dec 3 2026: klarna.com/us (project cards), cuberto.com (step
 * cards, reasons, quotes, FAQ, dark close), outcrowd.io (logos, "What I do", the foot) and a
 * designer's portfolio header. Nothing of theirs is used.
 * Each section has a name for an address (`LANDING_SECTIONS`: what-i-do, work, process, why, clients,
 * quotes, faq, contact): `landingSectionElement` finds one to scroll to, `onSection` reports the one in view.
 */
export function LandingPage({ header, work, steps, logos, design, why, quotes, faq, booking, onSection, className }: LandingPageProps) {
  const root = useRef<HTMLDivElement>(null);
  useLandingSection(root, onSection);
  return (
    <div ref={root} className={cn('min-h-svh bg-background font-sans text-foreground', className)}>
      <LandingHeader {...header} />

      <main>
        <ServiceCards
          title={design.title}
          titleId="about-design"
          intro={design.intro}
          label={design.label}
          statement={design.statement}
          items={design.items}
          renderArt={(i) => {
            const Art = design.art?.[i];
            // Wide or tall, a picture keeps inside the same middle part of its card, so none looms over the others.
            if (Art) return <Art className="h-auto max-h-full w-auto max-w-[62%] text-white/80" />;
            const figure = design.items[i].figure;
            return figure ? <HairlineFigure figure={figure} accent tone="bright" className="h-full w-auto max-w-full" /> : null;
          }}
        >
          {design.tools && (
            // The tools he works in, as the dock on his own Mac: an icon grows under the pointer and shows its name.
            <div className="mt-[clamp(64px,9vw,144px)] text-center">
              <h3 id="about-tools" className={cn(LABEL, 'text-foreground/60')}>
                {design.tools.title}
              </h3>
              {/* Large, and it swells a great deal under the pointer: the room above it is for the icon at its largest and its name. */}
              <div role="group" aria-labelledby="about-tools" className="relative mx-auto mt-2 h-[264px] max-w-[1180px] max-lg:[zoom:0.7] max-sm:[zoom:0.38]">
                <AppDock theme="dark" position="bottom" baseItemSize={76} magnification={176} distance={300} running={false} linkOut />
              </div>
            </div>
          )}
        </ServiceCards>

        <section aria-labelledby="about-work" className={SECTION}>
          <div className={CONTAINER}>
            <div className="border-t border-foreground pt-[clamp(24px,3vw,48px)]">
              <h2 id="about-work" className={H2}>
                {work.title}
              </h2>
              {work.text && <p className={cn(BODY_LARGE, 'mt-5 max-w-[46ch] text-muted-foreground')}>{work.text}</p>}
            </div>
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

        <LogoGrid title={logos.title} titleId="about-logos" logos={logos.logos} />

        {quotes && quotes.quotes.length > 0 && <QuotePile title={quotes.title} titleId="about-quotes" quotes={quotes.quotes} placeholder={quotes.placeholder} />}
      </main>

      {/* The dark close: its top corners are round, so the light page reads as a sheet lying over it. */}
      <div className="dark rounded-t-[clamp(32px,5vw,72px)] bg-background text-foreground">
        {faq && faq.items.length > 0 && <FaqList title={faq.title} titleId="about-faq" intro={faq.intro} items={faq.items} />}
        <BookingFooter {...booking} titleId="about-booking" />
      </div>
    </div>
  );
}

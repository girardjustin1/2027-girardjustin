import { useRef } from 'react';

import { HairlineFigure, type HairlineName } from '@/components/about-summary/hairline-figure';
import { OfferingList, type OfferingItem } from '@/components/about-summary/offering-list';
import { CoverRow, type CoverRowItem } from '@/components/cover-row/cover-row';
import type { LogoEntry } from '@/content/logos';
import { cn } from '@/lib/utils';

import { BookingFooter, type BookingFooterProps } from './booking-footer';
import { FaqList, type Faq } from './faq-list';
import { LandingHeader, type LandingHeaderProps } from './landing-header';
import { useLandingSection, type LandingSection } from './landing-sections';
import { LogoGrid } from './logo-grid';
import { QuotePile, type Quote } from './quote-pile';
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
  /** "How I work": cards that open dark as they scroll in, each with an isometric figure. */
  steps: { title: string; intro?: string; items: (StepCard & { figure?: HairlineName })[] };
  logos: { title: string; logos: LogoEntry[] };
  /** "What I do": a centred list where the heading at the middle of the window is picked out and open. */
  design: { title: string; items: OfferingItem[] };
  why: { label: string; text: string; cards: WhyCard[] };
  /** Client quotes. Leave out to hide the section. */
  quotes?: { title: string; quotes: Quote[]; placeholder?: boolean };
  faq?: { title: string; items: Faq[] };
  booking: Omit<BookingFooterProps, 'titleId' | 'className'>;
  /**
   * Called as the page scrolls, each time another section comes into view (`null`: the header, above
   * the first). For keeping an address in step with the page; see `LANDING_SECTIONS` for the names.
   */
  onSection?: ((section: LandingSection | null) => void) | null;
  className?: string;
};

/**
 * The landing page. A header with a headline as wide as the page; project cards; "How I work" as
 * cards that turn dark; logos in cards that grow into a grid; "What I do"; reasons to work with Justin; client
 * quotes; and a dark close with questions and answers and a booking calendar.
 * Layout references Justin picked on Dec 3 2026: klarna.com/us (project cards, design list),
 * cuberto.com (step cards, logos, reasons, quotes, FAQ, dark close) and a designer's portfolio
 * header. Nothing of theirs is used.
 * Each section has a name for an address (`LANDING_SECTIONS`: work, process, clients, what-i-do, why,
 * quotes, faq, contact): `landingSectionElement` finds one to scroll to, `onSection` reports the one in view.
 */
export function LandingPage({ header, work, steps, logos, design, why, quotes, faq, booking, onSection, className }: LandingPageProps) {
  const root = useRef<HTMLDivElement>(null);
  useLandingSection(root, onSection);
  return (
    <div ref={root} className={cn('min-h-svh bg-background font-sans text-foreground', className)}>
      <LandingHeader {...header} />

      <main>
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

        <LogoGrid title={logos.title} titleId="about-logos" logos={logos.logos} />

        <section aria-labelledby="about-design" className={cn(CONTAINER, SECTION)}>
          <OfferingList title={design.title} titleId="about-design" items={design.items} />
        </section>

        <WhyGrid label={why.label} labelId="about-why" text={why.text} cards={why.cards} />

        {quotes && quotes.quotes.length > 0 && <QuotePile title={quotes.title} titleId="about-quotes" quotes={quotes.quotes} placeholder={quotes.placeholder} />}
      </main>

      {/* The dark close: its top corners are round, so the light page reads as a sheet lying over it. */}
      <div className="dark rounded-t-[clamp(32px,5vw,72px)] bg-background text-foreground">
        {faq && faq.items.length > 0 && <FaqList title={faq.title} titleId="about-faq" items={faq.items} />}
        <BookingFooter {...booking} titleId="about-booking" />
      </div>
    </div>
  );
}

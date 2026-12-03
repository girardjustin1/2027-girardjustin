import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type ReactNode, type SVGProps } from 'react';

import { LogoMark } from '@/components/logos/logo-mark';

import { cn } from '@/lib/utils';

import { useAboutSection, type AboutSection } from './about-sections';
import { BookingFooter, type BookingFooterProps } from './booking-footer';
import { ExperienceTimeline, type ExperienceRole } from './experience-timeline';
import { LandingNav, type LandingNavProps } from './landing-nav';
import { PhotoFan, type FanPhoto } from './photo-fan';
import { PhotoTable, type TableObject } from './photo-table';
import { PillButton } from './pill-button';
import { BODY, BODY_LARGE, CONTAINER, H2, H3, LABEL, ROUND, SECTION } from './tokens';

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

export type AboutPageProps = {
  /** The bar fixed to the top of the window. Leave out for none. */
  nav?: LandingNavProps;
  /** The bar is drawn outside the page by whoever holds it (see `LandingPage`); the page only keeps its room. */
  navOutside?: boolean;
  /** A headline set very large, and a sentence under it. `mark` is something small above the headline (a row of avatars, say). */
  hero: { title: string; text?: string; mark?: ReactNode };
  /** Photos under the headline, as a large fan of prints that can be dragged into another order, with a caption. */
  photos?: FanPhoto[];
  photosCaption?: string;
  /** Small things scattered on the page round the prints, as on a table seen from above (see `PhotoTable`). */
  objects?: TableObject[];
  /** A small label and a paragraph or two. */
  intro: { label: string; paragraphs: string[] };
  /** What he holds to in the work, on a dark sheet: a short list, each with a drawing, a name and a sentence or two. */
  values: { title: string; items: { name: string; text: string; icon?: Icon }[] };
  /** Two blocks side by side, each written to one kind of reader. */
  readers?: { title: string; text: string; link?: { label: string; href: string } }[];
  /** The work history, from the resume, as a timeline. `download` is the resume as a file, when there is one. */
  experience: {
    title: string;
    text?: string;
    roles: ExperienceRole[];
    skills?: { label: string; items: string[] };
    education?: { label: string; items: { school: string; credential: string; date?: string }[] };
    download?: { label: string; href: string };
  };
  /** Things made on his own time: a card each, with what it is, what it is built with and where to see it. */
  projects?: {
    title: string;
    text?: string;
    /** `logo` is a picture of the project's own logo, shown as it is; `logoId` is one from the site's logo registry, drawn in the text colour. */
    items: { name: string; text: string; stack?: string; logo?: { src: string; alt: string }; logoId?: string; /** The colour a `logoId` mark is drawn in, where the project has one of its own. */ logoColor?: string; links: { label: string; href: string }[] }[];
  };
  /** Life outside work: a label and a short paragraph. With `photos`, a fan of them stands beside it. */
  outside?: { title: string; text: string; photos?: FanPhoto[]; caption?: string };
  booking: BookingFooterProps;
  /**
   * Called with the section in view each time it changes as the page scrolls, and `null` above the
   * first (see `ABOUT_SECTIONS`). The prototype puts it in the address bar. `null` turns it off.
   */
  onSection?: ((section: AboutSection | null) => void) | null;
  className?: string;
};

/**
 * The About page, in the landing page's type and frame: a very large headline with a sentence
 * under it; photos as a large fan of prints that can be dragged into another order; a labelled introduction; what he is like to work with, as a short
 * list on a dark sheet; a block for each kind of reader (someone building a team, a founder who
 * needs a design partner); his work history from the resume, as a timeline; things made on his own time, a card each; life outside work; and the same dark close as the landing page, with the booking calendar.
 * Each section has a name for an address (`ABOUT_SECTIONS`: me, convictions, fit, experience, projects,
 * away, contact), and each role in the work history has an id an address can lead to; `onSection` reports
 * the section in view.
 * Section order reference: the About page on cuberto.com (seen Dec 3 2026): a statement, photos,
 * a labelled paragraph, a dark list of what you get, a closing call. Nothing of theirs is used.
 */
export function AboutPage({ nav, navOutside = false, hero, photos = [], photosCaption, objects = [], intro, values, readers = [], experience, projects, outside, booking, onSection, className }: AboutPageProps) {
  const root = useRef<HTMLDivElement>(null);
  useAboutSection(root, onSection);
  // The values' icons draw themselves in when their sheet comes into view.
  const sheet = useRef<HTMLElement>(null);
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    const el = sheet.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setArrived(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setArrived(true);
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={root} className={cn('min-h-svh bg-background font-sans text-foreground', className)}>
      {nav && !navOutside ? <LandingNav {...nav} /> : null}

      <main>
        <header className={cn(CONTAINER, 'pt-[clamp(104px,11vw,180px)] pb-[clamp(40px,6vw,96px)] text-center')}>
          {hero.mark ? <div className="mb-[clamp(20px,3vw,44px)]">{hero.mark}</div> : null}
          <h1 className="m-0 mx-auto max-w-[14ch] font-heading text-[clamp(44px,8.4vw,136px)] leading-[0.96] font-medium tracking-[-0.04em] text-balance">{hero.title}</h1>
          {hero.text && <p className={cn(BODY_LARGE, 'mx-auto mt-[clamp(20px,2.6vw,40px)] mb-0 max-w-[44ch] text-balance text-muted-foreground')}>{hero.text}</p>}
        </header>

        {photos.length > 0 && (
          <figure data-about-photos="" className={cn(CONTAINER, 'm-0')}>
            {/* Large prints, a third of each lying over the one before; they can be dragged into another order. */}
            {objects.length > 0 ? (
              // With a few prints the fan is kept to the middle of the table, so they stay a sensible size.
              <PhotoTable photos={photos} objects={objects} lap={0.3} fan={photos.length <= 3 ? 58 : photos.length === 4 ? 76 : 100} />
            ) : (
              <PhotoFan photos={photos} lap={0.3} sortable />
            )}
            {photosCaption && <figcaption className={cn(LABEL, 'mt-[clamp(16px,2vw,28px)] text-center tracking-[0.08em]')}>{photosCaption}</figcaption>}
          </figure>
        )}

        <section aria-labelledby="about-intro" className={cn(CONTAINER, SECTION)}>
          <div className="h-px bg-foreground" aria-hidden="true" />
          <div className="grid gap-x-[clamp(24px,4vw,64px)] gap-y-6 pt-[clamp(24px,3vw,48px)] md:grid-cols-12">
            <h2 id="about-intro" className={cn(LABEL, 'm-0 text-foreground md:col-span-3 md:pt-2')}>
              {intro.label}
            </h2>
            <div className="grid max-w-[36ch] gap-[1em] font-heading text-[clamp(22px,2.4vw,36px)] leading-[1.25] tracking-[-0.01em] md:col-span-8">
              {intro.paragraphs.map((paragraph) => (
                <p key={paragraph} className="m-0">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section ref={sheet} aria-labelledby="about-values" data-in={arrived ? '' : undefined} className="group dark mx-[clamp(6px,0.8vw,14px)] rounded-[clamp(32px,5vw,72px)] bg-background py-[clamp(72px,9vw,160px)] text-foreground">
          <div className={CONTAINER}>
            <h2 id="about-values" className={cn(H2, 'm-0 max-w-[14ch]')}>
              {values.title}
            </h2>
            <ul className="m-0 mt-[clamp(40px,5.5vw,96px)] list-none p-0">
              {values.items.map((item) => (
                // A drawing, the name and what it means, side by side; stacked on a phone.
                <li key={item.name} className="grid items-center gap-x-[clamp(24px,4vw,64px)] gap-y-4 border-t border-foreground/15 py-[clamp(28px,3.6vw,56px)] md:grid-cols-12">
                  <div className="md:col-span-3">{item.icon ? <item.icon aria-hidden="true" className="size-[clamp(72px,9vw,136px)]" /> : null}</div>
                  <h3 className={cn(H3, 'm-0 md:col-span-4')}>{item.name}</h3>
                  <p className={cn(BODY_LARGE, 'm-0 max-w-[40ch] text-foreground/70 md:col-span-5')}>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {readers.length > 0 && (
          <section aria-labelledby="about-readers" className={cn(CONTAINER, SECTION)}>
            <h2 id="about-readers" className="sr-only">
              Who this is for
            </h2>
            <ul className="m-0 grid list-none gap-[clamp(10px,1.3vw,18px)] p-0 md:grid-cols-2">
              {readers.map((reader) => (
                <li key={reader.title} className={cn(ROUND, 'flex flex-col justify-between gap-[clamp(32px,5vw,80px)] border border-foreground/15 p-[clamp(24px,3.4vw,56px)]')}>
                  <h3 className={cn(H3, 'm-0 max-w-[16ch] text-balance')}>{reader.title}</h3>
                  <div>
                    <p className={cn(BODY_LARGE, 'm-0 max-w-[36ch] text-muted-foreground')}>{reader.text}</p>
                    {reader.link && (
                      <p className="m-0 mt-[clamp(20px,2.4vw,32px)]">
                        <PillButton href={reader.link.href}>{reader.link.label}</PillButton>
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="about-experience" className={cn(CONTAINER, SECTION, readers.length > 0 && 'pt-0')}>
          <div className="mx-auto max-w-[1100px]">
            <h2 id="about-experience" className={cn(H2, 'm-0 text-center')}>
              {experience.title}
            </h2>
            {experience.text && <p className={cn(BODY_LARGE, 'mx-auto mt-[clamp(16px,2vw,28px)] mb-0 max-w-[44ch] text-center text-balance text-muted-foreground')}>{experience.text}</p>}
            <ExperienceTimeline roles={experience.roles} className="mt-[clamp(40px,5vw,80px)]" />
            {(experience.skills || experience.education) && (
              <div className="mt-[clamp(40px,5vw,80px)] grid gap-x-[clamp(24px,4vw,64px)] gap-y-10 md:grid-cols-2">
                {experience.skills && (
                  <div>
                    <h3 className={cn(LABEL, 'm-0 text-foreground')}>{experience.skills.label}</h3>
                    <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
                      {experience.skills.items.map((skill) => (
                        <li key={skill} className="rounded-full border border-foreground/15 px-4 py-2 text-[clamp(14px,1.1vw,16px)]">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {experience.education && (
                  <div>
                    <h3 className={cn(LABEL, 'm-0 text-foreground')}>{experience.education.label}</h3>
                    <ul className={cn(BODY, 'm-0 mt-4 grid list-none gap-3 p-0')}>
                      {experience.education.items.map((item) => (
                        <li key={item.school}>
                          <span className="block font-medium">{item.school}</span>
                          <span className="block text-muted-foreground">
                            {item.credential}
                            {item.date ? `, ${item.date}` : ''}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
            {experience.download && (
              <p className="m-0 mt-[clamp(32px,4vw,56px)] text-center">
                <PillButton href={experience.download.href} variant="fill" download>
                  {experience.download.label}
                </PillButton>
              </p>
            )}
          </div>
        </section>

        {projects && projects.items.length > 0 && (
          <section aria-labelledby="about-projects" className={cn(CONTAINER, SECTION, 'pt-0')}>
            <h2 id="about-projects" className={cn(H2, 'm-0 text-center')}>
              {projects.title}
            </h2>
            {projects.text && <p className={cn(BODY_LARGE, 'mx-auto mt-[clamp(16px,2vw,28px)] mb-0 max-w-[44ch] text-center text-balance text-muted-foreground')}>{projects.text}</p>}
            <ul className="m-0 mt-[clamp(32px,5vw,72px)] grid list-none gap-[clamp(10px,1.3vw,18px)] p-0 md:grid-cols-2 lg:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]" style={{ '--n': Math.min(3, projects.items.length) } as CSSProperties}>
              {projects.items.map((item) => (
                <li key={item.name} id={`project-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`} className={cn(ROUND, 'flex scroll-mt-28 flex-col gap-[clamp(24px,3vw,44px)] border border-foreground/15 p-[clamp(24px,3vw,48px)]')}>
                  <div className="flex h-[clamp(56px,5.6vw,88px)] items-center">
                    {item.logo ? (
                      <img src={item.logo.src} alt={item.logo.alt} loading="lazy" decoding="async" className="block h-full w-auto" />
                    ) : item.logoId ? (
                      <LogoMark
                        id={item.logoId}
                        name={item.name}
                        className="h-[72%] w-[clamp(120px,12vw,190px)]"
                        // Against the card's left edge, like the words under it.
                        style={{ maskPosition: 'left center', WebkitMaskPosition: 'left center', color: item.logoColor }}
                      />
                    ) : null}
                  </div>
                  <div className="flex grow flex-col">
                    <h3 className={cn(H3, 'm-0')}>{item.name}</h3>
                    <p className={cn(BODY_LARGE, 'm-0 mt-3 text-muted-foreground')}>{item.text}</p>
                    {item.stack && <p className={cn(LABEL, 'm-0 mt-[clamp(16px,2vw,24px)] leading-[1.4] tracking-[0.06em]')}>{item.stack}</p>}
                  </div>
                  {item.links.length > 0 && (
                    <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
                      {item.links.map((link, i) => (
                        <li key={link.href}>
                          <PillButton href={link.href} target="_blank" rel="noopener noreferrer" variant={i === 0 ? 'fill' : 'outline'}>
                            {link.label}
                          </PillButton>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {outside && (
          <section aria-labelledby="about-outside" className={cn(CONTAINER, SECTION, 'pt-0')}>
            {outside.photos && outside.photos.length > 0 ? (
              <div className="grid items-center gap-x-[clamp(24px,4vw,64px)] gap-y-10 lg:grid-cols-12">
                <figure className="m-0 min-w-0 lg:col-span-7">
                  <PhotoFan photos={outside.photos} />
                  {outside.caption && <figcaption className={cn(LABEL, 'mt-[clamp(16px,2vw,28px)] tracking-[0.08em]')}>{outside.caption}</figcaption>}
                </figure>
                <div className="lg:col-span-5">
                  <h2 id="about-outside" className={cn(H3, 'm-0')}>
                    {outside.title}
                  </h2>
                  <p className={cn(BODY_LARGE, 'm-0 mt-4 max-w-[36ch] text-muted-foreground')}>{outside.text}</p>
                </div>
              </div>
            ) : (
              // Without photos of its own: a label and a paragraph under a rule, as the introduction is set.
              <>
                <div className="h-px bg-foreground" aria-hidden="true" />
                <div className="grid gap-x-[clamp(24px,4vw,64px)] gap-y-6 pt-[clamp(24px,3vw,48px)] md:grid-cols-12">
                  <h2 id="about-outside" className={cn(LABEL, 'm-0 text-foreground md:col-span-3 md:pt-2')}>
                    {outside.title}
                  </h2>
                  <p className="m-0 max-w-[36ch] font-heading text-[clamp(22px,2.4vw,36px)] leading-[1.25] tracking-[-0.01em] md:col-span-8">{outside.text}</p>
                </div>
              </>
            )}
          </section>
        )}
      </main>

      {/* The dark close, as on the landing page. */}
      <div className="dark rounded-t-[clamp(32px,5vw,72px)] bg-background text-foreground">
        <BookingFooter {...booking} titleId="about-booking" />
      </div>
    </div>
  );
}

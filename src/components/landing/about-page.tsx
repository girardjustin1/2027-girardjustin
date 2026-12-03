import { useEffect, useRef, useState, type ComponentType, type SVGProps } from 'react';

import { cn } from '@/lib/utils';

import { BookingFooter, type BookingFooterProps } from './booking-footer';
import { ExperienceList, type ExperienceRole } from './experience-list';
import { LandingNav, type LandingNavProps } from './landing-nav';
import { PhotoFan, type FanPhoto } from './photo-fan';
import { PillButton } from './pill-button';
import { BODY, BODY_LARGE, CONTAINER, H2, H3, LABEL, ROUND, SECTION } from './tokens';

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

export type AboutPageProps = {
  /** The bar fixed to the top of the window. Leave out for none. */
  nav?: LandingNavProps;
  /** The bar is drawn outside the page by whoever holds it (see `LandingPage`); the page only keeps its room. */
  navOutside?: boolean;
  /** A headline set very large, and a sentence under it. */
  hero: { title: string; text?: string };
  /** Up to three upright photos in a row under the headline, the middle one standing lower. */
  photos?: FanPhoto[];
  /** A small label and a paragraph or two. */
  intro: { label: string; paragraphs: string[] };
  /** What it is like to work with him, on a dark sheet: a short list, each value a name and a sentence or two. */
  values: { title: string; items: { name: string; text: string; icon?: Icon }[] };
  /** Two blocks side by side, each written to one kind of reader. */
  readers?: { title: string; text: string; link?: { label: string; href: string } }[];
  /** The work history, from the resume: rows that open. `download` is the resume as a file, when there is one. */
  experience: {
    title: string;
    text?: string;
    roles: ExperienceRole[];
    skills?: { label: string; items: string[] };
    education?: { label: string; items: { school: string; credential: string; date?: string }[] };
    download?: { label: string; href: string };
  };
  /** Life outside work, beside a fan of photos. */
  outside?: { title: string; text: string; photos: FanPhoto[]; caption?: string };
  booking: BookingFooterProps;
  className?: string;
};

/**
 * The About page, in the landing page's type and frame: a very large headline with a sentence
 * under it; a row of photos; a labelled introduction; what he is like to work with, as a short
 * list on a dark sheet; a block for each kind of reader (someone building a team, a founder who
 * needs a design partner); his work history from the resume, as rows that open; life outside work
 * beside a fan of photos; and the same dark close as the landing page, with the booking calendar.
 * Section order reference: the About page on cuberto.com (seen Dec 3 2026): a statement, photos,
 * a labelled paragraph, a dark list of what you get, a closing call. Nothing of theirs is used.
 */
export function AboutPage({ nav, navOutside = false, hero, photos = [], intro, values, readers = [], experience, outside, booking, className }: AboutPageProps) {
  const trio = photos.slice(0, 3);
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
    <div className={cn('min-h-svh bg-background font-sans text-foreground', className)}>
      {nav && !navOutside ? <LandingNav {...nav} /> : null}

      <main>
        <header className={cn(CONTAINER, 'pt-[clamp(120px,15vw,240px)] pb-[clamp(40px,6vw,96px)] text-center')}>
          <h1 className="m-0 mx-auto max-w-[14ch] font-heading text-[clamp(44px,8.4vw,136px)] leading-[0.96] font-medium tracking-[-0.04em] text-balance">{hero.title}</h1>
          {hero.text && <p className={cn(BODY_LARGE, 'mx-auto mt-[clamp(20px,2.6vw,40px)] mb-0 max-w-[44ch] text-balance text-muted-foreground')}>{hero.text}</p>}
        </header>

        {trio.length > 0 && (
          <ul data-about-photos="" className={cn(CONTAINER, 'm-0 grid list-none items-start gap-[clamp(10px,1.6vw,24px)]')} style={{ gridTemplateColumns: `repeat(${trio.length}, minmax(0, 1fr))` }}>
            {trio.map((photo, i) => (
              // The middle one stands a little lower, so the row is not a flat band.
              <li key={photo.src} className={cn(trio.length === 3 && i === 1 && 'mt-[clamp(20px,5vw,80px)]')}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  decoding="async"
                  className={cn(ROUND, 'block aspect-[4/5] w-full bg-muted object-cover')}
                  style={{ objectPosition: photo.position ?? '50% 50%' }}
                />
              </li>
            ))}
          </ul>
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
                <li key={item.name} className="grid items-start gap-x-[clamp(24px,4vw,64px)] gap-y-3 border-t border-foreground/15 py-[clamp(24px,3vw,44px)] md:grid-cols-12">
                  <div className="flex items-center gap-4 md:col-span-5">
                    {item.icon ? <item.icon aria-hidden="true" className="size-[clamp(32px,2.8vw,44px)] shrink-0" /> : null}
                    <h3 className={cn(H3, 'm-0')}>{item.name}</h3>
                  </div>
                  <p className={cn(BODY_LARGE, 'm-0 max-w-[40ch] text-foreground/70 md:col-span-7')}>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {readers.length > 0 && (
          <section aria-label="Who this is for" className={cn(CONTAINER, SECTION)}>
            <ul className="m-0 grid list-none gap-[clamp(10px,1.3vw,18px)] p-0 md:grid-cols-2">
              {readers.map((reader) => (
                <li key={reader.title} className={cn(ROUND, 'flex flex-col justify-between gap-[clamp(32px,5vw,80px)] border border-foreground/15 p-[clamp(24px,3.4vw,56px)]')}>
                  <h2 className={cn(H3, 'm-0 max-w-[16ch] text-balance')}>{reader.title}</h2>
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
            <ExperienceList roles={experience.roles} className="mt-[clamp(20px,2.4vw,36px)]" />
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

        {outside && (
          <section aria-labelledby="about-outside" className={cn(CONTAINER, SECTION, 'pt-0')}>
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

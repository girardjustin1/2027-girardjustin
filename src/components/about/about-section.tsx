import { SectionLabel } from '@/components/resume/resume';
import { cn } from '@/lib/utils';

export type AboutContent = {
  heading: string;
  /** Paragraphs before the highlights list. */
  intro: string[];
  highlightsLabel?: string;
  highlights?: string[];
  /** Paragraphs after the highlights list. */
  outro?: string[];
  photo: { src: string; alt: string; /** CSS object-position, e.g. "50% 75%" */ focus?: string };
};

export function AboutSection({
  content,
  eyebrow = 'About',
  className,
}: {
  content: AboutContent;
  eyebrow?: string;
  className?: string;
}) {
  const { heading, intro, highlightsLabel, highlights = [], outro = [], photo } = content;

  return (
    <section
      className={cn(
        'grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12 lg:gap-16',
        className,
      )}
    >
      <div className="flex flex-col gap-6 md:col-span-7">
        <SectionLabel>{eyebrow}</SectionLabel>
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {heading}
        </h1>

        <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
          {intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        {highlights.length > 0 && (
          <div className="flex flex-col gap-3">
            {highlightsLabel && (
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {highlightsLabel}
              </p>
            )}
            <ul className="flex flex-col gap-2.5">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="relative pl-4 text-sm leading-relaxed text-muted-foreground before:absolute before:top-[0.6em] before:left-0 before:size-1 before:rounded-full before:bg-muted-foreground/60 before:content-['']"
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>
        )}

        {outro.length > 0 && (
          <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
            {outro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        )}
      </div>

      <figure className="self-start md:sticky md:top-10 md:col-span-5 md:mt-10">
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          className="aspect-[4/5] w-full rounded-sm border border-border object-cover"
          style={{ objectPosition: photo.focus ?? '50% 50%' }}
        />
      </figure>
    </section>
  );
}

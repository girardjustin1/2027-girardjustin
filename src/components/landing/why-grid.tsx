import type { ComponentType, SVGProps } from 'react';

import { cn } from '@/lib/utils';

import { CONTAINER, LABEL, ROUND, SECTION } from './tokens';

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

export type WhyCard =
  | { kind: 'figure'; figure: string; label: string; icon?: Icon }
  | { kind: 'statement'; text: string; icon?: Icon };

export type WhyGridProps = { label: string; labelId?: string; text: string; cards: WhyCard[]; className?: string };

/**
 * A label and a paragraph, then a grid of cards: one large figure with its label, and short
 * statements. Three cards across in the first row; whatever remains shares the second.
 * Layout reference: the "Why Cuberto" section on cuberto.com (seen Dec 3 2026).
 */
export function WhyGrid({ label, labelId, text, cards, className }: WhyGridProps) {
  const first = cards.slice(0, 3);
  const rest = cards.slice(3);
  const card = (item: WhyCard, i: number, tint: boolean) => (
    <li
      key={i}
      className={cn(
        ROUND,
        'flex min-h-[clamp(200px,22vw,340px)] flex-col justify-between p-[clamp(24px,3vw,48px)]',
        // Alternating grounds: a wash of the brand green, and the page's light grey.
        tint ? 'bg-[color-mix(in_oklab,var(--color-brand)_13%,var(--background))]' : 'bg-muted',
      )}
    >
      {item.icon ? <item.icon aria-hidden="true" className="size-[clamp(24px,2.2vw,34px)]" strokeWidth={1.5} /> : <span />}
      {item.kind === 'figure' ? (
        <p className="m-0">
          <span className="block font-heading text-[clamp(64px,8vw,128px)] leading-[0.9] font-medium tracking-[-0.03em]">{item.figure}</span>
          <span className={cn(LABEL, 'mt-3 block text-foreground')}>{item.label}</span>
        </p>
      ) : (
        <p className="m-0 max-w-[18ch] font-heading text-[clamp(22px,2.4vw,36px)] leading-[1.12] font-medium tracking-[-0.02em]">{item.text}</p>
      )}
    </li>
  );
  return (
    <section aria-labelledby={labelId} className={cn(CONTAINER, SECTION, className)}>
      <div className="grid gap-x-[clamp(24px,4vw,64px)] gap-y-6 border-t border-foreground pt-[clamp(24px,3vw,48px)] md:grid-cols-12">
        <h2 id={labelId} className={cn(LABEL, 'text-foreground md:col-span-3 md:pt-2')}>
          {label}
        </h2>
        <p className="m-0 max-w-[36ch] font-heading text-[clamp(22px,2.4vw,36px)] leading-[1.25] tracking-[-0.01em] md:col-span-8">{text}</p>
      </div>
      <ul className="m-0 mt-[clamp(32px,5vw,72px)] grid list-none gap-[clamp(8px,1vw,16px)] p-0 md:grid-cols-3">{first.map((item, i) => card(item, i, i % 2 === 0))}</ul>
      {rest.length > 0 && (
        <ul
          className="m-0 mt-[clamp(8px,1vw,16px)] grid list-none gap-[clamp(8px,1vw,16px)] p-0 md:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]"
          style={{ '--n': rest.length } as React.CSSProperties}
        >
          {rest.map((item, i) => card(item, i + 3, false))}
        </ul>
      )}
    </section>
  );
}

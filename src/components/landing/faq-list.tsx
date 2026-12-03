import { useState } from 'react';
import { Plus } from 'lucide-react';

import { cn } from '@/lib/utils';

import { BODY, BODY_LARGE, CONTAINER, H2, SECTION, pill } from './tokens';

export type Faq = { question: string; answer: string };

export type FaqListProps = {
  title: string;
  titleId?: string;
  /** A line under the title. */
  intro?: string;
  items: Faq[];
  /** What the one button under the title says while some answers are closed, and once every answer is open. */
  expandLabel?: string;
  collapseLabel?: string;
  className?: string;
};

/**
 * Questions and answers as an accordion: a centred title, a line under it and one button that opens
 * every answer (or, once all are open, closes them all), over a ruled list of questions in a centred
 * column, each opening its own answer. More than one can be open. Made for a dark ground, but it takes whatever palette surrounds it.
 * Layout reference: the FAQ on cuberto.com (seen Dec 3 2026).
 */
export function FaqList({ title, titleId, intro, items, expandLabel = 'Expand all', collapseLabel = 'Collapse all', className }: FaqListProps) {
  const [open, setOpen] = useState<number[]>([]);
  const allOpen = items.length > 0 && items.every((_, i) => open.includes(i));
  return (
    <section aria-labelledby={titleId} className={cn(CONTAINER, SECTION, className)}>
      <div className="mx-auto max-w-[920px]">
        <h2 id={titleId} className={cn(H2, 'text-center')}>
          {title}
        </h2>
        {intro && <p className={cn(BODY_LARGE, 'mx-auto mt-[clamp(16px,2vw,28px)] mb-0 max-w-[40ch] text-center text-balance text-foreground/70')}>{intro}</p>}
        <p className="m-0 mt-[clamp(20px,2.4vw,36px)] text-center">
          <button type="button" onClick={() => setOpen(allOpen ? [] : items.map((_, i) => i))} className={cn(pill(false), 'cursor-pointer')}>
            {allOpen ? collapseLabel : expandLabel}
          </button>
        </p>
        <ul className="m-0 mt-[clamp(28px,3.6vw,56px)] list-none p-0">
          {items.map((item, i) => {
            const on = open.includes(i);
            return (
              // The row under the pointer takes a faint wash, the same grey as the round buttons at the foot.
              <li key={item.question} className="border-t border-foreground/15 transition-colors duration-300 last:border-b hover:bg-foreground/10">
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setOpen((now) => (on ? now.filter((k) => k !== i) : [...now, i]))}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 px-[clamp(14px,1.8vw,28px)] py-[clamp(18px,2vw,28px)] text-left text-[clamp(17px,1.5vw,22px)] font-medium outline-offset-4"
                  >
                    {item.question}
                    <Plus aria-hidden="true" className={cn('size-[clamp(24px,2.1vw,32px)] shrink-0 transition-transform duration-300 motion-reduce:transition-none', on && 'rotate-45')} strokeWidth={1.5} />
                  </button>
                </h3>
                <div className={cn('grid transition-[grid-template-rows,opacity] duration-400 ease-out motion-reduce:transition-none', on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                  <div className="min-h-0 overflow-hidden" inert={!on}>
                    <p className={cn(BODY, 'm-0 max-w-[62ch] px-[clamp(14px,1.8vw,28px)] pb-[clamp(20px,2.4vw,32px)] text-foreground/75')}>{item.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Plus } from 'lucide-react';

import { cn } from '@/lib/utils';

import { BODY, CONTAINER, H2, SECTION } from './tokens';

export type Faq = { question: string; answer: string };

export type FaqListProps = { title: string; titleId?: string; items: Faq[]; className?: string };

/**
 * Questions and answers as an accordion: a centred title over a ruled list of questions in a centred
 * column, each opening its answer. More than one can be open. Made for a dark ground, but it takes whatever palette surrounds it.
 * Layout reference: the FAQ on cuberto.com (seen Dec 3 2026).
 */
export function FaqList({ title, titleId, items, className }: FaqListProps) {
  const [open, setOpen] = useState<number[]>([]);
  return (
    <section aria-labelledby={titleId} className={cn(CONTAINER, SECTION, className)}>
      <div className="mx-auto max-w-[920px]">
        <h2 id={titleId} className={cn(H2, 'text-center')}>
          {title}
        </h2>
        <ul className="m-0 mt-[clamp(32px,4.5vw,64px)] list-none p-0">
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

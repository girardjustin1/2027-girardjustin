import { expect, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { ServiceCards } from '@/components/landing/service-cards';
import { LANDING } from '@/content/landing';
import { WHAT_I_DO_ART_OPTIONS } from '@/content/what-i-do-art-options';

/**
 * Draft for Justin to choose from (Dec 14 2026): three Liniqo drawings per "What I do" card, picked by the Liniqo agent
 * to fit the round 17 V4 copy. "Compare" puts each card's three side by side in the same dark frame the phone carousel
 * uses; "Phone, all A / B / C" shows one option set in the real swipe carousel at 390px. Nothing here is on the site yet.
 */
const meta = preview.meta({
  title: 'Landing Page/Drafts/What I Do (V4 art options)',
  parameters: { layout: 'fullscreen' },
});

const items = LANDING.design.items;

/** Each card's copy, then its three options side by side (stacked on a phone), with why each one fits. */
export const Compare = meta.story({
  render: () => (
    // Dark like the "What I do" sheet, whatever the Storybook theme, so the white lines show.
    <div className="px-6 py-12 font-sans sm:px-10" style={{ background: '#0a0a0b', color: '#fff' }}>
      <h1 className="text-3xl font-semibold tracking-tight">What I do: drawing options</h1>
      <p className="mt-2 max-w-2xl text-white/60">Three per card for the V4 copy. A, B and C are a literal, a metaphor and a system reading, in no fixed order.</p>
      <div className="mt-12 space-y-16">
        {items.map((item, i) => (
          <section key={item.title} aria-labelledby={`card-${i}`}>
            <p className="text-sm uppercase tracking-widest text-white/40">Card {i + 1}</p>
            <h2 id={`card-${i}`} className="mt-1 text-2xl font-semibold">{item.title}</h2>
            <p className="mt-2 max-w-3xl text-white/60">{item.text}</p>
            <ul className="mt-6 grid gap-5 md:grid-cols-3">
              {WHAT_I_DO_ART_OPTIONS[i].map(({ option, kind, slug, Art, why, people, note }) => (
                <li key={slug} className="flex flex-col overflow-hidden rounded-3xl border border-white/10" style={{ background: '#121214', ['--hairline-surface' as string]: '#121214' }}>
                  <div className="flex aspect-[4/3] items-center justify-center p-4" style={{ background: '#0d0d0f' }}>
                    <Art className="h-auto max-h-full w-auto max-w-[88%] text-white/85" />
                  </div>
                  <div className="space-y-1 p-5 text-sm">
                    <p className="font-semibold text-white">
                      {option} · {slug} <span className="font-normal text-white/50">({kind})</span>
                    </p>
                    <p className="text-white/70">{why}</p>
                    <p className="text-white/40">People: {people}</p>
                    {note && <p className="text-amber-300/80">Note: {note}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    const sections = canvas.getAllByRole('region');
    await expect(sections).toHaveLength(6);
    for (const section of sections) {
      const tiles = within(section).getAllByRole('listitem');
      await expect(tiles).toHaveLength(3);
      for (const tile of tiles) await expect(tile.querySelector('svg [data-float]')).not.toBeNull();
    }
  },
});

const renderPhone = (set: 0 | 1 | 2) => (
  <div className="bg-background py-10 font-sans text-foreground">
    <div className="mx-auto w-[390px] max-w-full overflow-hidden border-x border-border">
      <ServiceCards
        title={LANDING.design.title}
        intro={LANDING.design.intro}
        label={LANDING.design.label}
        statement={LANDING.design.statement}
        items={items}
        artAt="top"
        carouselOnPhone
        renderArt={(i, where) => {
          const { Art } = WHAT_I_DO_ART_OPTIONS[i][set];
          return <Art className={where === 'carousel' ? 'h-auto max-h-full w-auto max-w-[88%] text-white/85' : 'h-auto max-h-full w-auto max-w-[62%] text-white/80'} />;
        }}
      />
    </div>
  </div>
);

/** The swipe carousel at phone width with every card's option A. */
export const PhoneAllA = meta.story({
  render: () => renderPhone(0),
  play: async ({ canvas }) => {
    await expect(within(canvas.getByRole('list')).getAllByRole('listitem')).toHaveLength(6);
    await waitFor(() => expect(document.querySelector('[data-active] svg')).not.toBeNull());
  },
});
/** The swipe carousel at phone width with every card's option B. */
export const PhoneAllB = meta.story({
  render: () => renderPhone(1),
  play: async ({ canvas }) => {
    await expect(within(canvas.getByRole('list')).getAllByRole('listitem')).toHaveLength(6);
    await waitFor(() => expect(document.querySelector('[data-active] svg')).not.toBeNull());
  },
});
/** The swipe carousel at phone width with every card's option C. */
export const PhoneAllC = meta.story({
  render: () => renderPhone(2),
  play: async ({ canvas }) => {
    await expect(within(canvas.getByRole('list')).getAllByRole('listitem')).toHaveLength(6);
    await waitFor(() => expect(document.querySelector('[data-active] svg')).not.toBeNull());
  },
});

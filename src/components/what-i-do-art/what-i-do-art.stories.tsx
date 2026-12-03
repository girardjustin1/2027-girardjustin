import { expect, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { ServiceCards } from '@/components/landing/service-cards';
import { LANDING } from '@/content/landing';
import { WHAT_I_DO_ART } from '@/content/what-i-do-art';

import { AppStoreListing } from './app-store-listing';
import { PhoneApp } from './phone-app';
import { ResponsiveBreakpoints } from './responsive-breakpoints';
import { ResponsiveDevicesWeb } from './responsive-devices-web';
import { SaasHeroMobileScreens } from './saas-hero-mobile-screens';

/** Justin asked to see more options for the "Web and mobile" card (Dec 3 2026). The first is the current pick. */
const WEB_AND_MOBILE_OPTIONS = [
  { id: 'saas-hero-mobile-screens', note: 'Current pick: three app screens fanned out', Art: SaasHeroMobileScreens },
  { id: 'responsive-devices-web', note: 'Desktop, tablet and phone showing one site', Art: ResponsiveDevicesWeb },
  { id: 'responsive-breakpoints', note: 'A screen and a phone on a breakpoint ruler', Art: ResponsiveBreakpoints },
  { id: 'phone-app', note: 'One phone app on a stand', Art: PhoneApp },
  { id: 'app-store-listing', note: 'An app store listing', Art: AppStoreListing },
];

/**
 * Draft: the "What I do" cards with Liniqo illustrations in place of the stand-in line figures.
 * The same `ServiceCards` the landing page uses, so each picture draws itself in once as its card
 * comes into view, then floats over its dashed floor. The picks and the licence notes are in
 * src/content/what-i-do-art.ts.
 */
const meta = preview.meta({
  title: 'Landing Page/Drafts/What I Do (Liniqo art)',
  component: ServiceCards,
  parameters: { layout: 'fullscreen' },
  args: {
    title: LANDING.design.title,
    intro: LANDING.design.intro,
    label: LANDING.design.label,
    statement: LANDING.design.statement,
    items: LANDING.design.items,
    renderArt: (i: number) => {
      const Art = WHAT_I_DO_ART[i];
      return Art ? <Art className="h-full w-auto max-w-full text-white/80" /> : null;
    },
  },
  decorators: [
    (Story) => (
      <div className="bg-background py-10 font-sans text-foreground">
        <Story />
      </div>
    ),
  ],
});

/** Six cards, each with its Liniqo picture: stroked lines, one green accent, drawn in, then floating. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    const cards = within(canvas.getByRole('list')).getAllByRole('listitem');
    await expect(cards).toHaveLength(6);
    await waitFor(() => expect(cards[0].getBoundingClientRect().width).toBeGreaterThan(0));
    const ids = new Set<string>();
    for (const card of cards) {
      const svg = card.querySelector<SVGSVGElement>('[data-art] svg');
      await expect(svg).not.toBeNull();
      // Decorative, sized by the card, made of paths the draw-in can trace.
      await expect(svg).toHaveAttribute('aria-hidden', 'true');
      await expect(svg!.hasAttribute('width')).toBe(false);
      await expect(svg!.querySelectorAll('path[stroke]').length).toBeGreaterThan(5);
      // The drawing floats over its floor, and every picture has the same 4:3 frame.
      await expect(svg!.querySelector('[data-float]')).not.toBeNull();
      const [, , w, h] = svg!.getAttribute('viewBox')!.split(' ').map(Number);
      await expect(Math.abs(w / h - 4 / 3)).toBeLessThan(0.01);
      // Lines take the card's text colour (Tailwind gives it as oklab, so any colour syntax counts):
      // the path itself says currentColor, or the brand green as the accent.
      for (const path of svg!.querySelectorAll('path[stroke]:not([stroke="none"])')) {
        const own = path.getAttribute('stroke')!;
        const accent = (path as SVGPathElement).style.stroke.includes('--color-brand');
        await expect(own === 'currentColor' || accent).toBe(true);
      }
      svg!.querySelectorAll('[id]').forEach((el) => ids.add(el.id));
    }
    // No ids, so nothing can collide when all six are on one page.
    await expect(ids.size).toBe(0);
    // Each picture is laid out with room to draw in.
    for (const card of cards) {
      const box = card.querySelector('[data-art] svg')!.getBoundingClientRect();
      await expect(box.height).toBeGreaterThan(100);
    }
  },
});

/**
 * Options for the "Web and mobile" card, side by side on the card's own colour, each floating as it
 * would on the page. The first is the one on the page now.
 */
export const WebAndMobileOptions = meta.story({
  render: () => (
    <section className="dark mx-auto max-w-[1400px] rounded-[48px] bg-background px-6 py-12 text-foreground">
      <h2 className="m-0 text-center font-heading text-[40px] font-medium tracking-[-0.03em]">Web and mobile: options</h2>
      <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {WEB_AND_MOBILE_OPTIONS.map(({ id, note, Art }) => (
          <li key={id} data-in="" className="flex flex-col items-center rounded-[32px] px-6 py-8 text-center ring-1 ring-white/[0.06] ring-inset" style={{ backgroundColor: '#121214', ['--hairline-surface' as string]: '#121214' }}>
            <figure className="m-0 flex w-full flex-col items-center">
              <div data-art="" aria-hidden="true" className="flex h-[260px] w-full items-center justify-center">
                <Art className="h-auto max-h-full w-auto max-w-[62%] text-white/80" />
              </div>
              <figcaption className="mt-4 text-[15px] text-foreground/60">
                <span className="block font-medium text-foreground">{id}</span>
                {note}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  ),
  play: async ({ canvas }) => {
    const options = canvas.getAllByRole('figure');
    await expect(options).toHaveLength(WEB_AND_MOBILE_OPTIONS.length);
    await expect(canvas.getByText('saas-hero-mobile-screens')).toBeVisible();
    for (const option of options) {
      const svg = option.querySelector('svg')!;
      await expect(svg.querySelector('[data-float]')).not.toBeNull();
      await expect(svg.getBoundingClientRect().height).toBeGreaterThan(100);
    }
  },
});

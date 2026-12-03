import { expect, waitFor, within } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { ServiceCards } from '@/components/landing/service-cards';
import { LANDING } from '@/content/landing';
import { WHAT_I_DO_ART } from '@/content/what-i-do-art';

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
    // The Marketing funnel has dots dropping into it and a green one leaving it.
    const funnel = cards[4].querySelector('[data-art] svg')!;
    await expect(funnel.querySelectorAll('[data-drop]')).toHaveLength(5);
    await expect(funnel.querySelector('[data-drop-out]')).not.toBeNull();
    // No ids, so nothing can collide when all six are on one page.
    await expect(ids.size).toBe(0);
    // Each picture is laid out with room to draw in.
    for (const card of cards) {
      const box = card.querySelector('[data-art] svg')!.getBoundingClientRect();
      await expect(box.height).toBeGreaterThan(100);
    }
  },
});


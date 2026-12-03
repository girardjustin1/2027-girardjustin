import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { HOME_DRAFT } from '@/content/home-draft';

const FACES = [
  {
    name: 'DM Sans',
    family: "'DM Sans Variable', sans-serif",
    note: 'The site\u2019s typeface since Dec 3 2026. Open source, by Colophon Foundry, who also drew the reference site’s custom typeface. On Google Fonts and Adobe Fonts.',
  },
  {
    name: 'Plus Jakarta Sans',
    family: "'Plus Jakarta Sans Variable', sans-serif",
    note: 'The body typeface until Dec 3 2026.',
  },
  {
    name: 'Inter',
    family: "'Inter Variable', sans-serif",
    note: 'The heading typeface until Dec 3 2026.',
  },
];

/** One typeface set the way the reference site sets its nav (14px, weight 500) and body text (20px on 28px, weight 400). */
function Specimen({ name, family, note }: (typeof FACES)[number]) {
  return (
    <section aria-label={name} className="border-t border-border py-10" style={{ fontFamily: family }}>
      <p className="m-0 font-mono text-xs text-muted-foreground">
        {name} · {note}
      </p>
      <ul className="m-0 mt-6 flex list-none gap-8 p-0 text-[14px] leading-4 font-medium">
        {HOME_DRAFT.links!.map((link) => (
          <li key={link.label}>{link.label}</li>
        ))}
        <li>Design systems</li>
        <li>Case studies</li>
      </ul>
      <p className="m-0 mt-6 max-w-[62ch] text-[20px] leading-7">
        {HOME_DRAFT.lead} {HOME_DRAFT.work!.text}
      </p>
      <p className="m-0 mt-4 text-[20px] leading-7">AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz 0123456789</p>
    </section>
  );
}

/**
 * Typefaces for nav and body text, set at the sizes Justin measured on his reference site
 * (klarna.com/us: 14px at weight 500 for the nav, 20px on 28px at weight 400 for body). That site's
 * own typeface is custom and cannot be licensed here, so this compares what can be embedded.
 */
const meta = preview.meta({
  title: 'Showcase (new base)/Drafts/Font Candidates',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
});

/** DM Sans beside the two typefaces the site used before, with the same words. */
export const NavAndBody = meta.story({
  render: () => (
    <div className="min-h-svh bg-background px-[clamp(20px,5vw,80px)] py-12 text-foreground">
      {FACES.map((face) => (
        <Specimen key={face.name} {...face} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('region')).toHaveLength(3);
    await document.fonts.ready;
    await expect(document.fonts.check("20px 'DM Sans Variable'")).toBe(true);
  },
});

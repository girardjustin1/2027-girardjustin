import { expect, userEvent, waitFor } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LEGACY_SHOWCASE, LEGACY_SHOWCASE_PROJECTS } from '@/content/showcase-legacy';

import { Showcase } from './showcase';

/**
 * Drafts for review, not wired into the prototype.
 * Reference for the type scale and the page transition: cuberto.com (looked at Dec 2 2026).
 * Nothing of theirs is used: the reference typeface is commercial, so these drafts are set in
 * Inter (already in the project) and Switzer (free, loaded from Fontshare for this page only).
 */
const meta = preview.meta({
  title: 'Showcase (new base)/Drafts/Type and Wipe Transition',
  component: Showcase,
  parameters: { layout: 'fullscreen' },
  args: { ...LEGACY_SHOWCASE, overlayMotion: 'wipe' },
});

const project = LEGACY_SHOWCASE_PROJECTS[0];
const outcome = project.sections[0].items[0];
const engagement = project.sections.find((s) => s.label === 'Engagement')?.items[0] ?? '';

/** Sizes are the reference's at a 1440px window, where it sets 1rem to 18px and scales it with the window. */
const SCALE = [
  { name: 'Display', spec: '144 / 166 · Light 300 · −0.05em', px: 144, lh: 1.15, weight: 300, tracking: '-0.05em', sample: project.name },
  { name: 'Heading 1', spec: '81 / 81 · Medium 500 · −0.01em', px: 81, lh: 1, weight: 500, tracking: '-0.01em', sample: outcome },
  { name: 'Heading 2', spec: '72 / 72 · Medium 500 · −0.02em', px: 72, lh: 1, weight: 500, tracking: '-0.02em', sample: project.name },
  { name: 'Lead', spec: '25 / 30 · Regular 400 · −0.03em', px: 25.2, lh: 1.2, weight: 400, tracking: '-0.03em', sample: project.sections[1].items.join(' · ') },
  { name: 'Body large', spec: '23 / 30 · Regular 400 · +0.01em', px: 23, lh: 1.3, weight: 400, tracking: '0.01em', sample: engagement },
  { name: 'Caption', spec: '21.6 / 28 · Medium 500 · +0.01em', px: 21.6, lh: 1.3, weight: 500, tracking: '0.01em', sample: outcome },
  { name: 'Body and menus', spec: '18 / 23 · Regular 400 or Medium 500', px: 18, lh: 1.3, weight: 400, tracking: '0', sample: engagement },
  { name: 'Label', spec: '14.4 / 16 · Semibold 600 · uppercase', px: 14.4, lh: 1.1, weight: 600, tracking: '0', upper: true, sample: `${project.category} · ${project.years ?? ''}` },
] as const;

const FACES = [
  { name: 'Inter', note: 'Already in the project', family: "'Inter Variable', sans-serif" },
  { name: 'Switzer', note: 'Free for commercial use (Fontshare). Closest to the reference', family: "'Switzer', 'Inter Variable', sans-serif" },
] as const;

function TypeSpecimen() {
  return (
    <div className="min-h-svh bg-background px-[5vw] py-16 text-foreground">
      <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=switzer@300,400,500,600&display=swap" />
      <p className="max-w-2xl font-sans text-sm text-muted-foreground">
        The reference scale, set in two typefaces we can use. Sample text is existing site copy. Sizes follow the
        window width the way the reference does (1rem = 1.25vw, 18px at 1440).
      </p>
      {FACES.map((face) => (
        <section key={face.name} className="mt-14 border-t border-border pt-6" style={{ fontFamily: face.family }}>
          <h2 className="font-sans text-sm text-muted-foreground">
            <b className="text-foreground">{face.name}</b> · {face.note}
          </h2>
          <dl className="mt-8 flex flex-col gap-10">
            {SCALE.map((step) => (
              <div key={step.name} className="grid gap-x-8 gap-y-2 md:grid-cols-[180px_1fr]">
                <dt className="font-sans text-xs leading-5 text-muted-foreground">
                  <b className="block text-foreground">{step.name}</b>
                  {step.spec}
                </dt>
                <dd
                  className="m-0 max-w-[60ch] overflow-hidden text-foreground"
                  style={{
                    fontFamily: face.family,
                    fontSize: `clamp(${Math.min(step.px, Math.max(13, step.px * 0.45))}px, ${(step.px / 1440) * 100}vw, ${step.px * 1.25}px)`,
                    lineHeight: step.lh,
                    fontWeight: step.weight,
                    letterSpacing: step.tracking,
                    textTransform: 'upper' in step && step.upper ? 'uppercase' : undefined,
                    maxWidth: step.px > 60 ? 'none' : undefined,
                  }}
                >
                  {step.sample}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

/** The reference type scale in the two typefaces we could use, for choosing between them. */
export const TypeHierarchy = meta.story({
  render: () => <TypeSpecimen />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText('Heading 1')).toHaveLength(2);
  },
});

/**
 * About arriving the new way: the covers dim and drift up, a sheet rises over them, then the heading
 * comes up out of a mask and each block follows. Click About (or Resume) to replay it.
 */
export const AboutTransition = meta.story({
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'About' }));
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'About' })).toBeVisible());
  },
});

/** The same arrival for the resume. */
export const ResumeTransition = meta.story({
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Resume' }));
    await waitFor(() => expect(canvas.getByRole('heading', { name: 'Resume' })).toBeVisible());
  },
});

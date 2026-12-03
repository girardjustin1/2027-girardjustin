import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { LOGOS, ROLL_LOGOS } from '@/content/logos';

import { LogoMark } from './logo-mark';
import { LogoRoll } from './logo-roll';

const meta = preview.meta({
  title: 'Shared Parts/Logo Roll',
  component: LogoRoll,
  parameters: { layout: 'fullscreen' },
  args: {
    logos: ROLL_LOGOS,
    slots: 4,
    interval: 2600,
    stagger: 450,
    logoHeight: 36,
    caption: 'Companies and projects I have designed for:',
    glowColor: '#5eead4',
  },
  argTypes: {
    slots: { control: { type: 'range', min: 2, max: 6, step: 1 } },
    interval: { control: { type: 'range', min: 1200, max: 6000, step: 100 } },
    stagger: { control: { type: 'range', min: 0, max: 1500, step: 50 } },
    logoHeight: { control: { type: 'range', min: 20, max: 64, step: 2 } },
    glowColor: { control: 'color' },
  },
});

/** Dark footer like hiartem.com: corner glows, rolling logos, glowing line at the bottom. */
export const DarkFooter = meta.story({
  play: async ({ canvas, args }) => {
    await expect(canvas.getByText(args.caption!)).toBeVisible();
    // First logo of the first slot is showing; hidden logos are aria-hidden.
    await expect(canvas.getByRole('img', { name: args.logos[0].name })).toBeVisible();
  },
  decorators: [
    (Story) => (
      <div
        className="relative overflow-hidden bg-black px-10 pt-24 text-white"
        style={{
          backgroundImage:
            'radial-gradient(40% 60% at 0% 0%, rgba(30,58,138,0.45), transparent), radial-gradient(40% 60% at 100% 0%, rgba(30,58,138,0.35), transparent)',
        }}
      >
        <div className="mx-auto max-w-5xl">
          <Story />
        </div>
      </div>
    ),
  ],
});

export const Light = meta.story({
  args: { glowColor: '#2563eb' },
  decorators: [
    (Story) => (
      <div className="bg-background px-10 pt-20 text-foreground">
        <div className="mx-auto max-w-5xl">
          <Story />
        </div>
      </div>
    ),
  ],
});

/** Every logo collected, including ones that still need Justin's OK. */
export const AllLogosIncludingUnconfirmed = meta.story({
  args: { logos: LOGOS.filter((l) => !l.hideInRoll), slots: 5 },
  decorators: DarkFooter.input.decorators,
});

/** Review sheet: every logo with its status and source note. */
export const LogoSheet = meta.story({
  render: () => (
    <div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-3 lg:grid-cols-5">
      {LOGOS.map((logo) => (
        <figure key={logo.id} className="flex flex-col gap-4 bg-background p-6">
          <LogoMark id={logo.id} name={logo.name} className="h-10 text-foreground" />
          <figcaption className="flex flex-col gap-1">
            <span className="text-sm font-medium text-foreground">{logo.name}</span>
            <span
              className={
                logo.status === 'confirmed'
                  ? 'font-mono text-[11px] text-emerald-600'
                  : 'font-mono text-[11px] text-amber-600'
              }
            >
              {logo.status === 'confirmed' ? 'Confirmed' : 'Needs confirmation'}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">{logo.note}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  ),
});

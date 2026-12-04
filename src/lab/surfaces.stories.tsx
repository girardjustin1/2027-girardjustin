import { expect } from 'storybook/test';

import preview from '../../.storybook/preview';

import arena from '@/assets/backdrops/eventpipe-arena.jpg';
import navy from '@/assets/backdrops/eventpipe-navy.jpg';
import interior from '@/assets/backdrops/interior-bokeh.jpg';
import roomCard from '@/assets/components/eventpipe/room-card-group.png';
import metricCard from '@/assets/components/eventpipe/metric-card.png';
import { TideBackdrop } from '@/components/home/home-page';
import { SiteNav } from '@/components/site/site-shell';

/**
 * Surface ideas taken from ramp.com: warm off-grey containers on a white page, and frosted glass.
 * Switch "Surfaces" in the toolbar between Warm and Neutral to compare; Theme switches to dark.
 */
const SWATCHES = [
  { name: 'Page', token: 'background', hex: '#ffffff', className: 'bg-background' },
  { name: 'Card', token: 'card', hex: '#fdfdfc', className: 'bg-card' },
  { name: 'Container', token: 'muted', hex: '#f4f2f0', className: 'bg-muted' },
  { name: 'Container, strong', token: 'surface-strong', hex: '#e9e5e2', className: 'bg-surface-strong' },
  { name: 'Line', token: 'border', hex: '#e9e5e2', className: 'bg-border' },
  { name: 'Line, strong', token: 'line-strong', hex: '#d2cecb', className: 'bg-line-strong' },
  { name: 'Quiet text', token: 'muted-foreground', hex: '#6e6a68', className: 'bg-muted-foreground' },
  { name: 'Ink', token: 'foreground', hex: '#0c0a08', className: 'bg-foreground' },
];

function Palette() {
  return (
    <div className="bg-background p-10 text-foreground">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <header className="flex flex-col gap-2">
          <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">Lab · Surfaces</p>
          <h1 className="font-heading text-3xl tracking-tight">Warm greys from ramp.com</h1>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            A white page with containers that lean slightly brown. Hex values are the warm set; the swatches follow
            the toolbar, so Neutral and Dark show what they change to.
          </p>
        </header>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {SWATCHES.map((s) => (
            <li key={s.token} className="flex flex-col gap-2">
              <span className={`h-24 rounded-xl border border-line-strong/60 ${s.className}`} />
              <span className="text-sm">{s.name}</span>
              <span className="font-mono text-xs text-muted-foreground">
                {s.hex} · {s.token}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const meta = preview.meta({
  title: 'Effects Lab/Surfaces',
  component: Palette,
  parameters: { layout: 'fullscreen' },
});

/** The warm container palette as tokens. */
export const WarmPalette = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Container')).toBeVisible();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(SWATCHES.length);
  },
});

/** Containers built from the tokens: stat grid, filled cards, chips and a note. */
export const Containers = meta.story({
  render: () => (
    <div className="bg-background p-10 text-foreground">
      <div className="mx-auto flex max-w-3xl flex-col gap-8">
        <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl bg-border p-px sm:grid-cols-3">
          {[
            ['43 min', 'design review to four reviewable options'],
            ['51 + 97', 'components, guest side and admin side'],
            ['25', 'edge cases designed for the guest journey'],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col gap-1 bg-card p-5">
              <dt className="order-2 text-sm text-muted-foreground">{label}</dt>
              <dd className="order-1 font-heading text-4xl tracking-tight">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2 rounded-xl bg-muted p-6">
            <p className="text-sm font-medium">Filled container</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The off-grey fill does the work a border used to do.
            </p>
            <p className="flex gap-2 pt-2">
              <span className="rounded-sm bg-surface-strong px-1.5 py-1 font-mono text-[11px]">Design system</span>
              <span className="rounded-sm bg-surface-strong px-1.5 py-1 font-mono text-[11px]">Prototypes</span>
            </p>
          </div>
          <div className="flex flex-col gap-2 rounded-xl border border-line-strong/70 bg-card p-6">
            <p className="text-sm font-medium">Card on the page</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              A near-white card with a hairline, for content that should sit above a container.
            </p>
          </div>
        </div>
        <div className="border-l-2 border-line-strong bg-muted px-5 py-4 text-sm leading-relaxed text-muted-foreground">
          A quiet note, as used for the limits line in a case study.
        </div>
      </div>
    </div>
  ),
});

/** Frosted glass over an image: framed EventPipe components, dark chips and a bottom bar. */
export const GlassOnImage = meta.story({
  render: () => (
    <div className="bg-background p-10">
      <div className="relative mx-auto aspect-[16/10] max-w-4xl overflow-hidden rounded-xl">
        <img src={navy} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute top-[10%] left-[18%] w-[27%] rounded-[20px] p-3 glass-tile">
          <img src={roomCard} alt="Presto room card with per-night quantity steppers" className="w-full rounded-xl" />
        </div>
        <div className="absolute top-[26%] left-[52%] w-[32%] rounded-[20px] p-3 glass-tile">
          <img src={metricCard} alt="EventPipe admin metric card with sparkline" className="w-full rounded-xl" />
        </div>
        <span className="absolute top-5 left-5 rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wide uppercase glass-chip">
          EventPipe components
        </span>
        <span className="absolute top-5 right-5 rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wide uppercase glass-chip">
          Sample data
        </span>
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-6 px-6 py-3 font-mono text-[11px] tracking-wide text-foreground uppercase glass-bar">
          <span>51 + 97 components</span>
          <span className="text-muted-foreground">6 × 3 journey steps</span>
          <span className="text-muted-foreground">25 edge cases</span>
        </div>
      </div>
    </div>
  ),
});

/** Glass panels over photos, light and dark fills side by side. */
export const GlassPanels = meta.story({
  render: () => (
    <div className="grid grid-cols-1 gap-4 bg-background p-10 sm:grid-cols-2">
      {[interior, arena].map((src, i) => (
        <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <img src={src} alt="" className="absolute inset-0 size-full object-cover" />
          <div
            className={`absolute inset-x-6 bottom-6 flex flex-col gap-1 rounded-2xl p-5 ${i === 0 ? 'text-neutral-900 glass-tile' : 'glass-chip'}`}
          >
            <p className="font-heading text-2xl tracking-tight">43 min</p>
            <p className="text-sm opacity-80">design review to four reviewable options</p>
          </div>
        </div>
      ))}
    </div>
  ),
});

/** The global nav over the waves: scroll the page and the bar frosts over. */
export const GlassNavOverWaves = meta.story({
  render: () => (
    <div className="relative isolate min-h-[220vh] bg-background text-foreground">
      <TideBackdrop className="-z-10" randomize={false} />
      <SiteNav
        brand="JG"
        brandName="Justin Girard"
        links={[
          { label: 'Work', href: '#work', active: true },
          { label: 'About', href: '#about' },
          { label: 'Resume', href: '#resume' },
        ]}
      />
      <div className="mx-auto max-w-5xl px-6 pt-24 sm:px-10">
        <h1 className="max-w-[18ch] font-heading text-5xl leading-[1.12] tracking-tight">
          Scroll down: the bar turns to glass.
        </h1>
        <div className="mt-24 grid grid-cols-2 gap-4">
          <img src={navy} alt="" className="aspect-[4/3] w-full object-cover" />
          <img src={interior} alt="" className="aspect-[4/3] w-full object-cover" />
          <img src={arena} alt="" className="aspect-[4/3] w-full object-cover" />
          <img src={navy} alt="" className="aspect-[4/3] w-full object-cover" />
        </div>
      </div>
    </div>
  ),
});

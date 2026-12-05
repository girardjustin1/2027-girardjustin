import type { AboutArt, AboutSummaryProps } from '@/components/about-summary/about-summary';
import type { HairlineName } from '@/components/about-summary/hairline-figure';

import { ROLL_LOGOS } from './logos';

/**
 * About as a design summary and process (draft, Dec 2 2026).
 *
 * Facts: Profile and Team/justin-master-profile.md, the EventPipe findings file and the About
 * options from the GJ Copywriter Agent (portfolio-about-me-2026-12-01.md). Copy record and Walter
 * Writes result: Profile and Team/portfolio-about-design-summary-2026-12-02.md.
 * No results numbers on this page, per Justin's Dec 1 direction for About. DRAFT wording: the
 * sections marked "new" below have not been signed off by Justin.
 *
 * Imagery: generated with Higgsfield (GPT Image 2.6) on Dec 2 2026, two matching sets of ten.
 * Originals and prompts: workspace Assets/image-production/about-abstract/.
 */

const paperFiles = import.meta.glob('../assets/about/abstract/paper/*.webp', { eager: true, import: 'default' }) as Record<string, string>;
const lineFiles = import.meta.glob('../assets/about/abstract/line/*.svg', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>;
const directionFiles = import.meta.glob('../assets/about/abstract/directions/*.webp', { eager: true, import: 'default' }) as Record<string, string>;

const byName = (files: Record<string, string>) =>
  Object.fromEntries(Object.entries(files).map(([path, value]) => [path.split('/').pop()!.replace(/\.\w+$/, ''), value]));

const PAPER = byName(paperFiles);
const LINE = byName(lineFiles);

/** The ten ideas, in page order. Both sets hold one picture per idea, under the same name. */
export const ABOUT_ART_NAMES = [
  'hero-kit-of-parts',
  'design-systems',
  'design-web-platforms',
  'design-mobile-apps',
  'design-new-products',
  'process-1-understand',
  'process-2-map',
  'process-3-system',
  'process-4-prototype',
  'process-5-handoff',
] as const;

export type AboutArtName = (typeof ABOUT_ART_NAMES)[number];
export type AboutArtSet = 'paper' | 'line' | 'hairline' | 'hairline-green';

/**
 * Ready-made Hairline figures (@lucasmarkes/hairline) that could stand for each idea. The first is
 * the pick; the rest are alternatives shown on the Options Board. These are the library's own
 * objects (a loupe, a terminal), not drawings of Justin's work.
 */
export const HAIRLINE_OPTIONS: Record<AboutArtName, HairlineName[]> = {
  'hero-kit-of-parts': ['riffle', 'terrain'],
  'design-systems': ['keyboard', 'stack'],
  'design-web-platforms': ['exploded', 'laptop'],
  'design-mobile-apps': ['phone'],
  'design-new-products': ['settle', 'format'],
  'process-1-understand': ['loupe', 'query', 'dish'],
  'process-2-map': ['relay', 'hub'],
  'process-3-system': ['rebuild', 'cabinet'],
  'process-4-prototype': ['terminal', 'laptop'],
  'process-5-handoff': ['branches', 'slow'],
};

export function aboutArt(set: AboutArtSet, name: AboutArtName): AboutArt {
  if (set === 'paper') return { kind: 'image', src: PAPER[name] };
  if (set === 'line') return { kind: 'line', svg: LINE[name] };
  return { kind: 'figure', figure: HAIRLINE_OPTIONS[name][0], accent: set === 'hairline-green' };
}

/** Test images from the two directions that were not taken to a full set. */
export const ABOUT_ART_OTHER_DIRECTIONS = byName(directionFiles);

type Sets = { hero: AboutArtSet; design: AboutArtSet; process: AboutArtSet };

/** The page content with a chosen picture set for each part. */
export function aboutSummary(sets: Sets = { hero: 'paper', design: 'paper', process: 'line' }): AboutSummaryProps {
  return {
    name: 'Justin Girard',
    role: 'Product Designer',
    links: [
      { label: 'Work', href: '#/showcase' },
      { label: 'Resume', href: '#/showcase/resume' },
    ],

    eyebrow: 'About',
    // new
    title: 'Product design and design systems',
    // Justin's pick for the home headline (intro 4).
    lead: 'I design products and build the design systems behind them.',
    // new
    intro:
      "I've worked in design and technology for over a decade, most of it in sports. I do user experience, interface design, brand and design systems. These days I build the design systems as working code too.",
    heroArt: aboutArt(sets.hero, 'hero-kit-of-parts'),

    // new
    design: {
      title: 'What I design',
      items: [
        {
          title: 'Design systems',
          text: 'Tokens, components and full screens. I build them as working code in Storybook.',
          art: aboutArt(sets.design, 'design-systems'),
        },
        {
          title: 'Web platforms',
          text: 'Booking flows, point of sale, marketplaces and ad platforms. Busy products with a lot of screens.',
          art: aboutArt(sets.design, 'design-web-platforms'),
        },
        {
          title: 'Mobile apps',
          text: "iOS and Android. Sometimes that's the first release of an app, sometimes it's the component library behind one.",
          art: aboutArt(sets.design, 'design-mobile-apps'),
        },
        {
          title: 'New products',
          text: 'First versions for founders at early-stage startups, taken from concept to launch.',
          art: aboutArt(sets.design, 'design-new-products'),
        },
      ],
    },

    // Confirmed logos only (src/content/logos.ts).
    logos: { title: "Teams I've designed for", logos: ROLL_LOGOS },

    // new
    process: {
      title: 'How I work',
      steps: [
        {
          title: 'Understand',
          text: "I start by talking to whoever owns the product. The goals, the specs and the priorities are theirs. I need to know who's using it, what's in the way and what each screen is for.",
          art: aboutArt(sets.process, 'process-1-understand'),
        },
        {
          title: 'Map the flow',
          text: 'Then I sketch the user flows and the information architecture, and wireframe the steps that carry the most weight.',
          art: aboutArt(sets.process, 'process-2-map'),
        },
        {
          title: 'Build the system',
          text: 'Tokens, components and patterns go into a design system. I build it as working code, so what gets designed and what gets built start from the same components.',
          art: aboutArt(sets.process, 'process-3-system'),
        },
        {
          title: 'Prototype in code',
          text: 'I put the real components together into prototypes you can click through. People review a link instead of a screenshot. Claude Code helps me build it faster.',
          art: aboutArt(sets.process, 'process-4-prototype'),
        },
        {
          title: 'Review and hand off',
          text: 'Feedback comes in and I turn it around fast. When everyone agrees on a design I work with the developers on the handoff.',
          art: aboutArt(sets.process, 'process-5-handoff'),
        },
      ],
    },

    // new
    audiences: {
      title: 'Who I work with',
      items: [
        { title: 'Startups', text: 'I work directly with founders and executives, from concept through to launch.' },
        { title: 'Growing products', text: 'When apps and sites have drifted apart, I pull them back under one design system.' },
        {
          title: 'Enterprise and agencies',
          text: 'I come in as a freelance designer. Mostly brand identities, style guides and component libraries.',
        },
      ],
    },

    // new (each point restates a fact from the profile)
    facts: {
      // Was "20 / years in technology"; changed at Justin's request on Dec 5 2026.
      label: 'Over a decade in design and technology',
      points: [
        'Mostly in sports: fantasy sports, sports media and golf',
        'Design systems built as working code',
        'Remote, based in the Boston area',
      ],
    },

    // Option E, last paragraph, word for word (GJ Copywriter Agent, Dec 1 2026).
    personal: {
      title: 'At home',
      text: "Away from work I'm a husband and a dad of two, and they come first. Golf is my hobby. I love making things, so if I get an idea for an app I build it to try it out. The latest was a tournament platform for a golf event I helped organize.",
    },

    // new
    closing: {
      title: "What I'm looking for",
      text: 'A full-time product design role. Remote, and one that covers the whole run from concept to launch.',
      actions: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/girardjustin/' },
        { label: 'Resume', href: '#/showcase/resume' },
      ],
    },
  };
}

export const ABOUT_SUMMARY = aboutSummary();

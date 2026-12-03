import type { AboutSectionKey, AboutSummaryProps } from '@/components/about-summary/about-summary';

import { aboutArt, type AboutArtSet } from './about-summary';
import { ROLL_LOGOS } from './logos';
import { LEGACY_SHOWCASE_PROJECTS } from './showcase-legacy';

/**
 * A long home page (draft, Dec 3 2026) that follows the section order of klarna.com/us, Justin's
 * reference: hero, a row of cards, a pinned scroll section, then supporting sections.
 *
 * Copy: the GJ Copywriter Agent's first draft, Dec 3 2026, pasted as written
 * (`Profile and Team/portfolio-home-copy-2026-12-03.md`: sources, locked terms, Walter record 15/100,
 * six questions for Justin). Two things differ from that file, both waiting on Justin:
 * - The "Startups" column leaves out its second sentence (about funding) until he says the home page
 *   may carry it.
 * - Two case-study links sit under the work row, as the agent recommended, so the page shows the
 *   design system work its headline talks about.
 * Not settled: the order of the five steps, numbers on this page (1,149 stories), which headline,
 * which logos, and whether Cheers Cash and Tablelist stay.
 */
export const HOME_DRAFT_ORDER: AboutSectionKey[] = ['work', 'process', 'design', 'logos', 'facts', 'audiences', 'closing'];

/** For the page's <meta name="description"> when this becomes the home page. 152 characters. */
export const HOME_DRAFT_META =
  'Justin Girard is a product designer who builds design systems as working code. 20 years in technology, mostly in sports. Open to full-time remote roles.';

export function homeDraft(art: AboutArtSet = 'hairline'): AboutSummaryProps {
  return {
    name: 'Justin Girard',
    role: 'Product Designer',
    links: [
      { label: 'Work', href: '#/showcase' },
      { label: 'About', href: '#/showcase/about' },
      { label: 'Resume', href: '#/showcase/resume' },
    ],

    title: 'Design systems, built as working code',
    lead: "I'm Justin Girard, a product designer with 20 years in technology, most of it in sports.",
    heroArt: aboutArt(art, 'hero-kit-of-parts'),
    heroActions: [
      { label: 'See the work', href: '#/showcase' },
      { label: 'View resume', href: '#/showcase/resume' },
    ],

    // The Showcase's projects; a card opens its project there.
    work: {
      title: 'Selected work',
      text: 'Apps, platforms and a rebrand, mostly for startups in insurance, sports and events.',
      items: LEGACY_SHOWCASE_PROJECTS.map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        href: `#/showcase/${p.id}`,
        image: { src: p.cover.src, alt: p.cover.alt, position: p.cover.position },
      })),
      // Portfolio Agent's addition (label included), on the Copywriter Agent's flag 1.
      more: {
        label: 'Design system case studies',
        links: [
          { label: 'TenFore Golf', href: '#/work/tenfore-golf' },
          { label: 'EventPipe', href: '#/work/eventpipe' },
        ],
      },
    },

    processLayout: 'scroll',
    process: {
      title: 'How I work',
      steps: [
        {
          title: 'Understand',
          text: "I start with whoever owns the product. At startups that's been the founders, and at one it was the CEO and CTO, when I was employee number three.",
          art: aboutArt(art, 'process-1-understand'),
        },
        {
          title: 'Map the flow',
          text: 'I map the user flows and the information architecture, then wireframe the screens. On a pet insurance marketplace I did all of that, right through to the visual design.',
          art: aboutArt(art, 'process-2-map'),
        },
        {
          title: 'Build the system',
          text: 'I build the design system as working code in Storybook. For a golf point of sale that came to 1,149 stories across three device sizes.',
          art: aboutArt(art, 'process-3-system'),
        },
        {
          title: 'Prototype in code',
          text: 'The prototypes are those same components, put together so people can click through a link instead of looking at a screenshot. I build them with AI assistance, in Claude Code and OpenAI Codex.',
          art: aboutArt(art, 'process-4-prototype'),
        },
        {
          title: 'Review and hand off',
          text: 'Feedback comes in and I update the prototype. Once product approves a design, I work with the developers on handoff.',
          art: aboutArt(art, 'process-5-handoff'),
        },
      ],
    },

    design: {
      title: 'What I design',
      items: [
        {
          title: 'Design systems',
          text: 'I build these as working code in Storybook: tokens, components, full screens.',
          art: aboutArt(art, 'design-systems'),
        },
        {
          title: 'Web platforms',
          text: 'Booking flows, point of sale, a pet insurance marketplace and a publisher ad platform.',
          art: aboutArt(art, 'design-web-platforms'),
        },
        {
          title: 'Mobile apps',
          text: 'iOS and Android apps, from a first release to the component library behind one.',
          art: aboutArt(art, 'design-mobile-apps'),
        },
        {
          title: 'New products',
          text: 'Minimum viable products and first releases, from concept to launch.',
          art: aboutArt(art, 'design-new-products'),
        },
      ],
    },

    // Confirmed logos only (src/content/logos.ts). Which ones show is Justin's call.
    logos: { title: "Teams I've designed for", logos: ROLL_LOGOS },

    facts: {
      figure: '20',
      label: 'years in technology',
      points: ['Started in high school', 'Mostly in sports: fantasy sports, sports media and golf', 'Now building design systems as working code'],
    },

    audiences: {
      title: "Who I've worked with",
      items: [
        {
          title: 'Startups',
          // The agent's second sentence (funding) is held back until Justin OKs it for this page.
          text: "I've worked directly with founders and executives at early-stage companies.",
        },
        {
          title: 'Product teams',
          text: 'On contract, I build design systems for product teams in golf, event hotel booking and publisher advertising.',
        },
        {
          title: 'Enterprise and agencies',
          text: "As a freelance designer for enterprise and agency clients, I've made brand identities, style guides and component libraries.",
        },
      ],
    },

    closing: {
      title: "What I'm looking for",
      text: "I'm looking for a full-time product design or design systems role. Remote, and one that covers the whole run from concept to launch.",
      actions: [
        { label: 'Work', href: '#/showcase' },
        { label: 'Resume', href: '#/showcase/resume' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/girardjustin/' },
      ],
    },

    footer: "I'm a product designer in the Boston area, and a husband and dad of two.",

    order: HOME_DRAFT_ORDER,
  };
}

export const HOME_DRAFT = homeDraft();

import type { AboutSectionKey, AboutSummaryProps } from '@/components/about-summary/about-summary';

import { aboutArt, type AboutArtSet } from './about-summary';
import { JUSTIN_ABOUT_PHOTO_BW } from './justin-about';
import { ROLL_LOGOS } from './logos';
import { SHOWCASE_PROJECTS } from './showcase-legacy';

/**
 * The home page (the prototype's `#/` since Dec 3 2026). It follows the section order of
 * klarna.com/us, Justin's reference: hero, project cards, a pinned scroll section, then supporting
 * sections.
 *
 * Copy: the GJ Copywriter Agent's first draft, Dec 3 2026, pasted as written
 * (`Profile and Team/portfolio-home-copy-2026-12-03.md`: sources, locked terms, Walter record 15/100).
 * Justin's decisions the same day: this headline; the five steps in this order; the current logos;
 * and no numbers on this page apart from "over a decade in design and technology" (was "20 years in technology" until Dec 4 2026). So:
 * The agent then rewrote steps 01 and 03, the work sentence and the "Startups" column without
 * numbers or funding; those versions are the ones below.
 * - Two case-study links sit under the project cards (the agent's flag: the headline talks about
 *   design system work the six older projects do not show). Their label is the Portfolio Agent's.
 * The seventh card is a placeholder (see SHOWCASE_PLACEHOLDER).
 */
export const HOME_DRAFT_ORDER: AboutSectionKey[] = ['work', 'process', 'design', 'logos', 'facts', 'audiences', 'closing'];

/** For the page's <meta name="description"> when this becomes the home page. 152 characters. */
export const HOME_DRAFT_META =
  'Justin Girard is a product designer who builds design systems as working code. Over a decade in design and technology, mostly in sports. Open to remote roles.';

export function homeDraft(art: AboutArtSet = 'hairline'): AboutSummaryProps {
  return {
    name: 'Justin Girard',
    role: 'Product Designer',
    links: [
      { label: 'Work', href: '#/work' },
      { label: 'About', href: '#/showcase/about' },
      { label: 'Resume', href: '#/showcase/resume' },
    ],

    title: 'Design systems, built as working code',
    lead: "I'm Justin Girard, a product designer with over a decade in design and technology, most of it in sports.",
    heroArt: aboutArt(art, 'hero-kit-of-parts'),
    // Justin's pick for the hero (Dec 3 2026): the black-and-white beach photo.
    heroPhoto: JUSTIN_ABOUT_PHOTO_BW && {
      src: JUSTIN_ABOUT_PHOTO_BW.src,
      alt: JUSTIN_ABOUT_PHOTO_BW.alt,
      position: JUSTIN_ABOUT_PHOTO_BW.focus,
    },
    heroActions: [
      { label: 'See the work', href: '#/work' },
      { label: 'View resume', href: '#/showcase/resume' },
    ],

    // The Showcase's projects; a card opens its project there. `#/work` is this section of the page.
    work: {
      title: 'Selected work',
      text: 'Apps, platforms and design systems for startups and product teams, mostly in sports, insurance and events.',
      items: SHOWCASE_PROJECTS.map((p) => ({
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
          text: "I start with whoever owns the product. At startups that's been the founders, and at one it was the CEO and CTO, who I worked with on product strategy.",
          art: aboutArt(art, 'process-1-understand'),
        },
        {
          title: 'Map the flow',
          text: 'I map the user flows and the information architecture, then wireframe the screens. On a pet insurance marketplace I did all of that, right through to the visual design.',
          art: aboutArt(art, 'process-2-map'),
        },
        {
          title: 'Build the system',
          text: 'I build the design system as working code in Storybook. For a golf point of sale that came to a register, a tee sheet, check-in and payments.',
          art: aboutArt(art, 'process-3-system'),
        },
        {
          title: 'Prototype in code',
          text: 'The prototypes are those same components, put together so people can click through a link instead of looking at a screenshot. I build them with AI assistance, in Claude Code.',
          art: aboutArt(art, 'process-4-prototype'),
        },
        {
          title: 'Review and hand off',
          text: 'Feedback comes in and I update the prototype. Once product approves a design, I work with the developers on handoff.',
          art: aboutArt(art, 'process-5-handoff'),
        },
      ],
    },

    // A centred list in the manner of the reference, each item linking to a case study that shows it.
    // The pairings follow the Copywriter Agent's facts check for these four lines. The link labels
    // are the Portfolio Agent's: "See" plus the project's name.
    designLayout: 'list',
    design: {
      title: 'What I design',
      items: [
        {
          title: 'Design systems',
          text: 'I build these as working code in Storybook: tokens, components, full screens.',
          art: aboutArt(art, 'design-systems'),
          link: { label: 'See TenFore Golf', href: '#/work/tenfore-golf' },
        },
        {
          title: 'Web platforms',
          text: 'Booking flows, point of sale, a pet insurance marketplace and a publisher ad platform.',
          art: aboutArt(art, 'design-web-platforms'),
          link: { label: 'See Pawlicy Advisor', href: '#/showcase/pawlicy-advisor' },
        },
        {
          title: 'Mobile apps',
          text: 'iOS and Android apps, from a first release to the component library behind one.',
          art: aboutArt(art, 'design-mobile-apps'),
          link: { label: 'See One Bite', href: '#/showcase/one-bite' },
        },
        {
          title: 'New products',
          text: 'Minimum viable products and first releases, from concept to launch.',
          art: aboutArt(art, 'design-new-products'),
          link: { label: 'See Cheers Cash', href: '#/showcase/cheers-cash' },
        },
      ],
    },

    // Confirmed logos only (src/content/logos.ts). Which ones show is Justin's call.
    logos: { title: "Teams I've designed for", logos: ROLL_LOGOS },

    facts: {
      // Was "20 / years in technology"; changed at Justin's request on Dec 5 2026.
      label: 'Over a decade in design and technology',
      points: ['Started in high school', 'Mostly in sports: fantasy sports, sports media and golf', 'Now building design systems as working code'],
    },

    audiences: {
      title: "Who I've worked with",
      items: [
        {
          title: 'Startups',
          text: "I've worked directly with founders and executives at early-stage companies, on product strategy as well as design.",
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
      text: "I'm looking for a product design or design systems role: full-time, contract, fractional or contract-to-hire. Remote, and one that covers the whole run from concept to launch.",
      actions: [
        { label: 'Work', href: '#/work' },
        { label: 'Resume', href: '#/showcase/resume' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/girardjustin/' },
      ],
    },

    footer: "I'm a product designer in the Boston area, and a husband and dad of two.",

    order: HOME_DRAFT_ORDER,
  };
}

export const HOME_DRAFT = homeDraft();

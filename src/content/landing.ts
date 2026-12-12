import { createElement, type ComponentType } from 'react';
import { drawnIcon } from '@/components/landing/why-icons';
import { BotAvatar } from 'bot-avatars';

import type { LandingPageProps } from '@/components/landing/landing-page';

import { HAIRLINE_OPTIONS } from './about-summary';
import { HOME_DRAFT } from './home-draft';
import { JUSTIN_HEADER_PHOTO } from './justin-about';
import { LOGOS } from './logos';
import { OFF_SITE } from './legacy-site';
import { WORK_DEC_2026 } from './work-dec-2026';

/**
 * The landing page's content (the prototype's `#/`), Dec 3 2026.
 *
 * Copy, pasted as written:
 * - Project cards, "How I work" steps, "What I do" (ten items), footer line: the GJ Copywriter Agent
 *   (`Profile and Team/portfolio-home-copy-2026-12-03.md`), as in home-draft.ts.
 * - Header row, statement and caption, "Why Justin", the FAQs and the closing section: the GJ Resume
 *   Agent (`Profile and Team/portfolio-home-sections-copy-2026-12-03.md`, Walter detect 17/100).
 * - Headline "Product Designer": Justin's pick, on the Copywriter Agent's advice. The earlier
 *   headline is the line above the statement, as that agent suggested.
 * Justin's rules for this page: no numbers ("over a decade in design and technology" since Dec 4 2026), no funding or results.
 *
 * The Portfolio Agent's own words, all short labels: "See the work", "View resume", "Design system
 * case studies", the "See <project>" links, "FAQ", "What clients say", "Open the calendar" and the
 * calendar's name for screen readers.
 *
 * Client quotes are PLACEHOLDERS. Justin has real ones to send; none may be written for him.
 */

/**
 * The twelve logos Justin chose: companies he worked for directly, three reached through an agency,
 * and (Dec 3 2026, his words: "put in netflix, puma, get rid of tablelist and toweriq") Netflix and
 * Puma in place of Tablelist and TowerIQ. Puma was a campaign client at Inphantry, per his LinkedIn.
 * Netflix (Justin, checklist doc Dec 4 2026): "Contract through Mach27 for design systems production in Figma".
 */
const LOGO_IDS = [
  // Best known first (Justin, Dec 3 2026: "order these logos based on brand popularity"). The order is
  // the Portfolio Agent's judgement of how widely each name is known, not a measured ranking.
  'netflix',
  'puma',
  'draftkings',
  'webmd',
  'scholastic',
  'barstool-sports',
  'korn-ferry',
  'fusion-worldwide',
  'pawlicy-advisor',
  'tenfore-golf',
  'eventpipe',
  'nimbus',
];

const STEP_FIGURES = [
  HAIRLINE_OPTIONS['process-1-understand'][0],
  HAIRLINE_OPTIONS['process-2-map'][0],
  HAIRLINE_OPTIONS['process-3-system'][0],
  HAIRLINE_OPTIONS['process-4-prototype'][0],
  HAIRLINE_OPTIONS['process-5-handoff'][0],
];

/**
 * "How I work": the five step cards. Off the landing page since Dec 3 2026 (Justin: "store the design
 * work on storybook for the time being"); shown in Storybook under Landing Page / Step Cards.
 */
const NAV_LINKS = [
  { label: 'Work', href: '#/work' },
  { label: 'About', href: '#/about' },
  { label: 'Resume', href: '#/resume' },
];

export const LANDING_STEPS = {
  title: HOME_DRAFT.process.title,
  items: HOME_DRAFT.process.steps.map((step, i) => ({ title: step.title, text: step.text, figure: STEP_FIGURES[i] })),
};

/**
 * "What clients say": the pile of quote cards. Off the landing page since Dec 3 2026 (Justin removed
 * the section); shown in Storybook under Landing Page / Quote Pile. The quotes are PLACEHOLDERS:
 * Justin has real ones to send, and none may be written for him.
 */
export const LANDING_QUOTES = {
  title: 'What clients say',
  placeholder: true,
  quotes: Array.from({ length: 5 }, () => ({ quote: 'A client quote goes here.' })),
};

/**
 * "What I do" as the GJ Copywriter Agent's ten items (section 4b of its file), pasted as written.
 * The landing page now groups them into six cards; the ten stay here for the Offering List draft.
 * Item 7 has no project on the site yet, so it carries no link.
 */
export const WHAT_I_DO_TEN = {
  title: 'What I do',
  items: [
      {
        title: 'Product design',
        text: 'End-to-end user experience: user flows, information architecture, wireframes and visual design.',
        link: { label: 'See Pawlicy Advisor', href: '#/showcase/pawlicy-advisor' },
      },
      {
        title: 'Design systems',
        text: 'I build these as working code in Storybook: tokens, components, full screens.',
        link: { label: 'See TenFore Golf', href: '#/work/tenfore-golf' },
      },
      {
        title: 'Prototyping',
        text: 'Clickable prototypes made from the real components, so people review a link instead of a screenshot.',
        link: { label: 'See EventPipe', href: '#/showcase/eventpipe' },
      },
      {
        title: 'Web platforms',
        text: 'Booking flows, point of sale, a pet insurance marketplace and a publisher ad platform.',
        link: { label: 'See Nimbus', href: '#/work/nimbus' },
      },
      {
        title: 'Mobile apps',
        text: 'iOS and Android apps, from a first release to the component library behind one.',
        link: { label: 'See One Bite', href: '#/showcase/one-bite' },
      },
      {
        title: 'New products',
        text: 'Minimum viable products and first releases, from concept to launch.',
        link: { label: 'See EventPipe', href: '#/showcase/eventpipe' },
      },
      {
        title: 'Full applications',
        text: 'Working apps I build myself with AI assistance, like the live-scoring platform for a golf tournament I helped organize.',
      },
      {
        title: 'Branding',
        text: 'Brand identities, style guides and rebrands, for startups and for enterprise and agency clients.',
        link: { label: 'See TowerIQ', href: '#/showcase/toweriq' },
      },
      {
        title: 'Websites',
        text: 'Marketing websites and e-commerce sites, plus article templates and embeds for Webflow.',
        link: { label: 'See Fusion Worldwide', href: '#/showcase/fusion-worldwide' },
      },
      {
        title: 'Marketing design',
        text: 'Ad creative, email templates, marketing materials and an educational YouTube series.',
        link: { label: 'See Pawlicy Advisor', href: '#/showcase/pawlicy-advisor' },
      },
  ],
};

/** The avatar Justin made with bot-avatars (MIT), with his settings as given on Dec 3 2026. It fills the box it is put in. */
export const AVATAR = {
  type: 'circle',
  state: 'working',
  size: '100%',
  color: '#000000',
  brightness: 0.5,
  saturation: 0.5,
  shading: 'crisp',
  shadow: 0,
  highlight: 0,
  light: 0,
  rim: 0,
  depth: 0.2,
  jumpEvery: 0,
} as const;

/**
 * What each project on the page covered, from the master profile:
 * - Fusion Worldwide: the e-commerce site and sister websites, and the rebrand under one brand identity.
 * - Pawlicy Advisor: the pet insurance marketplace (a web platform).
 * - Cheers Cash: branding, and a web app, a Chrome extension and an iPhone app.
 * - TowerIQ: the brokerage app, a new brand identity and the marketing website.
 * - One Bite: the iOS app.
 * - Tablelist: the event and venue platform and its iOS and Android apps.
 * The placeholder card is a copy of TowerIQ and carries the same.
 */
const WORK_KINDS: Record<string, string[]> = {
  // The four projects of Dec 7 2026 (see work-dec-2026.ts): Nimbus is a product and its blog, Meraki a
  // website and an inventory app, ROAR an app, Rollin' Asia a website with its brand system.
  'nimbus-design-systems': ['applications', 'websites'],
  // EventPipe (Dec 8 2026): the Presto booking engine, the Admin app and Banner Lab.
  eventpipe: ['applications'],
  // Branding since Dec 8 2026 (Justin: "meraki is a branding project, remove tower iq and cheers, replace
  // with meraki, rollin asia and roar"): ROAR, Meraki and Rollin' Asia carry it; TowerIQ and Cheers Cash no longer do.
  roar: ['applications', 'branding'],
  'meraki-spa': ['websites', 'applications', 'branding'],
  'rollin-asia': ['websites', 'branding'],
  'fusion-worldwide': ['websites', 'branding'],
  'pawlicy-advisor': ['applications'],
  'cheers-cash': ['applications'],
  toweriq: ['applications', 'websites'],
  'one-bite': ['applications'],
  tablelist: ['applications'],
  placeholder: ['applications', 'websites', 'branding'],
};

/**
 * The Liniqo illustrations for the "What I do" cards (src/content/what-i-do-art.ts, kept by the
 * Liniqo illustrations session). Looked up, not imported, so the page still builds with the site's
 * own line figures if that file is ever taken out.
 */
const LINIQO_ART = Object.values(import.meta.glob<{ WHAT_I_DO_ART?: ComponentType<{ className?: string }>[] }>('./what-i-do-art.ts', { eager: true }))[0]?.WHAT_I_DO_ART;

/** The About page. */
const ABOUT = '#/about';

/** The tabs above the project cards, off on the page since Dec 8 2026 (still shown in Storybook). */
export const WORK_TABS = [{ label: 'All projects' }, { label: 'Websites', tag: 'websites' }, { label: 'Applications', tag: 'applications' }, { label: 'Branding', tag: 'branding' }];

export const LANDING: LandingPageProps = {
  // The bar that stays at the top of the window (Justin, Dec 3 2026): "GJ", which under the pointer
  // opens into his handle and is then deciphered into his name.
  nav: {
    brand: { short: 'GJ', via: 'Girardjustin', full: 'Justin Girard' },
    links: NAV_LINKS,
  },
  header: {
    name: 'Justin Girard',
    links: NAV_LINKS,
    // The first fact is Justin's wording (Dec 3 2026).
    // "Design systems" added Dec 4 2026 (Justin, in chat), so a laptop's first screen names the specialty.
    meta: ['Portfolio — 2027', 'Justin Girard', 'Everett, MA', 'Design systems'],
    headline: 'Product Designer',
    // On load the headline deciphers itself, then the avatar comes out from behind its last letter.
    reveal: 'cipher',
    // The headline's full stop: the avatar Justin made with bot-avatars (MIT), with his settings as
    // given on Dec 3 2026. Only the size differs: it follows the headline (his was 114px) so it fits
    // at any window width.
    stop: createElement(BotAvatar, AVATAR),
    stopSize: 0.3,
    // The avatar leaves a little room under itself to land in: this stands its landed body on the baseline.
    stopDrop: 0.05,
    // One photo, with Justin's caption (Dec 3 2026; before that, five as a fan of prints, which stay in
    // Storybook under Landing Page / Photo Fan).
    photo: { src: JUSTIN_HEADER_PHOTO.src, alt: JUSTIN_HEADER_PHOTO.alt, position: JUSTIN_HEADER_PHOTO.position },
    caption: JUSTIN_HEADER_PHOTO.caption,
    // Short, with no headline, and written for a founder or a recruiter (Justin, Dec 3 2026: "one or two
    // lines, no headline", then "targeted to a founder or recruiter ... high quality, speed, and low
    // cost"). The GJ Copywriter Agent's copy, pasted as written from section 11c of its file.
    // The greeting and its waving hand are Justin's (Dec 3 2026: "Hey, I'm Justin with a animated wave emoji").
    // Dec 4 2026, Justin's "Yes" in the hiring-auditor's checklist (Q2b), then (same day, in chat) the
    // Copywriter Agent's sharper statement, built from his note about static images: the line and the statement
    // below replace "High-quality design shouldn't need a big team or a big budget. I bring the ideas
    // and the design, fast." The GJ Copywriter Agent's copy, pasted as written (positioning block).
    line: 'Design systems, built as working code.',
    statement: {
      title: "Hey, I'm Justin",
      wave: true,
      text: 'I design products and build their design systems as working code. Your team gets a working prototype to click through instead of a series of static images, so the product can be validated sooner.',
    },
    // Two buttons, in Justin's words (Dec 3 2026): "View Work and About Me as the two button links in the
    // hero". The "More about me" link after the statement is gone; the resume stays in the nav.
    actions: [
      { label: 'View Work', href: '#/work' },
      { label: 'About Me', href: '#/about' },
    ],
  },

  // The cards carry the kinds of work each project covered, for the tabs above them (Justin, Dec 3
  // 2026, after the tabs on cuberto.com/projects). Kinds are from the master profile: see WORK_KINDS.
  work: {
    ...HOME_DRAFT.work!,
    // Ten projects: the four of Dec 7 2026 first, then the six of the launch, with the tabs back (Justin,
    // Dec 7 2026: "i think we will need to bring back the switcher or tabs for the case study work on the
    // home page as well"). The six went up on Dec 3 as a 3x2 grid with no tabs ("hide these tabs or
    // switchers for the time being"). The placeholder card is left out. Four across (Justin, Dec 7 2026:
    // "for selected work thumbnails, can we do 4 case studies per row ?").
    items: [
      ...WORK_DEC_2026.map((p) => ({ id: p.id, name: p.name, category: p.category, href: `#/showcase/${p.id}`, image: { src: p.cover.src, alt: p.cover.alt, position: p.cover.position } })),
      // Cheers Cash is off the site since Dec 8 2026 (OFF_SITE in legacy-site.ts).
      ...HOME_DRAFT.work!.items.filter((item) => item.id !== 'placeholder' && !OFF_SITE.has(item.id)),
    ].map((item) => ({ ...item, tags: WORK_KINDS[item.id] ?? [] })),
    perRow: 4,
    // A small button beside the name on the grown card (Justin, Dec 3 2026: "make sure to add in a View Project").
    action: 'View Project',
    // The tabs are off for now (Justin, Dec 8 2026: "lets get rid of these for the time being"). To bring them
    // back, set `filters: WORK_TABS`; the projects keep their kinds in WORK_KINDS.
    // No links under the cards (Justin, Dec 3 2026: "remove these links", of the design system case studies).
    more: undefined,
  },

  logos: {
    title: "Teams I've designed for",
    logos: LOGO_IDS.map((id) => LOGOS.find((logo) => logo.id === id)!),
  },

  // "What I do" as a head and six cards (Justin, Dec 3 2026: "6 general categories that what i do
  // encapsulates", then "more aspirational for a ideal relationship"). The GJ Copywriter Agent's
  // copy, pasted as written from section 4d of its file (Profile and Team/
  // portfolio-home-copy-2026-12-03.md), which replaced 4c, with card 5 from section 4j, which revised 4h (Justin
  // asked for "something with Design Management" and chose this "Design operations" version over
  // the Marketing ones in 4f and 4g on Dec 3 2026) and card 6 from section 4i (Justin: "Can we
  // change it to be SEO and Conversion Focused"; the SEO sentence is his own answer on what SEO work
  // he has done, recorded in the master profile, section 8). The pill is Justin's own phrase. The
  // pictures are Liniqo illustrations where this checkout has them (`art`), else the site's own
  // line figures (`figure`).
  design: {
    title: 'What I do',
    intro: 'I work with founders and product teams as a design partner for the whole job: product strategy, brand, product design, design systems and the build.',
    label: 'End-to-end product designer',
    statement:
      "I'd rather start from a goal than a list of screens. Tell me you need a first version in front of customers, and I'll propose the plan. Once you approve it, I carry it from brand direction to a deployed application, building with AI agents.",
    // Justin's label for the dock of apps he works in (Dec 3 2026).
    tools: { title: 'Tools I use' },
    // Pictures by card, when there are any: they take the place of each card's `figure`.
    art: LINIQO_ART,
    items: [
      {
        title: 'Strategy and product',
        text: 'I work with founders and executives on product strategy, then own the user experience end to end: user flows, information architecture, wireframes and visual design. That includes minimum viable products and first releases.',
        // Links point to the newer case study work since Dec 9 2026 (Justin: "update all the links ... with all new more
        // up to date case study work"). ROAR: an app he took from strategy to a friends beta (Oct 9 – Nov 25 2026).
        link: { label: 'See ROAR', href: '#/showcase/roar' },
        figure: 'loupe',
      },
      {
        title: 'Design systems',
        text: 'I build these as working code in Storybook: tokens, reusable components and patterns, full screens. What gets designed and what gets built start from the same components, so the product stays consistent.',
        // Every link here opens one of the case studies in Selected work (Justin, Dec 3 2026). He chose
        // Fusion Worldwide for this card and Cheers Cash for the next, in place of TenFore Golf and EventPipe,
        // which were not on the site then. Since Dec 8 2026 the next card opens EventPipe: Cheers Cash came off the site.
        // Nimbus since Dec 9 2026: he led its design systems, product and blog, both as working code in Storybook.
        link: { label: 'See Nimbus', href: '#/showcase/nimbus-design-systems' },
        figure: 'exploded',
      },
      {
        title: 'Prototypes and apps',
        text: "Prototypes in code, made from the real components, so product and engineering can try an idea before it's built. I also build full working apps with AI agents, in Claude Code.",
        link: { label: 'See EventPipe', href: '#/showcase/eventpipe' },
        figure: 'laptop',
      },
      {
        title: 'Web and mobile',
        // Market-language edits by the GJ Copywriter Agent approved by Justin on Dec 12 2026 (Profile and Team/site-copy-market-language-2026-12-12.md) on the Design systems, Prototypes and apps, Strategy and product, and SEO and research cards.
        // Rewritten for the project it opens (Justin, Dec 9 2026: "Rewrite the card for Meraki"). The GJ Copywriter
        // Agent's text, as written (Profile and Team/what-i-do-web-mobile-meraki-2026-12-09.md).
        text: 'For Meraki Spa, a spa and nail salon, I designed and built the website on a design system of its own. I also made an inventory app for the salon that works on a phone or a laptop.',
        link: { label: 'See Meraki Spa', href: '#/showcase/meraki-spa' },
        figure: 'phone',
      },
      {
        title: 'Design operations',
        text: "A ticket process worked out with project managers, weekly review cycles and handoff to developers: that's how I kept the design work moving at Fusion Worldwide. At Pawlicy Advisor I ran the design reviews, stakeholder workshops and design sprints as well.",
        // Stays Fusion Worldwide: the card's own words name Fusion Worldwide and Pawlicy Advisor.
        link: { label: 'See Fusion Worldwide', href: '#/showcase/fusion-worldwide' },
        figure: 'format',
      },
      {
        title: 'SEO and research',
        text: 'For search, I do keyword research, on-page changes and technical fixes. For the product, I run customer surveys and user interviews, then check the design with usability testing.',
        // Stays Pawlicy Advisor, where the surveys and interviews were: the master profile names no client for SEO
        // work, so no newer project is linked as SEO.
        link: { label: 'See Pawlicy Advisor', href: '#/showcase/pawlicy-advisor' },
        figure: 'hub',
      },
    ],
  },

  // "Why Justin": the GJ Copywriter Agent's text and statement cards (section 10 of its file, "speed
  // and small teams"), pasted as written. Justin asked for the change in that session on Dec 3 2026;
  // it replaced the GJ Resume Agent's earlier text. The figure card is unchanged.
  why: {
    label: 'Why Justin',
    text: "I've worked directly with founders and executives at early-stage companies, on very small teams. I know what it's like to work alone on an early-stage product. So I work fast, keep the design lean and research the engineering as well as the design. I plan for what's easiest for developers to build, and hand it over as components they can click.",
    cards: [
      // Every card leads to About (Justin, Dec 3 2026: "link to the about section ... for all of them").
      // The icons were made for these five cards with Higgsfield (Justin's request, Dec 3 2026) and draw themselves in.
      // Was the figure card "20 / years in technology"; Justin chose this statement card on Dec 5 2026 (relayed by the hiring-auditor).
      { kind: 'statement', text: "Over a decade in design and technology", icon: drawnIcon('years'), drawn: true, href: ABOUT },
      { kind: 'statement', text: "I run the reviews, workshops and design sprints", icon: drawnIcon('founders'), drawn: true, href: ABOUT },
      { kind: 'statement', text: "I help very small teams get a lot done", icon: drawnIcon('layers'), drawn: true, href: ABOUT },
      { kind: 'statement', text: "I partner with project managers to protect quality within scope, cost and time", icon: drawnIcon('triangle'), drawn: true, href: ABOUT },
      { kind: 'statement', text: "I prototype in code, fast, with the newest AI tools", icon: drawnIcon('prototype'), drawn: true, href: ABOUT },
    ],
  },

  faq: {
    // Justin's wording (Dec 3 2026).
    title: 'Questions and Answers',
    // The GJ Copywriter Agent's pick, pasted as written (section 4e of its file; two alternates are there).
    intro: 'The questions I get asked most. Sadly, none of them are about my golf game.',
    // The first answer opens by itself when the section arrives, to show that the rows open (Justin, Dec 3 2026).
    openOnArrival: 0,
    items: [
      {
        question: 'What kind of role are you looking for?',
        answer:
          "A remote product design or design systems role: full-time, contract, fractional or contract-to-hire. The titles I'm looking at are Senior Product Designer, Product Designer, Design Technologist, Design Systems Designer and Founding Designer. I want a role that covers the whole run from concept to launch.",
      },
      {
        question: 'Where are you based, and do you work remotely?',
        answer: "I live in the Boston area and work remotely, and I'm only looking at remote roles. Earlier in my career I worked on-site in Boston, at DraftKings.",
      },
      {
        question: 'Do you design in code?',
        answer:
          "Yes. I prototype and build design systems as working code, documented in Storybook. Depending on the team, that's React and TypeScript with Tailwind CSS, MUI or Untitled UI, or Vue with Quasar. Design tokens come out of Figma and into the code, so design and code share one set of values.",
      },
      {
        question: 'How do you use AI tools?',
        answer:
          "I build with AI assistance, in Claude Code. That's how I turn a design system into working components and clickable prototypes, and how I've built full apps of my own. For EventPipe I prototyped an AI-assisted tool for creating branded booking pages.",
      },
      {
        question: "What's your design systems experience?",
        answer:
          "It's most of my recent work. I've built design systems for EventPipe and Nimbus, with clickable prototypes made from the same components. Before that I set up one design system across the Fusion Worldwide, Rocketchips and Prosemi websites, and built the component library for the DraftKings Android Fantasy Sports app on Material Design.",
      },
      {
        question: 'What industries have you worked in?',
        answer:
          "Pet and commercial insurance, event booking, publisher advertising and B2B e-commerce, as well as fantasy sports at DraftKings, sports media at Barstool Sports and golf at TenFore Golf. I've also worked with enterprise clients in healthcare, financial services and education through an agency.",
      },
      {
        question: 'How do you work with product and engineering?',
        answer:
          'I start with whoever owns the product and bring them something they can click. Feedback goes into the prototype, and once product approves a design, I work with the developers on handoff. At Fusion Worldwide I also worked with project managers to streamline the design ticket process and set up weekly review cycles.',
      },
      {
        question: 'Do you do brand work too?',
        answer:
          'Yes. Through an agency I made brand identities, style guides and component libraries for enterprise clients. For TowerIQ, a commercial insurance startup, I created a new brand identity, marketing website and pitch decks.',
      },
    ],
  },

  booking: {
    title: 'Have a role in mind?',
    text: 'Pick a time on my calendar and we can talk through the role, the team and the work.',
    // The booking page embedded on girardjustin.com.
    calLink: 'girardjustin/30min',
    calTitle: 'Booking calendar for a call with Justin Girard',
    // The same avatar as the headline's, turned white for the dark ground (the whole drawing is
    // inverted, so its eyes turn dark), with the same motion.
    mark: createElement('div', { className: 'size-full invert' }, createElement(BotAvatar, AVATAR)),
    // Justin's public contact address and profiles, as he gave them on Dec 3 2026 for this spot.
    email: 'hello@girardjustin.com',
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/girardjustin/', icon: 'linkedin' },
      { label: 'Instagram', href: 'https://www.instagram.com/girardjustin', icon: 'instagram' },
      { label: 'X', href: 'https://x.com/girardjustin', icon: 'x' },
      { label: 'GitHub', href: 'https://github.com/girardjustin1', icon: 'github' },
    ],
  },
};


import type { AboutPageProps } from '@/components/landing/about-page';
import { drawnIcon } from '@/components/landing/why-icons';

import maTicketMark from '@/assets/logos/color/ma-ticket-winners.svg';
import schoolLogo from '@/assets/logos/color/new-england-institute-of-art.png';
import seaCupBadge from '@/assets/logos/color/sea-cup-2026-badge.png';

import { JUSTIN_TABLE_OBJECTS, justinPhotos } from './justin-about';
import { JUSTIN_RESUME } from './justin-resume';
import { AVATAR, LANDING } from './landing';

/** The words of one angle on the page's opening: its headline, the sentence under it and the introduction. */
export type AboutAngle = { name: string; hero: AboutPageProps['hero']; intro: AboutPageProps['intro'] };

/**
 * The About page's words: the GJ Copywriter Agent's copy deck of Dec 3 2026 (Profile and Team/
 * portfolio-about-copy-2026-12-03.md), pasted as written by script. Do not edit wording here: change
 * the deck first. A DRAFT for Justin to review; nothing is published.
 *
 * The opening comes in three angles. The first is the one the Copywriter Agent recommends and the
 * one on the page; the others are in Storybook (Landing Page / About Page) to compare. Justin has
 * not yet said which goes live, whether the five values read as his, or whether the site asks for a
 * full-time role, contract work or both (the two reader blocks and the closing title assume both).
 */
export const ABOUT_ANGLES: AboutAngle[] = [
  {
    name: "Hands-on and on the team",
    hero: { title: "Hands-on, and better on a team", text: "I'm Justin Girard, a product designer who does the design and the build himself and runs the reviews that keep a team moving." },
    intro: { label: "About me", paragraphs: [
      "I've been working in technology for 20 years. I started early, in high school, and haven't looked back. Most of it has been in sports. I've worked directly with founders and executives at early-stage companies, on very small teams, and I know what it's like to work alone on an early-stage product.",
      "So I'm used to doing the work myself: the flows, the screens, the design system and the prototypes, built as working code. I'm also the one who runs the design reviews, the stakeholder workshops and the design sprints, so the team sees the work early.",
    ] },
  },
  {
    name: "The design partner",
    hero: { title: "A design partner for small teams", text: "I'm Justin Girard, a product designer who works directly with founders, from product strategy through brand and design to working code." },
    intro: { label: "About me", paragraphs: [
      "I've worked directly with founders and executives at early-stage companies, on very small teams. I know what it's like to work alone on an early-stage product.",
      "That's why I cover more than the screens. I work on product strategy with whoever owns the product, then the brand, the design, the design system and the prototypes, which I build as working code with AI assistance. Tell me the goal, I'll propose the plan, and you approve it before I build.",
    ] },
  },
  {
    name: "The maker",
    hero: { title: "I love making things", text: "I'm Justin Girard, a product designer, husband and dad of two who has been building with technology since high school." },
    intro: { label: "About me", paragraphs: [
      "I started early with technology, in high school, and haven't looked back. It's been 20 years. Most of my work has been in sports: fantasy sports, sports media and, these days, golf.",
      "I love making things, so if I get an idea for an app I build it to try it out. I work the same way on a team. I build the design system and the prototypes as working code, so people get something they can click early, and I run the reviews where we decide what to change.",
    ] },
  },
];

/** The drawings made for the five convictions, in their order; drawn large, so with lighter lines. */
const CONVICTION_ART = (['show', 'decide', 'plain', 'lean', 'learn'] as const).map((name) => drawnIcon(name, 0.55));

/**
 * Resume bullets held back from this page, by a few words each contains. The Copywriter Agent
 * flagged them (deck, section E): they name people, investors, partner venues or agency clients,
 * carry counts that are out of date, say the Crane design system "ships in" an app, or rest on raw
 * LinkedIn only. They are the GJ Resume Agent's to fix in the master, so the page and the PDF stay
 * the same; until then they are hidden here, not reworded. Tablelist's location is held back for
 * the same reason. The Resume Agent has since fixed Fusion Worldwide's and Tablelist's bullets in the
 * master (Dec 3 2026), so nothing of theirs is hidden any more.
 */
const HELD_BACK: Record<string, string[]> = {
  'Mondo (Addison Group)': ['10 enterprise and agency clients'],
  TowerIQ: ['investors including'],
  'Barstool Sports': ['Erika Nardini'],
  // Held on the two-page resume too (hiring-auditor F-09, Dec 4 2026): "Fixed WCAG" breaks the master
  // profile's no-production-WCAG-claim rule, and nothing more about EventPipe shows until Justin says
  // he may still show that work.
  EventPipe: ['Presto Brand Studio', 'EventPipe blog design system', 'Fixed WCAG 2.1 AA'],
};

/** Skills and tools on this page, strategy first. Terms from the master profile, section 8. */
const SKILL_GROUPS = [
  { label: 'Strategy and research', items: ['User research', 'User interviews', 'Workshop facilitation', 'Design sprints', 'Design reviews', 'Story mapping', 'Service design', 'Design thinking', 'SEO'] },
  { label: 'Design', items: ['Design systems', 'Interaction design', 'Prototyping and testing', 'UI/UX', 'Visual design', 'Mobile design (iOS and Android)', 'Responsive design', 'Accessibility (WCAG AA)'] },
  { label: 'Build and AI', items: ['AI-assisted development with Claude Code', 'Storybook', 'React 19', 'TypeScript', 'Vue 3', 'Tailwind CSS v4', 'Design tokens', 'Figma', 'Webflow', 'Optimizely', 'Heap Analytics'] },
];

/**
 * The roles on this page, in Justin's order (Dec 3 2026: "remove tenfore golf from this. make
 * eventpipe the most recent job at the top"): EventPipe first, TenFore Golf left off, the rest as
 * the resume has them.
 */
const ON_THE_PAGE = [
  ...JUSTIN_RESUME.experience.filter((role) => role.company === 'EventPipe'),
  ...JUSTIN_RESUME.experience.filter((role) => role.company !== 'EventPipe' && role.company !== 'TenFore Golf'),
];

/**
 * Places to see a role's work, by company: a live site or a hosted Storybook, public ones only, and
 * never code (Justin: "no code links, and please always include the storybook links"). Nimbus: the blog design kit he built for
 * their Webflow site (github.com/girardjustin1/nimbus-webflow), whose Storybook is hosted in public.
 */
const ROLE_LINKS: Record<string, { label: string; href: string }[]> = {
  // Justin gave these on Dec 3 2026: EventPipe's two design systems as hosted Storybooks, and the
  // live sites of Fusion Worldwide and Pawlicy Advisor.
  EventPipe: [
    { label: 'View Presto 2026 Storybook', href: 'https://epprestodesign.github.io/presto-2026/?path=/docs/start-here-overview--docs' },
    { label: 'View EventPipe Storybook', href: 'https://epprestodesign.github.io/eventpipe-prototype-ds/?path=/docs/start-here-overview--docs' },
  ],
  'Fusion Worldwide': [{ label: 'Visit site', href: 'https://www.fusionww.com/' }],
  'Pawlicy Advisor': [{ label: 'Visit site', href: 'https://www.pawlicy.com/' }],
  // The One Bite app on the App Store (Justin gave the address and the words, Dec 3 2026).
  'Barstool Sports': [{ label: 'Download One Bite App', href: 'https://apps.apple.com/us/app/one-bite-by-barstool-sports/id1356660515' }],
  'DraftKings, Inc.': [{ label: 'Visit site', href: 'https://draftkings.com/' }],
  // The Tablelist app on the App Store.
  Tablelist: [{ label: 'Download Tablelist App', href: 'https://apps.apple.com/us/app/tablelist/id634444177' }],
  // The live blog and the blog kit's Storybook (Justin, checklist doc Q12, Dec 4 2026: he did the design and
  // the Webflow development, including a Rich Text Editor design system for the content team).
  Nimbus: [
    { label: 'Visit blog', href: 'https://www.nimbus.co/news' },
    { label: 'View Storybook', href: 'https://girardjustin1.github.io/nimbus-webflow/?path=/docs/overview--docs' },
  ],
};

const ROLES = ON_THE_PAGE.map((role) => ({
  ...role,
  links: ROLE_LINKS[role.company],
  location: role.company === 'Tablelist' ? undefined : role.location,
  bullets: role.bullets.filter((bullet) => !(HELD_BACK[role.company] ?? []).some((words) => bullet.includes(words))),
}));

/**
 * The About page (Justin, Dec 3 2026): in the home page's type, selling him as a designer and as a
 * fit for a team, with his resume folded in. The work history is the resume content already on the
 * site, word for word (src/content/justin-resume.ts, from Resume-Master/master-experience.md), less
 * the bullets held back above.
 */
export const ABOUT_PAGE: AboutPageProps = {
  nav: LANDING.nav,
  // Above the headline: his avatar, and four friends who pop out round it, different on every visit
  // (Justin, Dec 3 2026: "add this guy at the top of the headline ... cutely animate in 4 other
  // characters ... randomize the looks however you like but just colors and shapes in the same style").
  // Hovering "team" in the headline (Justin, Dec 3 2026: "a gradient shimmer matching these avatars ... have
  // them jump up in the air ... show confetti as well ... only do this once per page load").
  hero: { ...ABOUT_ANGLES[0].hero, crew: { lead: AVATAR }, cheer: { word: 'team' } },
  // Six prints at the top (Justin, Dec 3 2026: "Lets go with 6 aimegs and allow me to drag the photos and
  // leave them wherever i want in this hero"): each can be moved anywhere on the table and left there.
  // The caption is the deck's, from section F.
  photos: justinPhotos('beach', 'canopy', 'sunset', 'kiss', 'studio', 'shore'),
  photosCaption: "The Girard family",
  // Things that say who he is, cut out and scattered on the page round the prints; each can be moved.
  objects: JUSTIN_TABLE_OBJECTS,
  intro: ABOUT_ANGLES[0].intro,
  // Convictions (Justin, Dec 3 2026: "can we change What you get working with me to convictions"):
  // the deck's section C2, which replaced C. Each has a drawing made with Higgsfield from the picture the
  // Copywriter Agent wrote for it.
  values: {
    title: "Convictions",
    items: [
      { name: "Show it early", text: "Work gets better when the team sees it while it can still change. I share a link people can click through, and I run the reviews, workshops and design sprints where we change it.", icon: CONVICTION_ART[0] },
      { name: "The decision is yours", text: "The people who own the product make the decisions. I bring options and a recommendation, and I say which one I'd pick.", icon: CONVICTION_ART[1] },
      { name: "Say it plainly", text: "Nobody should have to guess what they're looking at. I say what's a prototype and what's production, where AI helped me build it, and when something won't fit the scope, cost or time.", icon: CONVICTION_ART[2] },
      { name: "Keep it lean", text: "A very small team can get a lot done if the design stays lean. I've worked alone on early-stage products, so I plan for what's easiest for developers to build.", icon: CONVICTION_ART[3] },
      { name: "Build to learn", text: "The way to learn a tool is to build something with it. I test new AI tools on my own projects first, then bring what works into the job.", icon: CONVICTION_ART[4] },
    ],
  },
  readers: [
    { icon: drawnIcon('team'), title: "If you're building a team", text: "You get an individual contributor who is happy working alone and better with a team. I do the flows, screens, design system and prototypes myself, and I run reviews, workshops and sprints with product, project managers and engineering. I'm open to a full-time, remote role." },
    { icon: drawnIcon('partner'), title: "If you need a design partner", text: "You get a designer who covers product strategy, brand, product design, design systems and prototypes in working code. Tell me the goal, I'll propose the plan, and you approve it before I build. I take contract and fractional work, remotely." },
  ],
  experience: {
    title: "Experience",
    // The deck's second line for this section (section E), written after the roles became a timeline with
    // EventPipe first: it says nothing about the order of the rows.
    text: "Contract design work most recently. Before that: startups, sports media and freelance for enterprise and agency clients.",
    roles: ROLES,
    // Strategy first (Justin, Dec 3 2026: "can we make these more strategy focused"). Every term is one the
    // master profile lists (section 8); only the three group names are new. The resume's own flat list
    // (JUSTIN_RESUME.skills) is unchanged: that is the Resume Agent's.
    skills: { label: 'Skills and tools', groups: SKILL_GROUPS },
    // With the school's own logo (Justin, Dec 3 2026: "can you find a logo for my old school"): the red
    // "Ai" mark from its logo, as the transcript service Parchment shows it for the school (it closed in 2017).
    education: JUSTIN_RESUME.education && {
      label: 'Education',
      items: JUSTIN_RESUME.education.map((item) => (item.school === 'The New England Institute of Art' ? { ...item, logo: { src: schoolLogo, alt: 'The New England Institute of Art logo: a red Ai' } } : item)),
    },
    // The resume itself is a click away (Justin, Dec 3 2026: "add a view resume button ... that will link to
    // #/showcase/resume", an address he then shortened to #/resume): its two pages, with the PDF to download there.
    link: { label: 'View Resume', href: '#/resume' },
    download: undefined,
  },
  // Side projects (Justin, Dec 3 2026: "can we do some side projects listings ... with descriptions related
  // to those personal design and dev projects"). The Copywriter Agent's copy, pasted as written from
  // section S of the deck. The third project's name is Justin's ("Lets call this MA Ticket Winners");
  // the deck and the site itself call it MA Scratch Claims Explorer.
  // Links, as he then asked ("no code links, and please always include the storybook links"): each
  // card has its site and its Storybook, and none links to code. Every site link reads "Visit site", the
  // third one too at his word (the deck had "View demo" for it, since the public version runs on made-up data). The Storybook addresses come from the
  // projects' own deployments: SEA Cup 2026's and MA Ticket Winners' are public, ROAR's is behind a login.
  projects: {
    title: "Side projects",
    text: "Apps I designed and built on my own time, with AI assistance, to try an idea out.",
    items: [
      {
        name: "SEA Cup 2026",
        text: "I helped organize a golf tournament, so I built the platform for it. Players signed up, picked a team, got their pairings by email and kept score on their phones while the leaderboard updated live.",
        stack: "Built with: Next.js, Clerk, Supabase, Resend, Storybook",
        // The event's own badge, from its site (Justin gave the address of the file).
        logo: { src: seaCupBadge, alt: 'SEA Cup 2026 logo: a gold trophy in a red, white and blue ring' },
        links: [{ label: "Visit site", href: "https://seacup2026.com/" }, { label: 'View Storybook', href: 'https://seacup-storybook.vercel.app/' }],
      },
      {
        name: "ROAR",
        text: "A sports picks app I built to pull expert picks, live odds and community takes into one place, so you can tail or fade a call. It's a working app you can sign up for.",
        stack: "Built with: React, MUI, Clerk, Supabase, Storybook",
        logoId: "roar",
        // ROAR's own blue (the app's primary colour, read from roarbet.app), as Justin asked.
        logoColor: '#2F4BFF',
        // Justin's two ROAR addresses (checklist doc, Dec 4 2026): the production app and the Storybook's
        // welcome page. The Storybook still asks for a Vercel login (checked Dec 4 2026): a visitor cannot
        // open it until Vercel Deployment Protection is turned off for that project.
        links: [{ label: "Visit site", href: "https://www.roarbet.app/" }, { label: 'View Storybook', href: 'https://roar-storybook.vercel.app/?path=/docs/overview-welcome--docs' }],
      },
      {
        name: "MA Ticket Winners",
        // A mark made for it with Higgsfield (Justin, Dec 3 2026: "a better logo, more airbnb style with a
        // scatch ticket"): a rounded ticket with a scratched patch showing a star, and a coin. It replaced a
        // first, solid mark (kept in the logo registry).
        logo: { src: maTicketMark, alt: 'MA Ticket Winners logo: a scratch ticket with a star under the scratched patch, and a coin' },
        text: "I wanted to see how Massachusetts scratch-ticket claims line up with Census tract income, geography, game and date, so I built a dashboard. It describes and never predicts, and the public demo uses made-up data.",
        stack: "Built with: React, TypeScript, Tailwind CSS, Python, Storybook",
        links: [{ label: "Visit site", href: "https://girardjustin1.github.io/ma-scratch-2026/" }, { label: 'View Storybook', href: 'https://girardjustin1.github.io/ma-scratch-2026/storybook/' }],
      },
    ],
  },
  // "Away from work" (deck, section F) came off the page at Justin's word (Dec 3 2026: "can you get rid of
  // this"). The words stay in the deck.
  outside: undefined,
  // The title and the line under it are this page's own (deck, section G): they speak to a project as well as a role.
  booking: { ...LANDING.booking, title: "Have a role or a project in mind?", text: "Pick a time on my calendar and we can talk through what you're building and where I'd fit." },
};

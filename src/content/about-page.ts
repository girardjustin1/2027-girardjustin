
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
    // Rewritten Dec 14 2026 for the agent-enabled direction: Option 3 of the GJ Copywriter Agent's about-hero round 1
    // (Profile and Team/gj-voice-pass/about-hero-copy-round1-2026-12-14.md), pasted as written. Justin: "3: The whole team on the same page".
    hero: { title: "The whole team on the same page", text: "I'm Justin Girard, a product designer who keeps one design system as the source of truth, so the agents, your engineers and I are all working from the same thing." },
    intro: { label: "About me", paragraphs: [
      "I started early with technology, in high school, and haven't looked back. That's over a decade in design and technology now. I've worked directly with founders and executives at early-stage companies, on very small teams, and I know what it's like to work alone on an early-stage product.",
      "On those teams the flows, the screens and the design system were mine. I ran the design reviews, stakeholder workshops and design sprints too, so everyone saw the work early. Today Storybook is where it all lives. The AI agents build from it and report back to me there, visually, and I start simple and add the complexity a layer at a time.",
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
      "I started early with technology, in high school, and haven't looked back. I've worked in design and technology for over a decade.",
      "I love making things, so if I get an idea for an app I build it to try it out. I work the same way on a team. I build the design system and the prototypes as working code, so people get something they can click early, and I run the reviews where we decide what to change.",
    ] },
  },
];

/** The drawings made for the five convictions, in their order; drawn large, so with lighter lines. */
const CONVICTION_ART = (['show', 'decide', 'plain', 'lean', 'learn'] as const).map((name) => drawnIcon(name, 0.55));

/**
 * No results on this page (hiring-auditor's call, Dec 4 2026, after Justin deferred to it in his checklist
 * doc, Q16b; it follows his Dec 1 rule that About carries no result numbers). Each role shows the GJ Resume
 * Agent's one-line company description from the two-page resume, word for word, in place of its bullets;
 * the numbers are a click away on the resume (#/resume, the "View Resume" button below the roles).
 */
// Pinned to the live text on Dec 22 2026: the Revision 50 resume went live on its own while site copy was out of scope
// (Justin: "lets take this out of scope for now"), so this page keeps the one-liners it showed before.
const COMPANY_LINE: Record<string, string> = {
  "Self-employed": "Client websites, started alongside EventPipe and Nimbus; a Meraki Spa inventory app is in progress.",
  "Nimbus": "Concurrent contract; publisher ad platform, design systems for its product and blog, both in daily use.",
  "EventPipe": "Full-time; event hotel booking platform. Its design systems for the core back-end app and the Presto white-label booking engine are both in daily use; a Presto ticketing feature was designed but not built.",
  "Fusion Worldwide": "Electronic components distributor for OEMs and contract manufacturers, with sister brands Rocketchips and Prosemi.",
  "Mondo (Addison Group)": "Agency placing freelance product designers with enterprise and agency clients.",
  "Pawlicy Advisor": "Consumer pet insurance marketplace, joined as employee number three.",
  "TowerIQ": "Freelance, alongside Barstool; insurance brokerage, acquired by ReSource Pro in 2022.",
  "Barstool Sports": "Sports media company; the One Bite iOS app, incubator projects and e-commerce.",
  "DraftKings, Inc.": "Fantasy sports company; the new Android Fantasy Sports app, on-site in Boston.",
  "Tablelist": "Event and venue discovery platform for bottle service, ticketing and reservations.",
};

/** Skills and tools on this page, strategy first. Terms from the master profile, section 8. */
const SKILL_GROUPS = [
  { label: 'Strategy and research', items: ['User research', 'User interviews', 'Workshop facilitation', 'Design sprints', 'Design reviews', 'Service design', 'Design thinking', 'SEO'] },
  { label: 'Design', items: ['Design systems', 'Interaction design', 'Prototyping and testing', 'UI/UX', 'Visual design', 'Mobile design (iOS and Android)', 'Responsive design', 'Accessibility (WCAG AA)'] },
  { label: 'Build and AI', items: ['AI-assisted development with Claude Code', 'Storybook', 'React 19', 'TypeScript', 'Vue 3', 'Tailwind CSS v4', 'Design tokens', 'Figma', 'Webflow', 'Optimizely', 'Heap Analytics'] },
];

/**
 * The roles on this page, in Justin's order (Dec 3 2026: "remove tenfore golf from this. make
 * eventpipe the most recent job at the top"): EventPipe first, TenFore Golf left off, the rest as
 * the resume has them.
 */
// His freelance work (2026 to present) now leads, then EventPipe (Justin, Dec 8 2026: "can you change the
// order of these", of those two; until then EventPipe was first, his Dec 4 call), then the rest as the
// resume has them.
const FIRST = ['Self-employed', 'EventPipe'];
const ON_THE_PAGE = [
  ...FIRST.flatMap((company) => JUSTIN_RESUME.experience.filter((role) => role.company === company)),
  ...JUSTIN_RESUME.experience.filter((role) => !FIRST.includes(role.company) && role.company !== 'TenFore Golf'),
];

/**
 * Places to see a role's work, by company: a live site or a hosted Storybook, public ones only, and
 * never code (Justin: "no code links, and please always include the storybook links"). Nimbus: the blog design kit he built for
 * their Webflow site (github.com/girardjustin1/nimbus-webflow), whose Storybook is hosted in public.
 */
const ROLE_LINKS: Record<string, { label: string; href: string }[]> = {
  // Justin gave these on Dec 3 2026: EventPipe's two design systems as hosted Storybooks, and the
  // live sites of Fusion Worldwide and Pawlicy Advisor.
  // The case study came first on Dec 9 2026 (Justin: "link to new case study work"), from the Eventpipe Case Study
  // session's new public Storybook (girardjustin1/eventpipe-design-work-2026), which uses invented sample data. It is the
  // only link since then: the two epprestodesign Storybooks show real names, so they stay unlinked (his pick, Dec 9).
  EventPipe: [
    { label: 'Read the EventPipe case study', href: 'https://girardjustin1.github.io/eventpipe-design-work-2026/?path=/docs/start-here-overview--docs' },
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
  about: COMPANY_LINE[role.company],
  bullets: [],
}));

/**
 * The About page (Justin, Dec 3 2026): in the home page's type, selling him as a designer and as a
 * fit for a team, with his resume folded in. The work history is the resume content already on the
 * site, word for word (src/content/justin-resume.ts, from Resume-Master/master-experience.md), less
 * the bullets held back above.
 */
// The rest of the page (reader blocks, two convictions, the side projects line) rewritten Dec 14 2026 for the agent-enabled
// direction: option A of the GJ Copywriter Agent's about-rest round 1 (Profile and Team/gj-voice-pass/about-rest-copy-round1-2026-12-14.md).
export const ABOUT_PAGE: AboutPageProps = {
  nav: LANDING.nav,
  // Above the headline: his avatar, and four friends who pop out round it, different on every visit
  // (Justin, Dec 3 2026: "add this guy at the top of the headline ... cutely animate in 4 other
  // characters ... randomize the looks however you like but just colors and shapes in the same style").
  // Hovering "team" in the headline (Justin, Dec 3 2026: "a gradient shimmer matching these avatars ... have
  // them jump up in the air ... show confetti as well ... only do this once per page load").
  // Since Dec 14 2026 the page opens on angle 3, "The maker", as written (Justin: "i like angle three - lets deploy it",
  // pointing at the Angle three story). Its title has no "team", so the cheer on that word is off; angle 1 keeps it in Storybook.
  // "making things" takes the crew's rainbow and the celebration as the line loads (Justin, Dec 14 2026); hovering replays the shimmer.
  hero: { ...ABOUT_ANGLES[2].hero, crew: { lead: AVATAR }, cheer: { word: 'making things', onLoad: true } },
  // Six prints at the top (Justin, Dec 3 2026: "Lets go with 6 aimegs and allow me to drag the photos and
  // leave them wherever i want in this hero"): each can be moved anywhere on the table and left there.
  // The caption is the deck's, from section F.
  photos: justinPhotos('beach', 'canopy', 'sunset', 'kiss', 'studio', 'shore'),
  photosCaption: "The Girard family",
  // Things that say who he is, cut out and scattered on the page round the prints; each can be moved.
  objects: JUSTIN_TABLE_OBJECTS,
  intro: ABOUT_ANGLES[2].intro,
  // Convictions (Justin, Dec 3 2026: "can we change What you get working with me to convictions"):
  // the deck's section C2, which replaced C. Each has a drawing made with Higgsfield from the picture the
  // Copywriter Agent wrote for it.
  values: {
    title: "Convictions",
    items: [
      { name: "Show it early", text: "Work gets better when the team sees it while it can still change. I share a link people can click through, and I run the reviews, workshops and design sprints where we change it.", icon: CONVICTION_ART[0] },
      { name: "The decision is yours", text: "The people who own the product make the decisions. I bring options and a recommendation, and I say which one I'd pick.", icon: CONVICTION_ART[1] },
      { name: "Say it plainly", text: "Nobody should have to guess what they're looking at. I say what's a prototype and what's production, what the AI agents built and what I checked, and when something won't fit the scope, cost or time.", icon: CONVICTION_ART[2] },
      { name: "Keep it lean", text: "A very small team can get a lot done if the design stays lean. I've worked alone on early-stage products, so I plan for what's easiest for developers to build.", icon: CONVICTION_ART[3] },
      { name: "Build to learn", text: "I'd rather build something with a new tool than read about it. I try new AI tools on my own projects, keep it simple at first, and only bring the ones that hold up into my work with a team.", icon: CONVICTION_ART[4] },
    ],
  },
  readers: [
    { icon: drawnIcon('team'), title: "If you're building a team", text: "You get an individual contributor who is happy working alone and better with a team. I design the flows and the system, AI agents build the prototypes and other agents check them, and I run reviews, workshops and sprints with product, project managers and engineering. I'm open to a full-time, remote role." },
    { icon: drawnIcon('partner'), title: "If you need a design partner", text: "You get a designer who covers product strategy, brand, product design, design systems and working prototypes, with AI agents doing the building and the checking. Tell me the goal, I'll propose the plan, and you approve it before anything gets built. I take contract and fractional work, remotely." },
  ],
  experience: {
    title: "Experience",
    // The deck's second line for this section (section E), written after the roles became a timeline with
    // EventPipe first: it says nothing about the order of the rows.
    text: "Product design and design systems most recently. Before that: startups, sports media and freelance for enterprise and agency clients.",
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
  // Links: each card has only its Storybook, as the black button (Justin, Dec 7 2026: "can we just do
  // visit storybook with the black button instead and dont do visit site"); none links to code ("no code
  // links, and please always include the storybook links"). Until then each card also had its site.
  // The heading is "Personal Projects" (Justin, Dec 7 2026: "change side projects to Personal Projects").
  // Earlier: Every site link reads "Visit site", the
  // third one too at his word (the deck had "View demo" for it, since the public version runs on made-up data). The Storybook addresses come from the
  // projects' own deployments, all three public (ROAR's was behind a Vercel login on Dec 4 2026, open on Dec 7).
  projects: {
    title: "Personal Projects",
    text: "Apps I designed and built on my own time with AI agents, to try an idea out.",
    items: [
      {
        name: "SEA Cup 2026",
        text: "A golf tournament needed a platform, so I built one and ran it on my own. Players signed up, picked a team, got their pairings by email and kept score on their phones while the leaderboard updated live.",
        stack: "Built with: Next.js, Clerk, Supabase, Resend, Storybook",
        // The event's own badge, from its site (Justin gave the address of the file).
        logo: { src: seaCupBadge, alt: 'SEA Cup 2026 logo: a gold trophy in a red, white and blue ring' },
        // Straight to the case study inside the Storybook (Justin, Dec 8 2026: "anytime we link to a storybook,
        // if there is one ... read the case study").
        links: [{ label: 'Read the case study', href: 'https://seacup-storybook.vercel.app/?path=/docs/case-study-the-problem--docs' }],
      },
      {
        name: "ROAR",
        text: "A sports picks app I built to pull expert picks, live odds and community takes into one place, so people could tail or fade a call. It ran as a private friends beta, and its design library is public.",
        stack: "Built with: React, MUI, Clerk, Supabase, Storybook",
        logoId: "roar",
        // ROAR's own blue (the app's primary colour, read from roarbet.app), as Justin asked.
        logoColor: '#2F4BFF',
        // Justin's two ROAR addresses (checklist doc, Dec 4 2026): the production app and the Storybook's
        // welcome page. The Storybook asked for a Vercel login on Dec 4 2026; it opens without one on Dec 7.
        // Its case study since Dec 8 2026 (was the welcome page).
        links: [{ label: 'Read the case study', href: 'https://girardjustin1.github.io/roar/?path=/docs/case-study-the-problem--docs' }],
      },
      {
        name: "MA Ticket Winners",
        // A mark made for it with Higgsfield (Justin, Dec 3 2026: "a better logo, more airbnb style with a
        // scatch ticket"): a rounded ticket with a scratched patch showing a star, and a coin. It replaced a
        // first, solid mark (kept in the logo registry).
        logo: { src: maTicketMark, alt: 'MA Ticket Winners logo: a scratch ticket with a star under the scratched patch, and a coin' },
        text: "I wanted to see how Massachusetts scratch-ticket claims line up with Census tract income, geography, game and date, so I built a dashboard. It describes and never predicts, and the public demo uses made-up data.",
        stack: "Built with: React, TypeScript, Tailwind CSS, Python, Storybook",
        links: [{ label: 'Read the case study', href: 'https://girardjustin1.github.io/ma-scratch-2026/storybook/?path=/docs/case-study-the-problem--docs' }],
      },
    ],
  },
  // "Away from work" (deck, section F) came off the page at Justin's word (Dec 3 2026: "can you get rid of
  // this"). The words stay in the deck.
  outside: undefined,
  // The title and the line under it are this page's own (deck, section G): they speak to a project as well as a role.
  booking: { ...LANDING.booking, title: "Have a role or a project in mind?", text: "Pick a time on my calendar and we can talk through what you're building and where I'd fit." },
};

/**
 * Option B of the GJ Copywriter Agent's about-rest round 1 (Dec 14 2026), for comparing in Storybook only
 * ("About Page / Rest of page, option B"). The page uses option A, the Copywriter's recommended set.
 */
export const ABOUT_REST_B = {
  "team": "You get an individual contributor who is happy working alone and better with a team. I bring the design, the design system in Storybook and a set of AI agents that build and check the prototypes, then I run reviews, workshops and sprints with product, project managers and engineering. I'm open to a full-time, remote role.",
  "partner": "You get a designer who covers product strategy, brand, product design and design systems, and who builds your website from the same components as your product. Tell me the goal, I'll propose the plan, and you approve it before the agents build anything. I take contract and fractional work, remotely.",
  "plainly": "Nobody should have to guess what they're looking at. I label a prototype as a prototype, I say where the agents did the building, and I flag it early when something won't fit the scope, cost or time.",
  "learn": "I'd rather build something with a new tool than read about it. My own projects are where I try new AI agents out, keeping things simple at first, and the ones that work well end up in my work with a team.",
  "projects": "Ideas I wanted to try, designed on my own time and built with AI agents."
} as const;

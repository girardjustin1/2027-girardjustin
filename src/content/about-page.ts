import type { AboutPageProps } from '@/components/landing/about-page';
import { drawnIcon } from '@/components/landing/why-icons';

import { justinPhotos } from './justin-about';
import { JUSTIN_RESUME } from './justin-resume';
import { LANDING } from './landing';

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
      "I've been working in technology for 20 years. I started early, in high school, and haven't looked back. Most of it has been in sports and at startups, on very small teams, and I know what it's like to work alone on an early-stage product.",
      "So I'm used to doing the work myself: the flows, the screens, the design system and the prototypes, built as working code. I'm also the one who runs the design reviews, the stakeholder workshops and the design sprints, so the team sees the work early.",
    ] },
  },
  {
    name: "The design partner",
    hero: { title: "A design partner for small teams", text: "I'm Justin Girard, a product designer who works directly with founders, from product strategy through brand and design to working code." },
    intro: { label: "About me", paragraphs: [
      "I've spent most of my career in sports and at startups, working directly with founders and executives on very small teams. I know what it's like to work alone on an early-stage product.",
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

/** The icons made for the home page's "Why Justin" cards, reused beside the values. */
const VALUE_ICONS = [drawnIcon('prototype'), drawnIcon('triangle'), drawnIcon('founders'), drawnIcon('layers'), drawnIcon('years')];

/**
 * Resume bullets held back from this page, by a few words each contains. The Copywriter Agent
 * flagged them (deck, section E): they name people, investors, partner venues or agency clients,
 * carry counts that are out of date, say the Crane design system "ships in" an app, or rest on raw
 * LinkedIn only. They are the GJ Resume Agent's to fix in the master, so the page and the PDF stay
 * the same; until then they are hidden here, not reworded. Tablelist's location is held back for
 * the same reason.
 */
const HELD_BACK: Record<string, string[]> = {
  'TenFore Golf': ['ships in TenFore', 'Sagamore Spring', '911 tests', '89 Storybook flow stories'],
  'Fusion Worldwide': ['design-system ticket', 'Sped up stakeholder approvals'],
  'Mondo (Addison Group)': ['10 enterprise and agency clients'],
  TowerIQ: ['investors including'],
  'Barstool Sports': ['Erika Nardini', 'Brick Watch Company'],
  Tablelist: ['Membership Program', 'print ads'],
};

const ROLES = JUSTIN_RESUME.experience.map((role) => ({
  ...role,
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
  hero: ABOUT_ANGLES[0].hero,
  photos: justinPhotos('beach', 'canopy', 'sunset'),
  intro: ABOUT_ANGLES[0].intro,
  values: {
    title: "What you get working with me",
    items: [
      { name: "Show it early", text: "You see the work while it can still change. I share a link you can click through, and the feedback goes straight back into it.", icon: VALUE_ICONS[0] },
      { name: "Your call", text: "Goals, priorities and the final decision belong to the people who own the product. I bring options and a recommendation, and I say which one I'd pick.", icon: VALUE_ICONS[1] },
      { name: "Straight answers", text: "I say what's a prototype and what's production, and where AI helped me build it. If something won't fit the scope, cost or time, you hear it from me first.", icon: VALUE_ICONS[2] },
      { name: "In the room", text: "I run the design reviews, the stakeholder workshops and the design sprints. Project managers, developers and I work out the process together.", icon: VALUE_ICONS[3] },
      { name: "Small and fast", text: "I'm used to very small teams, and I know what it's like to work alone on an early-stage product. I keep the design lean and plan for what's easiest for developers to build.", icon: VALUE_ICONS[4] },
    ],
  },
  readers: [
    { title: "If you're building a team", text: "You get an individual contributor who is happy working alone and better with a team. I do the flows, screens, design system and prototypes myself, and I run reviews, workshops and sprints with product, project managers and engineering. I'm open to a full-time, remote role." },
    { title: "If you need a design partner", text: "You get a designer who covers product strategy, brand, product design, design systems and prototypes in working code. Tell me the goal, I'll propose the plan, and you approve it before I build. I take contract and fractional work, remotely." },
  ],
  experience: {
    title: "Experience",
    text: "Where I've worked, most recent first. Open a role for the detail.",
    roles: ROLES,
    skills: JUSTIN_RESUME.skills && { label: 'Skills and tools', items: JUSTIN_RESUME.skills },
    education: JUSTIN_RESUME.education && { label: 'Education', items: JUSTIN_RESUME.education },
    // The resume as a file comes later (Justin: "we can have resume just link the pdf as a download when we finalize that").
    download: undefined,
  },
  outside: {
    title: "Away from work",
    text: "I'm a husband and a dad of two, and they come first. Golf is my hobby. I love making things, so if I get an idea for an app I build it to try it out.",
    caption: "The Girard family",
    photos: justinPhotos('kiss', 'shore', 'studio', 'sofa'),
  },
  // The title and the line under it are this page's own (deck, section G): they speak to a project as well as a role.
  booking: { ...LANDING.booking, title: "Have a role or a project in mind?", text: "Pick a time on my calendar and we can talk through what you're building and where I'd fit." },
};

import type { SheetContact } from '@/components/resume-document/resume-sheets';

import type { LetterPlan, ResumeLike } from './letter-check';

/*
 * Made-up letter, plan, resume and posting for the cover letter stories. The Storybook is public, so
 * nothing here is Justin's: the candidate is the template's own Jane Doe, and every company, product
 * and figure is invented.
 */

export const DEMO_CONTACTS: SheetContact[] = [
  { label: '(555) 010-0199', runner: false },
  { label: 'jane@example.com', href: 'mailto:jane@example.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Portfolio', href: 'https://example.com/' },
];

export const DEMO_LETTER = `Jane Doe · Product Designer, Bookings
(555) 010-0199 · jane@example.com · LinkedIn · Portfolio
March 2027

Dear Northwind team,

I'm applying for the Product Designer, Bookings role. Northwind's Trip Planner turns a week of travel into one itinerary, and what pulls me in is everything around it: the traveller changing a flight from a phone, and every guest who hears about the change. Those are the problems I enjoy most, and I prototype them in code.

I've spent over a decade in design and technology. You'll see Acme Ticketing and Globex on my resume. I design products and build their design systems as working code, covering every state, empty and error included. I direct the art, creative and interaction design. I'd like my next role to use my interaction design and user research skills every day.

Two things I can bring from day one:

Bringing clarity to complex flows. At Acme Ticketing, a venue booking platform, the seat-hold setup was a seven-step wizard. I ran usability tests with box-office staff and built prototypes with data from empty to sold out. Over four review rounds of clickable prototypes, I took it to a single page, and Acme released that design.

Shipping with engineering. At Globex, a hotel software company, I was the only designer. I designed three admin features as working prototypes that engineering built from, and all three went to production. With working prototypes instead of static designs, I turned design feedback around in hours, down from weeks. Six teams and twelve engineers worked from my design system.

The resume only has room for the short version. If any of this is useful to your team, I'd be glad to walk you through the work.

Sincerely,
Jane Doe`;

export const DEMO_PLAN: LetterPlan = {
  template: 'Master A (product design). Inès Mir structure: company and title, two passions, two previous companies, two skills, two qualities, close, sign-off, date.',
  company: 'Northwind',
  title: 'Product Designer, Bookings',
  parts: {
    passions: ['Those are the problems I enjoy most', 'I prototype them in code'],
    prevCompanies: ['Acme Ticketing', 'Globex'],
    skills: ['interaction design', 'user research'],
    qualities: [
      {
        skill: 'Bringing clarity to complex flows.',
        experience: 'At Acme Ticketing, a venue booking platform',
        context: 'the seat-hold setup was a seven-step wizard',
        action: ['I ran usability tests with box-office staff and built prototypes with data from empty to sold out', 'Over four review rounds of clickable prototypes, I took it to a single page'],
        impact: 'Acme released that design',
      },
      {
        skill: 'Shipping with engineering.',
        experience: 'At Globex, a hotel software company, I was the only designer',
        context: 'I designed three admin features as working prototypes that engineering built from',
        action: 'With working prototypes instead of static designs',
        impact: ['all three went to production', 'I turned design feedback around in hours, down from weeks', 'Six teams and twelve engineers worked from my design system'],
      },
    ],
  },
  allow: [{ text: "Northwind's Trip Planner turns a week of travel into one itinerary", source: "Northwind's product page (invented for this story)" }],
  postingTerms: ['bookings', 'end to end', 'complex flows', 'prototype', 'usability', 'engineering', 'design system', 'interaction design', 'user research', 'metrics'],
  strategy: ["Open on the company's own product, then turn to the people the posting names.", "Lead the proof with the posting's hardest problems, each labelled in its words.", 'One speed claim per letter.'],
  recommendations: [
    { area: 'Passions', pick: "Solving users' problems; prototyping in code", why: 'Both on the template list and in the posting.' },
    { area: 'Quality 1', pick: 'Bringing clarity to complex flows', why: 'The posting names complex flows as its hardest problem.' },
  ],
  gaps: ['Success metrics: nothing on record yet.'],
  decisions: [
    {
      section: 'Opening',
      anchor: "Northwind's Trip Planner turns a week of travel into one itinerary",
      decision: "Open on the company's own product, then turn to the people the posting names.",
      why: 'A line only this company could receive shows the letter was written for it.',
      answers: ['travellers on the go'],
      source: "Northwind's product page (invented for this story)",
      considered: 'A general line about loving travel products: it would fit any company.',
      by: 'cover-letter',
    },
    {
      section: 'Quality 1: Bringing clarity to complex flows',
      anchor: 'Bringing clarity to complex flows.',
      decision: 'Lead the proof with the hardest problem the posting names.',
      why: 'The posting puts complex flows first; a seven-step wizard taken to one page answers it with a number.',
      answers: ['bring clarity to complex flows', 'run usability tests'],
      source: 'Resume: Acme Ticketing bullets 1 and 2',
      by: 'Jane',
    },
  ],
};

export const DEMO_RESUME: ResumeLike = {
  summary: 'Product Designer who builds design systems as working code. Over a decade in design and technology.',
  experience: [
    {
      company: 'Globex',
      title: 'Lead Product Designer',
      bullets: [
        'Shipped three admin features to production by designing them as working prototypes that engineering built from.',
        'Turned design feedback around in hours, down from weeks, by sharing working prototypes.',
        'Drove adoption of the design system across six teams and twelve engineers.',
      ],
    },
    {
      company: 'Acme Ticketing',
      title: 'Product Designer',
      bullets: ['Took the seat-hold setup from a seven-step wizard to a single page, which Acme released, over four review rounds of clickable prototypes.', 'Ran usability tests with box-office staff.'],
    },
  ],
  skills: [{ label: 'Design', items: 'Interaction design, user research, prototyping, design systems' }],
};

export const DEMO_POSTING = 'Northwind is hiring a Product Designer, Bookings to bring clarity to complex flows, prototype early, run usability tests and ship with engineering on our design system.';

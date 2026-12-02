import arena from '@/assets/backdrops/eventpipe-arena.jpg';
import navy from '@/assets/backdrops/eventpipe-navy.jpg';
import interior from '@/assets/backdrops/interior-bokeh.jpg';
import riso from '@/assets/backdrops/riso-red-blue.jpg';
import sky from '@/assets/backdrops/sky-blue.jpg';
import optionA from '@/assets/case-studies/eventpipe/option-a.png';
import optionB from '@/assets/case-studies/eventpipe/option-b.png';
import optionC from '@/assets/case-studies/eventpipe/option-c.png';
import optionD from '@/assets/case-studies/eventpipe/option-d.png';
import ipadHand from '@/assets/mockups/ep-ipad-hand.png';
import ipadKeyboard from '@/assets/mockups/ep-ipad-keyboard.jpg';
import macbook from '@/assets/mockups/ep-macbook.png';
import phone from '@/assets/mockups/ep-phone.png';
import phonesDuo from '@/assets/mockups/ep-phones-duo.png';
import type { CaseStudy, CsBlock } from '@/components/case-study/case-study';
import type { CsComposite } from '@/components/case-study/composite-figure';
import type { LiveTab } from '@/components/case-study/live-frame';

/**
 * EventPipe case study, three variations (DRAFT, Dec 1 2026).
 *
 * Copy: GJ Copywriter Agent, verbatim from
 * Profile and Team/eventpipe-case-study-copy-2026-12-01.md (walter_detect: A 16, B 17, C 16, all
 * likely human; walter_humanize output not used because it changed locked terms).
 * Facts: Profile and Team/eventpipe-case-study-findings-2026-12-01.md.
 * Rules kept: prototype and design system work, not production; no customer, partner or personal
 * names; no ticket IDs; no prices; product decisions belong to product and leadership.
 *
 * Imagery: devices are ls.graphics renders of the real Storybook screens; backdrops are
 * Higgsfield-generated and hold no UI. Live slides are limited to pages that show sample data only.
 * Left out on purpose: admin Design Requests and Labs pages, Requirements Coverage pages, Bulk
 * Reservation Edit, EP Pay, Landing Concepts and Partner Widgets (names, ticket IDs or third-party
 * brands on screen). The four A to D options are static crops, taken without the ticket badge.
 *
 * Needs Justin's OK before publishing: turnaround times (they come from his own meeting notes plus
 * commit times), and whether customers saw prototypes (copy says "partner-facing teams").
 */

const PRESTO = 'https://epprestodesign.github.io/presto-2026/iframe.html';
const ADMIN = 'https://epprestodesign.github.io/eventpipe-prototype-ds/iframe.html';
const pDocs = (id: string) => `${PRESTO}?viewMode=docs&id=${id}`;
const pStory = (id: string) => `${PRESTO}?id=${id}&viewMode=story`;
const aDocs = (id: string) => `${ADMIN}?viewMode=docs&id=${id}`;
const aStory = (id: string) => `${ADMIN}?id=${id}&viewMode=story`;

/* ------------------------------------------------------------------ */
/* Live slides (public Storybook pages, sample data only)              */
/* ------------------------------------------------------------------ */

export const EP_FOUNDATION_SLIDES: LiveTab[] = [
  { title: 'Admin · Foundations', url: 'eventpipe-prototype-ds · Design System / Foundations', src: aDocs('design-system-foundations-overview--docs') },
  { title: 'Presto · Colors', url: 'presto-2026 · Foundations / Colors', src: pDocs('foundations-colors--docs') },
  { title: 'Presto · Typography', url: 'presto-2026 · Foundations / Typography', src: pDocs('foundations-typography--docs') },
];

export const EP_COMPONENT_SLIDES: LiveTab[] = [
  { title: 'Admin · All 97 components', url: 'eventpipe-prototype-ds · Design System / Components', src: aDocs('design-system-components-overview--docs') },
  { title: 'Admin · Charts', url: 'eventpipe-prototype-ds · Components / Charts', src: aDocs('design-system-components-charts-overview--docs') },
  { title: 'Admin · Metric cards', url: 'eventpipe-prototype-ds · Charts / Metric Card', src: aStory('components-charts-metric-card--dashboard-row'), designWidth: 880 },
  { title: 'Admin · Line chart', url: 'eventpipe-prototype-ds · Charts / Line', src: aStory('components-charts-line--multiple-series'), designWidth: 880 },
  { title: 'Admin · Sign up and login', url: 'eventpipe-prototype-ds · App Screens / Sign up, Login', src: aStory('sign-up-login-full-flow--interactive-flow') },
];

export const EP_JOURNEY_SLIDES: LiveTab[] = [
  { title: 'Journey map', url: 'presto-2026 · User Journey / Journey map', src: pDocs('user-journey-journey-map--docs') },
  { title: '01 · Landing', url: 'presto-2026 · 01 Landing / Book Reservation', src: pStory('landing-page-book-reservation--teams-booking-widget') },
  { title: '02 · Browse hotels', url: 'presto-2026 · 02 Browse Hotels / Book Reservation', src: pStory('browse-hotels-book-reservation--teams-booking-widget') },
  { title: '03 · Hotel details', url: 'presto-2026 · 03 Hotel Details / Book Reservation', src: pStory('hotel-details-book-reservation--page') },
  { title: '04 · Checkout, group block', url: 'presto-2026 · 04 Checkout / Group Block', src: pStory('checkout-experience-group-block--page') },
  { title: '05 · Confirmation', url: 'presto-2026 · 05 Confirmation / Book Reservation', src: pStory('confirmation-book-reservation--single-reservation') },
];

export const EP_EDGE_SLIDES: LiveTab[] = [
  { title: 'Edge cases overview', url: 'presto-2026 · Edge Cases / Overview', src: pDocs('edge-cases-overview--docs') },
  { title: 'Empty states', url: 'presto-2026 · Edge Cases / Empty States', src: pDocs('browse-hotels-components-results-empty-states--docs') },
  { title: 'Hold timer, under a minute', url: 'presto-2026 · Edge Cases / Hold Timer', src: pStory('edge-cases-checkout-hold-timer--under-a-minute') },
];

export const EP_SPEC_SLIDES: LiveTab[] = [
  { title: 'Build Spec', url: 'presto-2026 · User Journey / Build Spec', src: pDocs('user-journey-build-spec--docs') },
  { title: 'Journey map', url: 'presto-2026 · User Journey / Journey map', src: pDocs('user-journey-journey-map--docs') },
  { title: 'Edge cases overview', url: 'presto-2026 · Edge Cases / Overview', src: pDocs('edge-cases-overview--docs') },
];

export const EP_LABS_SLIDES: LiveTab[] = [
  { title: 'Presto · Labs', url: 'presto-2026 · Eventpipe Labs / Overview', src: pDocs('eventpipe-labs-overview--docs') },
  { title: 'Presto · Start here', url: 'presto-2026 · Start Here / Overview', src: pDocs('start-here-overview--docs') },
  { title: 'Admin · Start here', url: 'eventpipe-prototype-ds · Start Here / Overview', src: aDocs('start-here-overview--docs') },
];

export const EP_REVIEW_SLIDES: LiveTab[] = [
  {
    title: 'Unsaved Changes bar · Unsaved',
    url: 'eventpipe-prototype-ds · Unsaved Changes Bar',
    src: aStory('design-requests-aug-19-components-notification-preferences-unsaved-changes-bar--unsaved'),
    designWidth: 960,
  },
  {
    title: 'Unsaved Changes bar · Clean',
    url: 'eventpipe-prototype-ds · Unsaved Changes Bar',
    src: aStory('design-requests-aug-19-components-notification-preferences-unsaved-changes-bar--clean'),
    designWidth: 960,
  },
];

/* ------------------------------------------------------------------ */
/* Composites (generated backdrop + real screens in devices)           */
/* ------------------------------------------------------------------ */

const HERO_SPEED: CsComposite = {
  backdrop: navy,
  aspect: '16 / 10',
  layers: [
    { src: macbook, alt: 'Design Requests overview in the Presto Storybook, on a laptop', width: 0.66, x: 0.42, y: 0.16 },
    { src: phone, alt: 'Presto hotel details on a phone', width: 0.17, x: 0.83, y: 0.2, rotate: 5 },
  ],
};

const HERO_SYSTEM: CsComposite = {
  backdrop: sky,
  aspect: '16 / 10',
  layers: [
    { src: macbook, alt: 'Design Requests overview in the Presto Storybook, on a laptop', width: 0.62, x: 0.36, y: 0.2 },
    { src: ipadHand, alt: 'Presto Labs overview on a tablet held in one hand', width: 0.44, x: 0.78, y: 0.14 },
  ],
};

const HERO_PROCESS: CsComposite = {
  backdrop: riso,
  aspect: '16 / 10',
  layers: [{ src: ipadHand, alt: 'Presto Labs overview on a tablet held in one hand', width: 0.74, x: 0.5, y: 0.08 }],
};

const LABS_IN_HAND: CsComposite = {
  backdrop: interior,
  aspect: '16 / 10',
  layers: [{ src: ipadHand, alt: 'Presto Labs overview on a tablet held in one hand', width: 0.58, x: 0.52, y: 0.1 }],
  caption: 'The Labs overview in the Presto Storybook.',
};

const PHONES_ARENA: CsComposite = {
  backdrop: arena,
  aspect: '16 / 10',
  scrim: 0.15,
  layers: [{ src: phonesDuo, alt: 'Presto mobile landing and hotel details screens on two phones', width: 0.42, x: 0.5, y: 0.08 }],
  caption: 'Mobile landing and hotel details from the Presto journey.',
};

const REQUESTS_LAPTOP: CsComposite = {
  backdrop: navy,
  aspect: '16 / 10',
  layers: [{ src: macbook, alt: 'Design Requests overview in the Presto Storybook, on a laptop', width: 0.74, x: 0.5, y: 0.14 }],
  caption: 'The Design Requests overview in the Presto Storybook.',
};

const REQUESTS_LAPTOP_SKY: CsComposite = {
  ...REQUESTS_LAPTOP,
  backdrop: sky,
  layers: [{ src: macbook, alt: 'Design Requests overview in the Presto Storybook, on a laptop', width: 0.66, x: 0.5, y: 0.1 }],
};

const HOTEL_TABLET: CsComposite = {
  backdrop: ipadKeyboard,
  aspect: '4 / 3',
  caption: 'Hotel details, the third step.',
};

const PHONES_SKY: CsComposite = {
  backdrop: sky,
  aspect: '4 / 3',
  layers: [{ src: phonesDuo, alt: 'Presto mobile landing and hotel details screens on two phones', width: 0.5, x: 0.5, y: 0.1 }],
  caption: 'The same journey on mobile.',
};

/** The four placement options from the 43-minute request, as static crops of the live stories. */
const FOUR_OPTIONS: CsBlock = {
  type: 'choices',
  background: '#eef1f6',
  caption: 'The four options as they sit in the admin Storybook. Team and event names are sample data.',
  items: [
    { key: 'A', title: 'Header button', src: optionA },
    { key: 'B', title: 'Beside Save Changes', src: optionB },
    { key: 'C', title: '••• menu', src: optionC },
    { key: 'D', title: 'Bottom section', src: optionD },
  ],
};

const META: CaseStudy['meta'] = [
  { label: 'Role', values: ['Lead product designer', 'Contract'] },
  { label: 'Scope', values: ['Presto, guest booking', 'EventPipe admin'] },
  { label: 'Built with', values: ['Vue 3 and Quasar', 'Storybook'] },
];

const TAGS = ['EventPipe', 'Design systems', 'Prototyping', 'Storybook'];

/* ------------------------------------------------------------------ */
/* A · Speed-led                                                       */
/* ------------------------------------------------------------------ */

export const EVENTPIPE_SPEED: CaseStudy = {
  project: 'EventPipe',
  tags: TAGS,
  title: 'From design review to four options in 43 minutes',
  subtitle:
    "Two Storybook design systems that let me answer EventPipe's product requests with clickable prototypes in minutes and hours.",
  heroComposite: HERO_SPEED,
  meta: META,
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        {
          type: 'stats',
          items: [
            { value: '43 min', label: 'design review to four reviewable options' },
            { value: '3 h 52 m', label: 'median turnaround across five timed requests' },
            { value: '5 of 5', label: 'feedback rounds answered the same or next day' },
          ],
        },
        {
          type: 'paragraph',
          text: "I'm the lead product designer on contract for EventPipe, an event hotel booking platform. I built two Storybook design systems for it: Presto, the guest booking side, and the EventPipe admin side.",
        },
        {
          type: 'paragraph',
          text: 'Because the foundations, components and full pages already exist, a request from product, engineering or leadership becomes a prototype people can click, usually the same day. Five requests have exact timings, from 43 minutes to about 24 hours.',
        },
        {
          type: 'timeline',
          items: [
            { value: '43 min', label: 'Four placement options after one review', minutes: 43 },
            { value: '44 min', label: 'Agreed changes, built within the hour', minutes: 44 },
            { value: '3 h 52 m', label: 'A leadership request, prototyped in under four hours', minutes: 232 },
            { value: '4 h 36 m', label: 'Five landing concepts from one check-in', minutes: 276 },
            { value: '24 h', label: 'Ten requirements, designed a day early', minutes: 1440 },
          ],
          caption: 'Meeting to committed prototype.',
          scaleLabel: 'Full bar = 24 hours',
        },
      ],
    },
    {
      id: 'review-43',
      label: '43 min',
      blocks: [
        { type: 'heading', text: 'Four placement options after one review' },
        {
          type: 'paragraph',
          text: 'A design review asked for edits and placement options. 43 minutes later the edits were in Storybook with four options, A to D, and one recommended.',
        },
        FOUR_OPTIONS,
      ],
    },
    {
      id: 'review-44',
      label: '44 min',
      blocks: [
        { type: 'heading', text: 'Agreed changes, built within the hour' },
        {
          type: 'paragraph',
          text: 'A design review agreed on an unsaved-changes bar and cross-screen templates. Both were built and reviewable 44 minutes later.',
        },
        { type: 'browser', tabs: EP_REVIEW_SLIDES, aspect: 2.2, caption: 'The Unsaved Changes bar, live from the admin Storybook.' },
      ],
    },
    {
      id: 'leadership',
      label: '3 h 52 m',
      blocks: [
        { type: 'heading', text: 'A leadership request, prototyped in under four hours' },
        {
          type: 'paragraph',
          text: 'A leadership request became the Bulk Reservation Edit concept and a deployed standalone prototype in 3 hours 52 minutes. That was about three working days ahead of the target.',
        },
        { type: 'composite', composite: LABS_IN_HAND },
      ],
    },
    {
      id: 'landing',
      label: '4 h 36 m',
      blocks: [
        { type: 'heading', text: 'Five landing concepts from one check-in' },
        {
          type: 'paragraph',
          text: 'A weekly check-in asked for three to five landing templates. I delivered five concepts and the 15 shared components behind them in 4 hours 36 minutes.',
        },
        { type: 'composite', composite: PHONES_ARENA },
      ],
    },
    {
      id: 'requirements',
      label: '24 h',
      blocks: [
        { type: 'heading', text: 'Ten requirements, designed a day early' },
        {
          type: 'paragraph',
          text: 'After a PRD walkthrough with a two-day deadline, I designed 10 requirements across four screens in about 24 hours, a day early. A Requirements Coverage page traces each requirement to the screen that answers it.',
        },
        { type: 'browser', tabs: EP_SPEC_SLIDES, caption: 'The Build Spec, journey map and edge cases, live from the Presto Storybook.' },
      ],
    },
    {
      id: 'limits',
      label: 'Limits',
      blocks: [
        {
          type: 'note',
          title: 'Limits',
          text: 'This is prototype and design system work, not production code, and the highest status anything reaches is Approved. Specs, priorities and decisions came from product and leadership. Times run from the meeting to the committed prototype, so they are upper bounds, and I have no adoption or revenue numbers. I directed an AI-assisted build on Vue 3, Quasar and Storybook.',
        },
      ],
    },
    {
      id: 'reflection',
      label: 'Reflection',
      blocks: [
        {
          type: 'reflections',
          items: [
            {
              title: 'The system is the speed',
              text: 'Fast answers came from foundations and components that were already agreed, so every request started from existing parts.',
            },
            { title: 'Bring options', text: "I'd rather bring four options and a recommendation to a review than a description." },
            { title: 'Timing is evidence', text: 'Meeting notes and commit times let me show turnaround with real numbers.' },
          ],
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* B · System-led                                                      */
/* ------------------------------------------------------------------ */

export const EVENTPIPE_SYSTEM: CaseStudy = {
  project: 'EventPipe',
  tags: TAGS,
  title: 'Two Storybooks, one source of truth for EventPipe',
  subtitle: 'The guest booking side and the admin side, designed, reviewed and agreed in one place before anything is built.',
  heroComposite: HERO_SYSTEM,
  meta: META,
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        {
          type: 'stats',
          items: [
            { value: '51 + 97', label: 'components, guest side and admin side' },
            { value: '6 × 3', label: 'journey steps by booking mode, plus mobile' },
            { value: '25', label: 'edge cases designed for the guest journey' },
          ],
        },
        {
          type: 'paragraph',
          text: "I'm the lead product designer on contract for EventPipe. I organized its product design into two Storybooks: Presto, where teams and families book hotel rooms for youth sports events, and the EventPipe admin, where teams manage event hotel room blocks.",
        },
        {
          type: 'paragraph',
          text: 'Each one holds the foundations, the components, the full pages and the open requests. Designers, PMs and engineers review the same screens through the same links, before anything is built. As of November 2026 that is 466 stories on Presto and 788 on the admin side.',
        },
      ],
    },
    {
      id: 'foundations',
      label: 'Foundations',
      blocks: [
        { type: 'heading', text: 'Tokens first, on both sides' },
        {
          type: 'paragraph',
          text: 'The admin side defines 25 colour families, 43 colour roles, one typeface in fourteen styles and six spacing steps. Presto has 11 foundation pages of its own under a separate brand.',
        },
        { type: 'browser', tabs: EP_FOUNDATION_SLIDES, caption: 'Foundations, live from both Storybooks.' },
      ],
    },
    {
      id: 'components',
      label: 'Components',
      blocks: [
        { type: 'heading', text: '51 and 97 components, plus full pages' },
        {
          type: 'paragraph',
          text: 'Presto has 51 components and the admin side has 97, including 14 charts. The same library carries the full pages: 16 admin pages plus sign up and login.',
        },
        { type: 'browser', tabs: EP_COMPONENT_SLIDES, caption: 'Components and charts, live from the admin Storybook.' },
      ],
    },
    {
      id: 'journey',
      label: 'Journey',
      blocks: [
        { type: 'heading', text: 'Six steps, three booking modes, plus mobile' },
        {
          type: 'paragraph',
          text: "The guest journey runs from Landing to Manage Booking in six steps, each designed in three booking modes and on mobile. A Build Spec lists each stage's inputs, required fields, edge cases, emitted event and exact copy.",
        },
        { type: 'browser', tabs: EP_JOURNEY_SLIDES, caption: 'The guest journey, live from the Presto Storybook. Events, hotels and prices are sample data.' },
        { type: 'tiles', columns: 2, items: [{ composite: HOTEL_TABLET }, { composite: PHONES_SKY }] },
      ],
    },
    {
      id: 'edge-cases',
      label: 'Edge cases',
      blocks: [
        { type: 'heading', text: '25 ways a booking goes wrong' },
        {
          type: 'paragraph',
          text: 'Presto documents 25 edge cases: empty, slow, wrong, full or out of time. Each one is a story in Storybook that product and engineering can review.',
        },
        { type: 'browser', tabs: EP_EDGE_SLIDES, caption: 'Edge cases, live from the Presto Storybook.' },
      ],
    },
    {
      id: 'requests',
      label: 'Requests',
      blocks: [
        { type: 'heading', text: 'Requests and Labs sit beside the system' },
        {
          type: 'paragraph',
          text: 'Work tied to a design ticket sits in Design Requests: 3 on Presto and 8 on the admin side. Ideas nobody has asked for yet sit in Labs, 3 and 4 concepts, under one rule: a concept until it becomes a request.',
        },
        { type: 'tiles', columns: 2, items: [{ composite: { ...REQUESTS_LAPTOP, aspect: '4 / 3' } }, { composite: { ...LABS_IN_HAND, aspect: '4 / 3' } }] },
      ],
    },
    {
      id: 'limits',
      label: 'Limits',
      blocks: [
        {
          type: 'note',
          title: 'Limits',
          text: 'This is prototype and design system work, not production code, and the highest status anything reaches is Approved. Specs, priorities and decisions came from product and leadership, and I have no adoption or revenue numbers. I directed an AI-assisted build on Vue 3, Quasar and Storybook.',
        },
      ],
    },
    {
      id: 'reflection',
      label: 'Reflection',
      blocks: [
        {
          type: 'reflections',
          items: [
            {
              title: 'Links, not screenshots',
              text: 'Storybook links live inside the design tickets, and story IDs were kept through a reorganization so those links still work.',
            },
            {
              title: 'Two sides, one method',
              text: 'Keeping guest and admin in separate Storybooks lets a request that touches both be split between them.',
            },
            {
              title: 'Statuses stay honest',
              text: 'The highest status is Approved, which means signed off by design and product and ready to build.',
            },
          ],
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* C · Process-led                                                     */
/* ------------------------------------------------------------------ */

export const EVENTPIPE_PROCESS: CaseStudy = {
  project: 'EventPipe',
  tags: TAGS,
  title: 'Try it here, someone asks, move it',
  subtitle:
    'How an idea becomes an approved design at EventPipe, and what product, engineering and partner-facing teams each get from it.',
  heroComposite: HERO_PROCESS,
  meta: META,
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        {
          type: 'stats',
          items: [
            { value: '3 + 4', label: 'Labs concepts, guest side and admin side' },
            { value: '3 + 8', label: 'design requests, guest side and admin side' },
            { value: '5 of 5', label: 'feedback rounds answered the same or next day' },
          ],
        },
        {
          type: 'paragraph',
          text: "I'm the lead product designer on contract for EventPipe. I set up two Storybooks, Presto for the guest booking side and a second for the admin side. Every idea takes the same path through them: Labs, then Design Requests, then Approved.",
        },
        {
          type: 'paragraph',
          text: 'An early idea stays in Labs until somebody asks for it, which keeps it apart from agreed work. From there product can check its requirements against real screens and engineering gets a spec. Sales, marketing and partners get prototypes they can click, 6 on Presto and 2 standalone on the admin side.',
        },
        { type: 'steps', items: [{ title: 'Try it here' }, { title: 'Someone asks for it' }, { title: 'Move it' }] },
      ],
    },
    {
      id: 'labs',
      label: 'Labs',
      blocks: [
        { type: 'heading', text: 'A concept until it becomes a request' },
        {
          type: 'paragraph',
          text: 'Labs holds the ideas nobody has asked for yet, 3 concepts on Presto and 4 on the admin side. The Labs page spells out the rule in three steps: try it here, someone asks for it, move it.',
        },
        { type: 'browser', tabs: EP_LABS_SLIDES, caption: 'Labs and the two front pages, live from the Storybooks.' },
      ],
    },
    {
      id: 'requests',
      label: 'Requests',
      blocks: [
        { type: 'heading', text: 'Asked-for work gets its own page' },
        {
          type: 'paragraph',
          text: 'When someone asks, the work moves to Design Requests and its Storybook link goes into the design ticket. Asks from sales, marketing or partners that have no ticket go to a separate area called Other Requests.',
        },
        { type: 'composite', composite: REQUESTS_LAPTOP_SKY },
      ],
    },
    {
      id: 'approved',
      label: 'Approved',
      blocks: [
        { type: 'heading', text: 'Approved means ready to build' },
        {
          type: 'paragraph',
          text: 'A request stays In review until design and product sign it off. Approved is as far as a status goes. Nothing in either Storybook is marked as built.',
        },
        {
          // Status wording as it appears in the Storybooks.
          type: 'reflections',
          items: [
            { title: 'In review', text: 'Open until design and product sign it off.' },
            { title: 'Approved', text: 'Signed off by design and product. Ready to build.' },
          ],
        },
      ],
    },
    {
      id: 'for-product',
      label: 'For product',
      blocks: [
        { type: 'heading', text: 'Every requirement traced to a screen' },
        {
          type: 'paragraph',
          text: 'Requirements Coverage pages trace each requirement to the screen that answers it, and an item with no mock is marked as not requested. After one PRD walkthrough I designed 10 requirements across four screens in about 24 hours.',
        },
        { type: 'browser', tabs: EP_JOURNEY_SLIDES, caption: 'Real screens to check requirements against, live from the Presto Storybook. Sample data.' },
      ],
    },
    {
      id: 'for-engineering',
      label: 'For engineering',
      blocks: [
        { type: 'heading', text: 'A Build Spec with the exact copy' },
        {
          type: 'paragraph',
          text: "The Build Spec lists each stage's inputs, required fields, edge cases, emitted event and exact copy. Engineering uses the designs. It does not pull code from the component library.",
        },
        { type: 'browser', tabs: EP_SPEC_SLIDES, caption: 'The Build Spec, journey map and edge cases, live from the Presto Storybook.' },
      ],
    },
    {
      id: 'limits',
      label: 'Limits',
      blocks: [
        {
          type: 'note',
          title: 'Limits',
          text: 'All of this is prototype and design system work, not production code. Product and leadership wrote the specs and set the priorities, and the decisions were theirs. I have no adoption or revenue numbers. The build was AI-assisted, directed by me, on Vue 3, Quasar and Storybook.',
        },
      ],
    },
    {
      id: 'reflection',
      label: 'Reflection',
      blocks: [
        {
          type: 'reflections',
          items: [
            {
              title: 'Name the stage',
              text: 'Labelling work as a concept, a request or approved tells a reviewer how much weight to give it.',
            },
            { title: 'Fast feedback', text: 'Feedback rounds were answered the same or next day in 5 of 5 cases.' },
            {
              title: 'One library, three audiences',
              text: 'Product, engineering and partner-facing teams review the same screens through the same links.',
            },
          ],
        },
      ],
    },
  ],
};

export const EVENTPIPE_VARIANTS = {
  speed: EVENTPIPE_SPEED,
  system: EVENTPIPE_SYSTEM,
  process: EVENTPIPE_PROCESS,
} as const;

/** The variation wired into the composed prototype (#/work/eventpipe). The copywriter's pick is A. */
export const EVENTPIPE_CASE_STUDY = EVENTPIPE_SPEED;

import checkInScene from '@/assets/scenes/tenfore/check-in.jpg';
import counterScene from '@/assets/scenes/tenfore/counter-payment.jpg';
import handheldScene from '@/assets/scenes/tenfore/handheld-tip.jpg';
import starterScene from '@/assets/scenes/tenfore/starter-tee-sheet.jpg';
import type { CaseStudy } from '@/components/case-study/case-study';
import type { LiveTab } from '@/components/case-study/live-frame';
import { BIRDIE_COLLAGE, TENFORE_PLATFORM_COLLAGE } from '@/content/collages';

/**
 * TenFore Golf case study: Birdie v2 (DRAFT, Dec 1 2026).
 *
 * Copy: GJ Copywriter Agent, verbatim from
 * Profile and Team/tenfore-case-study-copy-2026-12-01.md (walter_detect 15, likely human;
 * walter_humanize output not used because it changed locked terms).
 * Facts: Profile and Team/tenfore-design-systems-findings-2026-12-01.md.
 * Rules kept: design system and prototype work, not production; no venue or personal names; no
 * start date (unresolved); the original HTML prototype is credited without saying who made it.
 *
 * Scenes: the people and rooms are generated (Higgsfield) with a blank display; the screen in each
 * is a real Birdie v2 capture composited in. They are captioned as illustrative so nobody reads
 * them as photos of the product in use at a course.
 * Live slides use Birdie v2 stories with demo customers and prices only. Left out on purpose: the
 * new-tee-time and list-view stories (a demo customer carries a real first name), item grids with
 * third-party product photos, and the review folders (named after a person).
 */

const BIRDIE = 'https://jg-tenfore.github.io/tf-birdie-ds-v2/iframe.html';
const story = (id: string) => `${BIRDIE}?id=${id}&viewMode=story`;
const W = 1366;

export const BIRDIE_CHECKIN_SLIDES: LiveTab[] = [
  { title: 'Tee sheet · Calendar grid', url: 'tf-birdie-ds-v2 · Tee Sheet / Sheet views', src: story('prototypes-tablet-tee-sheet-sheet-views--calendar-grid'), designWidth: W },
  { title: 'Tee sheet · With the order panel', url: 'tf-birdie-ds-v2 · Tee Sheet / Sheet views', src: story('prototypes-tablet-tee-sheet-sheet-views--with-order-panel'), designWidth: W },
  { title: 'Check-in panel', url: 'tf-birdie-ds-v2 · Tee Sheet / Booking & check-in', src: story('prototypes-tablet-tee-sheet-booking-check-in--check-in-panel'), designWidth: W },
];

export const BIRDIE_REGISTER_SLIDES: LiveTab[] = [
  { title: 'Register · Loaded tee time', url: 'tf-birdie-ds-v2 · Pro Shop / Register & order', src: story('prototypes-tablet-pro-shop-register-order--loaded-tee-time'), designWidth: W },
  { title: 'Register · Member check-in', url: 'tf-birdie-ds-v2 · Pro Shop / Register & order', src: story('prototypes-tablet-pro-shop-register-order--member-check-in'), designWidth: W },
  { title: 'Register · Empty', url: 'tf-birdie-ds-v2 · Pro Shop / Register & order', src: story('prototypes-tablet-pro-shop-register-order--empty-register'), designWidth: W },
];

export const BIRDIE_PAYMENT_SLIDES: LiveTab[] = [
  { title: 'Checkout', url: 'tf-birdie-ds-v2 · Pro Shop / Payment', src: story('prototypes-tablet-pro-shop-payment--checkout-loaded-booking'), designWidth: W },
  { title: 'Card payment', url: 'tf-birdie-ds-v2 · Pro Shop / Payment', src: story('prototypes-tablet-pro-shop-payment--payment-reader-card'), designWidth: W },
  { title: 'Paid receipt', url: 'tf-birdie-ds-v2 · Pro Shop / Payment', src: story('prototypes-tablet-pro-shop-payment--paid-receipt'), designWidth: W },
];

const TABLET_ASPECT = 1366 / 1024;

export const TENFORE_CASE_STUDY: CaseStudy = {
  project: 'TenFore Golf',
  tags: ['TenFore Golf', 'Design system', 'Point of sale', 'Storybook'],
  title: 'Birdie v2: a point of sale for the clubhouse counter',
  subtitle:
    'A design system and prototypes for TenFore Golf covering register, tee sheet, check-in and payments on three device sizes.',
  heroComposite: {
    backdrop: counterScene,
    aspect: '4 / 3',
    caption: 'Illustrative scene with the Birdie v2 card payment screen.',
  },
  meta: [
    { label: 'Role', values: ['Design systems', 'Contract'] },
    { label: 'Scope', values: ['Birdie v2 point of sale', 'Register, tee sheet, check-in, payments'] },
    { label: 'Built with', values: ['React 19 and MUI v9', 'Storybook'] },
  ],
  sections: [
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        {
          type: 'stats',
          items: [
            { value: '1,149', label: 'stories, as of December 2026' },
            { value: '772', label: 'unit tests in 59 files' },
            { value: '3', label: 'device sizes: Clover Mini, 21.5-inch display and handheld' },
          ],
        },
        {
          type: 'paragraph',
          text: 'A golfer walks up to the clubhouse counter with a tee time. Staff find the booking on the tee sheet, check the group in, ring up the pro shop sale and take payment. Birdie v2 is the design system and set of prototypes I built for that job at TenFore Golf, where I do contract design systems work.',
        },
        {
          type: 'paragraph',
          text: 'It covers register, tee sheet, check-in and payments on three screens: a Clover Mini at the counter, a 21.5-inch display and a handheld. The work started from an existing HTML prototype of the POS and was rebuilt in React 19 and MUI v9, with Storybook as the source of truth.',
        },
      ],
    },
    {
      id: 'check-in',
      label: 'Check-in',
      blocks: [
        { type: 'heading', text: 'From the tee sheet to checked in' },
        {
          type: 'paragraph',
          text: 'Staff start on the tee sheet, find the booking and check the golfers in. Tee sheet and check-in are prototyped together, so the handoff between them can be clicked through.',
        },
        {
          type: 'composite',
          composite: { backdrop: starterScene, aspect: '4 / 3', caption: 'Illustrative scene with the Birdie v2 tee sheet.' },
        },
        {
          type: 'browser',
          tabs: BIRDIE_CHECKIN_SLIDES,
          aspect: TABLET_ASPECT,
          designWidth: W,
          caption: 'Tee sheet and check-in, live from the Birdie v2 Storybook. Demo customers.',
        },
      ],
    },
    {
      id: 'register',
      label: 'Register',
      blocks: [
        { type: 'heading', text: 'Ring up the pro shop at the counter' },
        {
          type: 'paragraph',
          text: 'The pro shop register is sized for the Clover Mini, a 1280×800 tablet. The prototype carries 340 demo customers, so the register can be tried with a full customer list.',
        },
        {
          type: 'composite',
          composite: { backdrop: checkInScene, aspect: '4 / 3', caption: 'Illustrative scene with the Birdie v2 register screen.' },
        },
        {
          type: 'browser',
          tabs: BIRDIE_REGISTER_SLIDES,
          aspect: TABLET_ASPECT,
          designWidth: W,
          caption: 'The register, live from the Birdie v2 Storybook. Demo customers and prices.',
        },
      ],
    },
    {
      id: 'payment',
      label: 'Payment',
      blocks: [
        { type: 'heading', text: 'Take payment on the tablet or handheld' },
        {
          type: 'paragraph',
          text: 'Payment is designed for the Clover Mini and a 360×800 handheld. Across Birdie v2, colour never carries meaning alone, so a status never depends on colour to be read.',
        },
        {
          type: 'composite',
          composite: { backdrop: handheldScene, aspect: '4 / 3', caption: 'Illustrative scene with the Birdie v2 tip screen on a handheld.' },
        },
        {
          type: 'browser',
          tabs: BIRDIE_PAYMENT_SLIDES,
          aspect: TABLET_ASPECT,
          designWidth: W,
          caption: 'Checkout and payment, live from the Birdie v2 Storybook. Demo customers and prices.',
        },
      ],
    },
    {
      id: 'system',
      label: 'System',
      blocks: [
        { type: 'heading', text: '1,149 stories, each one a test' },
        {
          type: 'paragraph',
          text: 'Every one of the 1,149 stories is mounted as a browser test, with 772 unit tests in 59 files beside them. Product reviewed the work in 3 rounds, and 20 open decisions are tracked in Storybook.',
        },
        {
          type: 'collage',
          collage: { ...BIRDIE_COLLAGE, caption: 'Components from the Birdie v2 Storybook. Demo customers.' },
        },
      ],
    },
    {
      id: 'platform',
      label: 'Platform',
      blocks: [
        { type: 'heading', text: 'Part of a wider TenFore platform' },
        {
          type: 'paragraph',
          text: 'Birdie v2 is one of nine public repositories I built for TenFore, covering golfer web, a design system for the golfer iPhone app, kiosk, kitchen display, back office and email.',
        },
        {
          type: 'collage',
          collage: {
            ...TENFORE_PLATFORM_COLLAGE,
            caption: 'Components from two of the other systems: Buck, the back office, and Crane, the design system for the golfer iPhone app. Sample data.',
          },
        },
      ],
    },
    {
      id: 'limits',
      label: 'Limits',
      blocks: [
        {
          type: 'note',
          title: 'Limits',
          text: 'Birdie v2 is design system and prototype work, not production code. It was ported from an existing HTML prototype of the POS, base components are MUI, and product owns the decisions. I directed an AI-assisted build.',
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
              title: 'Three sizes, one system',
              text: 'Designing for a 1280×800 tablet, a 21.5-inch display and a handheld meant every screen had to work at three sizes.',
            },
            { title: 'Stories as tests', text: 'Mounting each story as a browser test means a broken screen shows up as a failed test.' },
            {
              title: 'Keep decisions visible',
              text: "Tracking 20 open decisions in Storybook keeps product's choices in front of the people who make them.",
            },
          ],
        },
      ],
    },
  ],
};

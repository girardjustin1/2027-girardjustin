import type { CaseStudy } from '@/components/case-study/case-study';
import type { LiveTab } from '@/components/case-study/live-frame';
import concepta from '@/assets/case-studies/nimbus/04-concept-a.jpg';
import dasStudio from '@/assets/case-studies/nimbus/das-studio.jpg';
import dasV1 from '@/assets/case-studies/nimbus/das-v1.jpg';
import dasV3 from '@/assets/case-studies/nimbus/das-v3.jpg';
import dasV6Campaigns from '@/assets/case-studies/nimbus/das-v6-campaigns.jpg';
import dasV6Performance from '@/assets/case-studies/nimbus/das-v6-performance.jpg';
import dasV6Setup from '@/assets/case-studies/nimbus/das-v6-setup.jpg';
import piV2Query from '@/assets/case-studies/nimbus/pi-v2-query.jpg';
import sgListTable from '@/assets/case-studies/nimbus/sg-list-table.jpg';
import sgReportTable from '@/assets/case-studies/nimbus/sg-report-table.jpg';

/**
 * Nimbus case study (DRAFT, Dec 1 2026).
 *
 * Facts: Nimbus repo (nimbus-ds-v1: README, versions.ts, review folders, git log), research report
 * Dec 1 2026, and justin-master-profile.md. Product decisions are attributed to the chief product officer (the product lead until Dec 13 2026, Justin: "Chief product officer");
 * no names, no internal revenue figures, no staging screenshots (real publisher data).
 * Screenshots: the repo's own public images (fictional data).
 *
 * Walter: humanize (safe) broke locked terms (publisher ad platform, direct-sold, five-step wizard,
 * frozen prototype round, 15px floor, the four-step path) and was not used. walter_detect on the
 * draft: 17 overall, likely human, no sentence above 15.
 *
 * Numbers confirmed by Justin one by one on Dec 9 2026: 6 review rounds, 92 screens, 44 PI screens,
 * about 150 assets / a thousand apps, used seven times. The commit figure (101 of 140) was withdrawn the
 * same day: he wasn't sure what the 140 covered. Start date: the profile
 * says July 2026. (Justin, Dec 9 2026: the Nimbus work may be shown in public, audit F-08.)
 */
const NIMBUS = 'https://girardjustin1.github.io/nimbus-v1';
const das = (round: number, screen: string) => `${NIMBUS}/das/v${round}/#/${screen}`;
const studio = (screen: string) => `${NIMBUS}/das-studio/v1/#/${screen}`;
const story = (id: string) => `${NIMBUS}/iframe.html?id=${id}&viewMode=story`;

/** Live DAS rounds, one tab per ideation cycle. */
export const DAS_ROUND_TABS: LiveTab[] = [
            { title: 'Round 1 · One-page setup', url: 'nimbus-v1/das/v1 · Empty form', src: das(1, 'setup-empty') },
            { title: 'Round 1 · Audience as a sentence', url: 'nimbus-v1/das/v1 · Audience sentence', src: das(1, 'targeting-sentence') },
            { title: 'Round 2 · One rail, with errors', url: 'nimbus-v1/das/v2 · Rail with errors', src: das(2, 'rail-validation-errors') },
            { title: 'Round 3 · Search-first keywords', url: 'nimbus-v1/das/v3 · Keywords modal', src: das(3, 'setup-keywords-modal') },
            { title: 'Round 4 · Full performance pivot', url: 'nimbus-v1/das/v4 · Full performance pivot', src: das(4, 'view-d-pivot') },
            { title: 'Round 5 · Campaigns in Nimbus tokens', url: 'nimbus-v1/das/v5 · Campaigns table', src: das(5, 'campaigns') },
            { title: 'Round 6 · Sorted by pacing', url: 'nimbus-v1/das/v6 · Sorted by pacing', src: das(6, 'campaigns-pacing-sorted') },
          ];

/** Live animated SVG ad formats, goal illustrations and DAS Studio previews. */
export const DAS_MOTION_TABS: LiveTab[] = [
            {
              title: 'Animated ad formats',
              url: 'nimbus-v1 · Imagery / Ad Formats',
              src: story('design-system-imagery-assets-ad-formats--all-formats'),
    designWidth: 960,
            },
            {
              title: 'Goal illustrations',
              url: 'nimbus-v1 · Imagery / Goal Illustrations',
              src: story('design-system-imagery-assets-goal-illustrations--all-goals'),
    designWidth: 960,
            },
            { title: 'DAS Studio · Rewarded video', url: 'nimbus-v1/das-studio · Rewarded video', src: studio('creative-rewarded') },
            { title: 'DAS Studio · Native', url: 'nimbus-v1/das-studio · Native', src: studio('creative-native') },
            { title: 'DAS Studio · Banner moments', url: 'nimbus-v1/das-studio · Banner moments', src: studio('preview-banner') },
          ];

const blue = '#dde9f6';
const pink = '#f7e3ec';
const teal = '#dcefee';

export const NIMBUS_CASE_STUDY: CaseStudy = {
  project: 'Nimbus',
  tags: ['Nimbus', 'Design system', 'Ad tech', 'Prototypes'],
  title: 'Nimbus: one source of truth for a publisher dashboard',
  subtitle:
    'Building the Nimbus design system in Storybook, then using it to redesign Deal Activation and Performance Insights.',
  role: 'Design Systems Lead (Contract) · Jul – Dec 2026',
  hero: { src: dasV6Setup, background: blue, aspect: '16 / 10', inset: true, caption: 'DAS setup on one page, round 6.' },
  meta: [
    { label: 'Role', values: ['Design Systems Lead (Contract)'] },
    { label: 'Worked with', values: ['Chief product officer', 'Engineering'] },
    { label: 'Built with', values: ['React 19, TypeScript', 'Tailwind CSS v4, React Aria', 'Recharts, Storybook'] },
  ],
  sections: [
    {
      id: 'at-a-glance',
      label: 'At a glance',
      blocks: [
        {
          type: 'stats',
          items: [
            { value: '6', label: 'DAS review rounds, Sep 22 – Nov 6' },
            { value: '92', label: 'Screens in the full application prototype' },
            { value: '42', label: 'Components themed: 19 base, 23 application UI' },
          ],
        },
      ],
    },
    {
      id: 'overview',
      label: 'Overview',
      blocks: [
        { type: 'heading', text: 'A dashboard with no design source of truth' },
        {
          type: 'paragraph',
          // The business stake moved into "The problem" (Dec 13 2026, Justin's WEF pass, then "Approve as drafted").
          text: 'Nimbus is a publisher ad platform. I joined on contract as Design Systems Lead in July 2026, and the dashboard had no design source of truth. My job was to build one in Storybook, then use it to redesign Deal Activation System (DAS) setup and Performance Insights, the reporting page, with the chief product officer and engineering.',
        },
      ],
    },
    {
      id: 'problem',
      label: 'The problem',
      blocks: [
        { type: 'heading', text: 'Direct deals ran somewhere else' },
        {
          type: 'paragraph',
          text: "Nimbus only handled programmatic. Publishers with direct-sold deals ran them in another ad server, and the Deal Activation System was how they'd bring those high-value campaigns into Nimbus, with keyword targeting and new standard targets.",
        },
        {
          type: 'paragraph',
          text: "Setup was a five-step wizard, though, and you didn't see an error until Review. The chief product officer asked for a one-pager.",
        },
        {
          type: 'steps',
          items: [
            { title: 'General' },
            { title: 'Budget' },
            { title: 'Targeting' },
            { title: 'Creative' },
            { title: 'Review', text: 'The first place errors appeared.' },
          ],
        },
        {
          type: 'paragraph',
          text: 'Performance Insights had its own problem. Every metric and breakdown was a checkbox: 13 metrics and about 30 breakdowns. Keyword targeting would add an unbounded number of new dimensions, and that pattern could not hold them.',
        },
      ],
    },
    {
      id: 'principles',
      label: 'Principles',
      blocks: [
        { type: 'heading', text: 'Four rules we kept coming back to' },
        {
          type: 'steps',
          items: [
            { title: 'One page, not five', text: 'Setup lives on one page, with a rail that tracks what is done.' },
            { title: 'Search first', text: 'Every picker starts with search, because real libraries are long.' },
            { title: 'State the data', text: "The chief product officer's rule from the Nov 6 review: never coach." },
            { title: 'Storybook is the source of truth', text: 'Review once, in Storybook, before anything is ported.' },
          ],
        },
      ],
    },
    {
      id: 'system',
      label: 'The system',
      blocks: [
        { type: 'heading', text: 'Tokens first, then components, then screens' },
        {
          type: 'paragraph',
          text: 'I started from the Untitled UI React kit, built on React Aria, and themed it from the Nimbus Figma token export. Color modes, radius, spacing and type became Tailwind v4 theme variables. On top of that I added the Nimbus-specific pieces, from the DAS pickers to a chart library styled in Recharts.',
        },
        {
          type: 'paragraph',
          text: 'Reports get a charcoal header and light stripes. Lists get a bold black header. One rule, used on every table.',
        },
        {
          type: 'figureRow',
          columns: 2,
          figures: [
            { src: sgReportTable, background: teal, aspect: '16 / 9', inset: true, caption: 'Report tables' },
            { src: sgListTable, background: teal, aspect: '16 / 9', inset: true, caption: 'List tables' },
          ],
        },
      ],
    },
    {
      id: 'process',
      label: 'Process',
      blocks: [
        { type: 'heading', text: 'Six rounds in six weeks' },
        {
          type: 'paragraph',
          text: 'Every product review became a frozen prototype round, with its own Storybook folder for the summary, walkthrough and changes. Older rounds stay live, so anyone can compare round 1 to round 6. Between September 22 and November 6, DAS went through six rounds.',
        },
        {
          type: 'figureRow',
          figures: [
            { src: dasV1, background: blue, aspect: '4 / 3', inset: true, caption: 'Round 1 · Sep 22' },
            { src: dasV3, background: blue, aspect: '4 / 3', inset: true, caption: 'Round 3 · Oct 3' },
            { src: dasV6Setup, background: blue, aspect: '4 / 3', inset: true, caption: 'Round 6 · Oct 29' },
          ],
        },
        {
          type: 'browser',
          caption: 'Live rounds from the Nimbus Storybook. Every round is still running; use the arrows, or Expand for full size.',
          tabs: DAS_ROUND_TABS,
        },
      ],
    },
    {
      // Dec 13 2026 (Justin, his WEF pass: usability testing and data states, then "Approve as drafted").
      id: 'evidence',
      label: 'Evidence',
      blocks: [
        { type: 'heading', text: 'Evidence for every call' },
        {
          type: 'paragraph',
          text: "Final calls on DAS were the chief product officer's. My part was giving her the evidence to make them. I set up usability testing with publishers and with Nimbus's ad ops and sales teams, and walked stakeholders through the prototypes in reviews. The prototypes took data from the minimal case to the worst case, so the screens were judged on more than a tidy demo. She turned what she heard into a case, and I turned her case into requirements and new prototypes within minutes and hours.",
        },
      ],
    },
    {
      id: 'motion',
      label: 'Motion',
      blocks: [
        { type: 'heading', text: 'Ad formats that move' },
        {
          type: 'paragraph',
          text: 'DAS Studio needed creative previews that moved. I built the ad formats as self-contained animated SVGs: banner, interstitial, rewarded video, native and a medium rectangle, each looping on CSS alone, plus four goal illustrations. They hold still when someone asks for reduced motion.',
        },
        {
          type: 'browser',
          caption: 'Live from the Nimbus Storybook and the DAS Studio concept.',
          tabs: DAS_MOTION_TABS,
        },
      ],
    },
    {
      id: 'decisions',
      label: 'Decisions',
      blocks: [
        { type: 'heading', text: 'Key decisions' },
        {
          type: 'decision',
          title: 'Search is the way in',
          text: 'The chief product officer told us to plan for long, searchable lists. A real publisher library holds about 150 assets and can have a thousand apps, so round 3 made search the way into every picker: one pattern, used seven times.',
        },
        {
          type: 'decision',
          title: 'One spend number',
          text: 'The chief product officer decided to stop calling spend real time. Every spend figure became the trued-up number Performance Insights uses, and pacing, shown as a percentage, replaced Campaign Health.',
          figure: {
            src: concepta,
            background: pink,
            aspect: '16 / 9',
            inset: true,
            caption: 'Delivery chart, concept A, chosen by the chief product officer on Nov 6.',
          },
        },
      ],
    },
    {
      id: 'shipped',
      label: 'What shipped',
      blocks: [
        { type: 'heading', text: 'A full application in Storybook' },
        {
          type: 'paragraph',
          text: 'By November 13 the prototype covered the whole application: 92 screens across reporting, demand, DAS, ad ops, SDK, finance and settings, all on one style guide. Engineering started porting DAS to staging on November 12, and product, engineering and I agreed on a four-step path: finish Storybook, port to code, staging and QA, then roll out.',
        },
        {
          type: 'figure',
          figure: {
            src: dasV6Campaigns,
            background: blue,
            aspect: '16 / 10',
            inset: true,
            caption: 'Manage campaigns, with pacing as a sortable column.',
          },
        },
        {
          type: 'figure',
          figure: {
            src: dasV6Performance,
            background: blue,
            aspect: '16 / 10',
            inset: true,
            caption: 'Full performance for one campaign.',
          },
        },
        {
          type: 'paragraph',
          text: "Performance Insights went through its own rounds: 44 screens in round 1, then a set of round 2 concepts that start from today's page matched to staging.",
        },
        {
          type: 'figure',
          figure: {
            src: piV2Query,
            background: teal,
            aspect: '16 / 10',
            inset: true,
            caption: 'Performance Insights, round 2 concept.',
          },
        },
      ],
    },
    {
      id: 'cut',
      label: 'What we cut',
      blocks: [
        { type: 'heading', text: 'What we cut' },
        {
          type: 'paragraph',
          text: 'DAS Studio, a six-step campaign builder concept, stayed archived, and the one-page setup won. An AI query layer for Performance Insights was explored and kept out of scope. My own type rules, a 15px floor across Prototype 3, gave way to the staging type specimen when the team moved toward what staging already had.',
        },
        {
          type: 'figure',
          figure: { src: dasStudio, background: pink, aspect: '16 / 10', inset: true, caption: 'DAS Studio concept, archived.' },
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
              title: 'One place to review',
              text: 'Storybook gave product, engineering and me one place to review, so decisions were made once, before the port.',
            },
            {
              title: 'Hold your own rules loosely',
              text: 'My 15px type floor was right for the prototype and wrong for the port. The specimen won, and I let it.',
            },
            {
              title: 'AI as a build partner',
              text: 'I built most of it with Claude Code. That speed meant each review came back as a new, clickable round.',
            },
          ],
        },
      ],
    },
  ],
};

import { LEGACY_COPY } from './legacy-copy';
import { LEGACY_SHOTS, type LegacyShotData } from './legacy-shots';

/**
 * Everything captured from the old girardjustin.com (Framer, two pages) on Dec 2 2026.
 *
 * - Imagery: src/assets/legacy/<project>/ (web copies). Full-size originals are outside the repo in the
 *   workspace folder Assets/old-portfolio-site-2025/.
 * - Old copy: LEGACY_COPY, verbatim, archive only.
 * - Panel copy (category, outcomes, services, engagement, role, years) is NOT the old copy. It is the
 *   GJ Copywriter Agent's final text of Dec 2 2026, copied by script from
 *   Profile and Team/showcase-panel-copy-2026-12-02.md (Walter detect 15/100, likely human; locked-terms
 *   check passed there). Do not reword it here: change the source file and re-run. Cheers Cash is on
 *   hold until Justin decides; its title and dates are unconfirmed, so both stay blank.
 */

const files = import.meta.glob('../assets/legacy/**/*.{webp,svg,mp4}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

/** True when the file is in this checkout (one file is deliberately kept out of the public repo). */
export function hasLegacyAsset(path: string): boolean {
  return `../assets/legacy/${path}` in files;
}

/** URL of a captured file, e.g. legacyAsset('toweriq/01.webp'). */
export function legacyAsset(path: string): string {
  const url = files[`../assets/legacy/${path}`];
  if (!url) throw new Error(`Missing legacy asset: ${path}`);
  return url;
}

export type LegacyShot = LegacyShotData & {
  id: string;
  /** Full-size web copy (1920px wide) or the video file. */
  src: string;
  /** 800px copy for grids, or the video poster. */
  thumb: string;
};

export type LegacyProject = {
  slug: keyof typeof LEGACY_COPY.home.projects;
  name: string;
  /** Short line under the cover. */
  category: string;
  /** Empty when the dates are not confirmed. */
  years: string;
  role: string;
  logo: string;
  /** Index into shots used as the cover, plus where to anchor the 4:5 crop. */
  cover: number;
  coverPosition?: string;
  shots: LegacyShot[];
  /** Links under the project's pictures (the company's live site, say). Never a code repository. */
  links?: { label: string; href: string }[];
  outcomes: string[];
  services: string[];
  engagement: string;
  oldCopy: { headline: string; paragraphs: readonly string[] };
  /** Where the old copy or imagery disagrees with the master profile, or needs Justin's call. */
  flags: string[];
  /** The slide (by number, e.g. '02') that takes the exact middle of the mosaic. A video still wins it. */
  middle?: string;
};

function shots(slug: string, leaveOut: string[] = []): LegacyShot[] {
  return LEGACY_SHOTS[slug].filter((s) => !leaveOut.includes(s.n)).map((s) => ({
    ...s,
    id: `${slug}-${s.n}`,
    src: legacyAsset(s.kind === 'video' ? `${slug}/${s.n}.mp4` : `${slug}/${s.n}.webp`),
    thumb: legacyAsset(s.kind === 'video' ? `${slug}/${s.n}-poster.webp` : `${slug}/${s.n}-sm.webp`),
  }));
}

/** `leaveOut`: slides (by number, e.g. '08') kept in the capture but not shown on the site. */
type ProjectInput = Omit<LegacyProject, 'logo' | 'shots' | 'oldCopy'> & { leaveOut?: string[] };

function project({ leaveOut, ...input }: ProjectInput): LegacyProject {
  return {
    ...input,
    logo: legacyAsset(`${input.slug}/logo.svg`),
    shots: shots(input.slug, leaveOut),
    oldCopy: LEGACY_COPY.home.projects[input.slug],
  };
}

export const LEGACY_PROJECTS: LegacyProject[] = [
  project({
    slug: 'fusion-worldwide',
    name: 'Fusion Worldwide',
    category: 'B2B Electronics',
    years: '2023–2024',
    role: 'Freelance Product Designer',
    cover: 0,
    // The company's live site (Justin, Dec 8 2026).
    links: [{ label: 'Visit Fusion Worldwide', href: 'https://www.fusionww.com/' }],
    // The sitemap diagram (02), the input field components (04) and the search overlay (08) are off
    // (Justin, Dec 7 2026: "can you remove this image", of #/showcase/fusion-worldwide/2, /8 and then /3).
    leaveOut: ['02', '04', '08'],
    outcomes: [
      'Cut ticket processing time 95%',
      'Unified 3 websites under one brand identity',
      'Converted 1,000+ assets from Sketch to Figma',
    ],
    services: ['Design System', 'Style Guide', 'E-commerce Design', 'Rebrand'],
    engagement:
      'Fusion Worldwide is an independent distributor of electronic components. Its buyers, OEMs and contract manufacturers, often come to it during a parts shortage. I worked freelance for Fusion and its sister brands Rocketchips and Prosemi, and set up one design system for all three websites. I also moved the design files from Sketch to Figma, wrote a style guide and partnered with the creative lead at the agency Big Human on the Fusion Worldwide rebrand.',
    flags: [
      'Old copy says "As the internal UX/UI designer". The master profile settles this as freelance (Freelance Product Designer).',
      '"cut ticket processing times by 95%" is in the master profile. The "2–6 weeks to 1–2 days" range is from raw LinkedIn only and needs Justin\'s OK before it is used.',
    ],
  }),
  project({
    slug: 'pawlicy-advisor',
    name: 'Pawlicy Advisor',
    category: 'Pet Insurance',
    years: '2019–2020',
    role: 'Principal Designer',
    // The company's live site (Justin, Dec 8 2026).
    links: [{ label: 'Visit Pawlicy Advisor', href: 'https://www.pawlicy.com/' }],
    // The printed mailer box (slide 08), fifth now that 04, 05 and 07 are left out.
    cover: 4,
    // The illustrated icon set (04), the illustrated dog breed avatars (05), the checkout screens (07)
    // and the Pet Insurance Masterclass pages (11) are off (Justin, Dec 7 2026: "can you remove this
    // image", of #/showcase/pawlicy-advisor/5, then /10, /4 and /5 again).
    leaveOut: ['04', '05', '07', '11'],
    outcomes: [
      'Owned the user experience end to end as employee number three',
      'Redesigned the full working purchase flow in a month, in production within three',
      'Contributed to a $6.5M Series A',
    ],
    services: ['Product Design', 'User Experience', 'Marketing Materials'],
    engagement:
      'I joined as employee number three and worked with the CEO and CTO on product strategy. I redesigned the platform and its purchase flow. Customer surveys identified the veterinary channel as a growth driver, so I made marketing materials, an educational YouTube series and lead generation tools.',
    flags: [
      'Old copy carried an acquisition-cost reduction figure the master profile says do NOT use (cut from the old copy Dec 4 2026). The paid-ad figures are off the site too: Justin, checklist doc Dec 4 2026, "Take out the paid ads".',
      'Old copy says the work "helped Pawlicy Advisor secure $6.5M in Series A funding" and "Fetching $6.5M in Series A funding". Approved wording is "Contributed to a $6.5M Series A".',
      'Old copy carried a conversion-rate claim. Withdrawn Dec 4 2026: Justin dropped it, so it is cut from the old copy and used nowhere.',
      'Image 12 shows people at a trade show booth.',
    ],
  }),
  project({
    slug: 'cheers-cash',
    name: 'Cheers Cash',
    category: 'Sports Cashback',
    years: '',
    role: '',
    cover: 0,
    // The company's live site (Justin, Dec 8 2026).
    links: [{ label: 'Visit Cheers Cash', href: 'https://cheerscash.com/' }],
    // The Cheers logo on blue (02) in the middle of the mosaic (Justin, Dec 7 2026: "can you put this in the
    // middle of the grid", of #/showcase/cheers-cash/2).
    middle: '02',
    outcomes: [
      'Shopify app piloted by 25 brands',
      'MVPs for web, Chrome and iPhone',
      'Led branding, UX and product development',
    ],
    services: ['Branding', 'User Experience', 'Product Development'],
    engagement:
      'I led branding, user experience and product development for Cheers Cash, a sports cashback company. The work covered several minimum viable products: a desktop web app, a Chrome extension and an iPhone app. We ran pilots with brands, and the work resulted in a Shopify app piloted by 25 brands.',
    flags: [
      'Title, dates and whether this was freelance are still [CONFIRM] in the master profile, so no role or years are shown.',
      'Standing decision: Cheers Cash is left off the resume, and off the new site since Dec 8 2026 (Justin; it stays in Storybook).',
      'Old copy names two pilot brands. Imagery shows third-party brands: a baseball team, a furniture retailer, a TV news still and retailer logos.',
    ],
  }),
  project({
    slug: 'toweriq',
    name: 'TowerIQ',
    category: 'Commercial Insurance',
    years: '2017–2018',
    role: 'Principal Designer (Freelance)',
    cover: 0,
    // ReSource Pro's news of the 2022 acquisition (master profile: "TowerIQ was acquired by ReSource Pro
    // in 2022"), at Justin's request, Dec 8 2026.
    links: [{ label: 'Read about the ReSource Pro acquisition', href: 'https://www.resourcepro.com/news/resource-pro-acquires-boston-based-insurtech-startup-toweriq/' }],
    // The earlier app with the old logo (03), the workflow diagram (05), the research spreadsheet (06),
    // the broker and client messaging (09), the application review with carrier logos (11) and the angled
    // about page collage (15) are off (Justin, Dec 7 2026: "can you remove this", of
    // #/showcase/toweriq/5, /15, /8, /5 and /9, then /3).
    leaveOut: ['03', '05', '06', '09', '11', '15'],
    // The TowerIQ logo on blue (02) in the middle of the mosaic (Justin, Dec 9 2026: "can you make this the middle
    // image", of #/showcase/toweriq/2). The home card keeps the dashboard (01).
    middle: '02',
    // The funding outcome came off (Justin, Dec 13 2026): no "secured" wording, and the seed round never leads.
    outcomes: [
      'Overhauled version one of the brokerage app',
      'New brand identity, marketing website and pitch decks',
    ],
    services: ['Product Design', 'Brand Identity', 'Marketing Website', 'Pitch Decks'],
    engagement:
      'TowerIQ was a commercial insurance brokerage startup. I was its interim design partner, a freelance engagement alongside my role at Barstool Sports. I overhauled the first version of the brokerage app and made the brand identity, marketing website and sales pitch decks used with partners and venture capital firms. ReSource Pro acquired TowerIQ in 2022.',
    flags: [
      'Old copy presents this as a Principal Designer role. The master profile keeps "(Freelance)": a side engagement during Barstool Sports.',
      'Old copy names two investors. Imagery shows carrier logos, a broker brand and team headshots.',
      'Old copy says the redesign led to the acquisition ("ultimately leading to its acquisition"). The master profile only states TowerIQ was acquired by ReSource Pro in 2022.',
    ],
  }),
  project({
    slug: 'one-bite',
    name: 'One Bite',
    category: 'Barstool Sports',
    years: '2017–2019',
    role: 'Interdisciplinary Art Director',
    cover: 5,
    // The app on the App Store, with the words Justin gave for the About page (Dec 3 2026; here Dec 8).
    links: [{ label: 'Download One Bite App', href: 'https://apps.apple.com/us/app/one-bite-by-barstool-sports/id1356660515' }],
    outcomes: [
      'Launched the iOS app in six weeks',
      '175,000 downloads in the first few months',
      '10,000+ pizza orders in the same period',
    ],
    services: ['Product Design', 'Product Management', 'iOS App Design'],
    engagement:
      'One Bite is the pizza review app from Barstool Sports, where I was Interdisciplinary Art Director. On this project I was both lead product designer and product manager, working with company leadership, including the CTO. We planned, designed, built and launched the iOS app in six weeks.',
    flags: [
      'Old copy names two people and two sponsors. Portfolio rule so far: no personal names in copy.',
      'Imagery shows a public figure in the app screens, an app icon with his face, and a press article screenshot.',
      'Never imply Justin wrote the One Bite app code (copywriter note, Dec 1 2026).',
      'Old copy says "In 2018". The launch year is not in the master profile, so the panel shows the Barstool Sports role dates, 2017–2019.',
    ],
  }),
  project({
    slug: 'tablelist',
    name: 'Tablelist',
    category: 'Events and Venues',
    years: '2014–2017',
    role: 'Principal Designer',
    cover: 0,
    // The company's live site (Justin, Dec 8 2026).
    links: [{ label: 'Visit TablelistPro', href: 'https://www.tablelistpro.com/' }],
    // The home and city pages (03), the event series and venue pages (05) and the promoter app (09) are
    // off (Justin, Dec 7 2026: "can you remove this", of #/showcase/tablelist/3, then /4 and /7).
    leaveOut: ['03', '05', '09'],
    outcomes: [
      'Grew organic search traffic 2,100%',
      '400% return on investment in six months',
      'Redesigned the iOS and Android promoter apps',
    ],
    services: ['Product Design', 'Platform Redesign', 'iOS and Android Apps'],
    engagement:
      'I was principal designer at Tablelist, an event and venue discovery platform, and led a full redesign of it. The redesign covered the iOS and Android promoter apps, bottle service, ticketing and reservations. I also laid the groundwork for integration with NightPro venue management software.',
    flags: [
      'Standing decision: Tablelist goes on the resume only when relevant to the job. Justin decides for the site.',
      'Imagery shows performers, event artwork and nightlife photography of people.',
    ],
  }),
];

/** Site-wide files from the old site that do not belong to one project. */
export const LEGACY_SITE_FILES: { file: string; label: string; note?: string }[] = [
  {
    file: 'site/about-image.webp',
    label: 'About page image',
    note: 'A collage of personal and family photos. Kept out of the public repo (.gitignore) until Justin says otherwise.',
  },
  {
    file: 'site/about-logo-ticker.svg',
    label: 'About page logo strip',
    note: 'Includes logos that are not in the master profile. See status "confirm" in src/content/logos.ts.',
  },
  { file: 'site/icon-one-team.svg', label: 'Icon: One Team' },
  { file: 'site/icon-proactive.svg', label: 'Icon: Proactive by Nature' },
  { file: 'site/icon-progress.svg', label: 'Icon: Progress Over Perfection' },
  { file: 'site/icon-prototyping.svg', label: 'Icon: Hands-On Prototyping' },
  { file: 'site/icon-scaling.svg', label: 'Icon: Scaling to Fit' },
  { file: 'site/icon-long-term.svg', label: 'Icon: Long-Term Value' },
  { file: 'site/arrow-back.svg', label: 'Carousel arrow: back' },
  { file: 'site/arrow-next.svg', label: 'Carousel arrow: next' },
  { file: 'site/og-image.webp', label: 'Social share image' },
  { file: 'site/favicon.webp', label: 'Favicon (32px)' },
];

/** Flags on the old copy that are not tied to one project. */
export const LEGACY_FLAGS: string[] = [
  'Hero and About say the design systems "secure funding" and that the work "helped them raise $2M in seed funding and $6.5M in Series A". Approved wording for Pawlicy Advisor is "Contributed to a $6.5M Series A".',
  'About says "Over the last 10+ years". The approved copy says "over a decade in design and technology" (Justin, Dec 4 2026).',
  'Old copy says "husband and father of two". The copywriter\'s locked term is "dad of two".',
  'The pages show an email address. It is left out of this repo because the repo is public.',
  'Filler the writing rules cut: seamlessly, impactful, streamlined, "drive growth".',
];

export { LEGACY_COPY };

/** Projects kept off the site (they stay in Storybook): Cheers Cash since Dec 8 2026 (Justin: "remove … cheers-cash from my case studies"). */
export const OFF_SITE = new Set(['cheers-cash']);

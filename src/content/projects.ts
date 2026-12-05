import eventpipeCover from '@/assets/projects/eventpipe.jpg';
import merakiCover from '@/assets/projects/meraki.jpg';
import nimbusCover from '@/assets/projects/nimbus.jpg';
import rollinAsiaCover from '@/assets/projects/rollin-asia.jpg';
import tenforeCover from '@/assets/projects/tenfore-golf.jpg';

/**
 * Home page project grid.
 * Names, engagement types and years come from Resume-Master/master-experience.md and
 * justin-master-profile.md. Covers are logo-on-color placeholders until real project imagery exists.
 */
export type Project = {
  id: string;
  name: string;
  /** Short status label shown after the slash, e.g. "Contract 2026". */
  kind: string;
  year: string;
  /** Logo id from src/content/logos.ts, drawn white on the cover. */
  logo: string;
  /** Cover background (CSS). */
  cover: string;
  /** Cover aspect ratio, varied for the staggered grid. */
  aspect: string;
  /** Logo scale on the cover (tall lockups need more). */
  logoScale?: number;
  /** Optional cover image; replaces the logo-on-color cover. */
  image?: string;
  href?: string;
  /** Small mono tags (list layout), e.g. "Design system". */
  tags?: string[];
  /** One factual line under the title (list layout). */
  summary?: string;
};

/** Earlier full list (all roles). The home page now features FEATURED_PROJECTS. */
export const PROJECTS: Project[] = [
  {
    id: 'nimbus',
    name: 'Nimbus',
    kind: 'Contract',
    year: '2026',
    logo: 'nimbus',
    cover: 'linear-gradient(135deg, #0f2a4a 0%, #1f5f8b 55%, #84d7d9 130%)',
    aspect: '16 / 10',
  },
  {
    id: 'tenfore-golf',
    name: 'TenFore Golf',
    kind: 'Contract',
    year: '2025',
    logo: 'tenfore-golf',
    cover: 'linear-gradient(160deg, #10291c 0%, #1d5a3a 60%, #4c9a6a 120%)',
    aspect: '4 / 5',
  },
  {
    id: 'eventpipe',
    name: 'EventPipe',
    kind: 'Full-time',
    year: '2024',
    logo: 'eventpipe',
    cover: 'linear-gradient(140deg, #1b1446 0%, #3b2a8f 60%, #7a6cf0 130%)',
    aspect: '4 / 3',
  },
  {
    id: 'fusion-worldwide',
    name: 'Fusion Worldwide',
    kind: 'Freelance',
    year: '2023',
    logo: 'fusion-worldwide',
    cover: 'linear-gradient(150deg, #1a1a1a 0%, #3a3a3a 100%)',
    aspect: '16 / 10',
  },
  {
    id: 'pawlicy-advisor',
    name: 'Pawlicy Advisor',
    kind: 'Principal Designer',
    year: '2019',
    logo: 'pawlicy-advisor',
    cover: 'linear-gradient(145deg, #3a1d5c 0%, #7b4bb5 100%)',
    aspect: '4 / 3',
  },
  {
    id: 'barstool-sports',
    name: 'Barstool Sports',
    kind: 'Art Director',
    year: '2017',
    logo: 'barstool-sports',
    cover: 'linear-gradient(150deg, #0b0b0b 0%, #2b2b2b 100%)',
    aspect: '4 / 5',
  },
  {
    id: 'draftkings',
    name: 'DraftKings',
    kind: 'Sr. Product Designer',
    year: '2017',
    logo: 'draftkings',
    cover: 'linear-gradient(150deg, #0e1a10 0%, #2f5d2b 100%)',
    aspect: '16 / 10',
    logoScale: 1.4,
  },
  {
    id: 'sea-cup-2026',
    name: 'SEA Cup 2026',
    kind: 'Personal',
    year: '2026',
    logo: 'sea-cup-2026',
    cover: 'linear-gradient(160deg, #4a2a05 0%, #c27a12 70%, #faa221 130%)',
    aspect: '4 / 3',
    logoScale: 3,
  },
];

/**
 * Home page case studies: design-system work. Covers are ls.graphics mockups of the live work
 * on simple colour backgrounds (carlthomasiv.com style).
 * Meraki and Rollin' Asia are concept work that is NOT in the master profile yet: labels say Concept,
 * and Justin should confirm how to describe them before they ship.
 */
export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'nimbus',
    name: 'Nimbus',
    kind: 'Contract',
    year: '2026',
    logo: 'nimbus',
    cover: '#dde9f6',
    aspect: '4 / 3',
    image: nimbusCover,
    tags: ['Design system', 'Ad tech', 'Prototypes'],
    summary: 'Design system and clickable product prototypes for adsbynimbus.com.',
  },
  {
    id: 'tenfore-golf',
    name: 'TenFore Golf',
    kind: 'Contract',
    year: '2025',
    logo: 'tenfore-golf',
    cover: '#dfeee4',
    aspect: '4 / 3',
    image: tenforeCover,
    tags: ['Design systems', 'POS', 'Golf'],
    summary: 'Design systems for a golf venue platform, from point of sale to kiosk and email.',
  },
  {
    id: 'eventpipe',
    name: 'EventPipe',
    kind: 'Full-time',
    year: '2024',
    logo: 'eventpipe',
    cover: '#e7e4fb',
    aspect: '4 / 3',
    image: eventpipeCover,
    tags: ['Design system', 'Booking', 'Vue'],
    summary: 'Presto booking design system and prototypes for event hotel booking.',
  },
  {
    id: 'meraki',
    name: 'Meraki Spa',
    kind: 'Concept',
    year: '2026',
    logo: 'nimbus',
    cover: '#dcefee',
    aspect: '4 / 3',
    image: merakiCover,
    tags: ['Website', 'Booking', 'Brand'],
    summary: 'Website audit, booking prototypes and a growth plan pitch for a two-location spa.',
  },
  {
    id: 'rollin-asia',
    name: "Rollin' Asia",
    kind: 'Concept',
    year: '2026',
    logo: 'nimbus',
    cover: '#f6eedd',
    aspect: '4 / 3',
    image: rollinAsiaCover,
    tags: ['Website', 'Brand', 'Restaurant'],
    summary: 'Website mockups and brand for a noodle restaurant in Woburn, MA.',
  },
];

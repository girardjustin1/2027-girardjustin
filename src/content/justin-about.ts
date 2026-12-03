import type { AboutContent } from '@/components/about/about-section';
import photo from '@/assets/about/justin-about-color.jpg';
import photoBw from '@/assets/about/justin-about.jpg';

/**
 * DRAFT COPY — not final.
 * Text is the LinkedIn About from Profile and Team/LinkedIn Profile/linkedin-rewrite-2026-11-11.md
 * (minus the "Portfolio:" line). It has NOT passed Walter Writes yet: Walter detect scored it 72
 * (likely AI) and the Dec 1 humanize pass failed the locked-terms/facts check, so it was not used.
 * Replace once Justin approves final copy.
 */
export const JUSTIN_ABOUT: AboutContent = {
  heading: 'Justin Girard',
  intro: [
    "I'm a product designer and design systems designer. I prototype and build design systems in React, TypeScript, and Storybook, working with founders from concept to launch. At Pawlicy Advisor, I redesigned the purchase flow and conversion went from 9% to 22%; the work contributed to a $6.5M Series A.",
  ],
  highlightsLabel: 'A few other results',
  highlights: [
    'At Barstool Sports, I was the lead product designer and product manager for the One Bite iOS app. We planned, designed, built, and launched it in six weeks. It reached 175,000 downloads and more than 10,000 pizza orders in the first few months, with sponsorships from Slice and Frank\'s RedHot.',
    'At Fusion Worldwide, I established a design system across 3 websites, converted 1000+ assets from Sketch to Figma, and cut ticket processing times by 95%.',
    'In 2026 I built the tournament platform for SEA Cup 2026, covering registration, pairings, live scoring, and a leaderboard. All 45 players used it on event day. I used Claude Code and OpenAI Codex to help prototype and build it.',
  ],
  outro: [
    "I also do contract work as a design systems designer. Recent systems include TenFore Golf (tee-time booking, point of sale, and a design system that ships in an app supporting 13+ golf course brands), EventPipe's Presto ticketing system in Vue 3 and Storybook, and the Nimbus design system, themed from a Figma token export.",
    "I'm looking for a remote full-time role as a Senior Product Designer, Product Designer, Design Systems Designer, Design Technologist, or Founding Designer.",
  ],
  photo: {
    src: photo,
    alt: 'Justin Girard on a rocky beach at sunset, lifting his daughter and kissing her cheek.',
    focus: '50% 62%',
  },
};

/** Alternate black-and-white photo (the first one Justin supplied). */
export const JUSTIN_ABOUT_PHOTO_BW: AboutContent['photo'] = {
  src: photoBw,
  alt: 'Justin Girard sitting in the sand at the beach with his daughter, in black and white.',
  focus: '50% 78%',
};

/**
 * The three family photos Justin gave on Dec 3 2026 (references/120226). They show his wife and
 * children, and this repository is public, so the files stay out of git until he says they can go
 * in (.gitignore). Looked up, not imported, so the site still builds where they are missing.
 */
const FAMILY = import.meta.glob<string>('../assets/about/family-*.jpg', { eager: true, import: 'default' });
const family = (name: string) => FAMILY[`../assets/about/family-${name}.jpg`];

/**
 * The photos for the home page's header: the two Justin gave first and, where the files are
 * present, the three family photos. Shown as a fan of prints.
 */
export const JUSTIN_FAMILY_PHOTOS: { src: string; alt: string; position?: string }[] = [
  { src: photoBw, alt: JUSTIN_ABOUT_PHOTO_BW!.alt, position: JUSTIN_ABOUT_PHOTO_BW!.focus },
  { src: family('sunset'), alt: 'Justin lifting one daughter into the air on a beach at sunset, beside his wife and their other daughter.', position: '45% 60%' },
  { src: photo, alt: JUSTIN_ABOUT.photo!.alt, position: '45% 50%' },
  { src: family('shore'), alt: "Justin's two daughters seen from behind at the water's edge, framed by their parents' joined hands.", position: '50% 50%' },
  { src: family('studio'), alt: 'Justin, his wife and their two daughters, smiling in a studio portrait.', position: '50% 30%' },
].filter((item) => Boolean(item.src));

/**
 * The one photo under the home page's headline (Justin, Dec 3 2026: "can we just use one photo",
 * then this one, IMG_6463, with the caption "Merry Xmas 2026"): the family at Christmas. Like the
 * other family photos its file is not in git; without it the black-and-white photo of Justin stands
 * in, with its own caption.
 */
export const JUSTIN_HEADER_PHOTO: { src: string; alt: string; position?: string; caption: string } = family('xmas')
  ? {
      src: family('xmas'),
      alt: 'Justin, his wife and their two daughters standing in front of a canopy bed dressed with greenery for Christmas.',
      position: '50% 85%',
      caption: 'Merry Xmas 2026',
    }
  : { src: photoBw, alt: JUSTIN_ABOUT_PHOTO_BW!.alt, position: JUSTIN_ABOUT_PHOTO_BW!.focus, caption: 'Justin Girard, product designer' };

/**
 * Every photo Justin has given of himself and his family, by name, for the About page. The family
 * ones are present only where their files are (they are not in git): look before using one.
 */
export const JUSTIN_PHOTOS = {
  beach: { src: photoBw, alt: JUSTIN_ABOUT_PHOTO_BW!.alt, position: JUSTIN_ABOUT_PHOTO_BW!.focus },
  kiss: { src: photo, alt: JUSTIN_ABOUT.photo!.alt, position: '45% 50%' },
  sunset: { src: family('sunset'), alt: 'Justin lifting one daughter into the air on a beach at sunset, beside his wife and their other daughter.', position: '45% 60%' },
  shore: { src: family('shore'), alt: "Justin's two daughters seen from behind at the water's edge, framed by their parents' joined hands.", position: '50% 50%' },
  studio: { src: family('studio'), alt: 'Justin, his wife and their two daughters, smiling in a studio portrait.', position: '50% 30%' },
  canopy: { src: family('xmas'), alt: 'Justin, his wife and their two daughters standing in front of a canopy bed dressed with greenery for Christmas.', position: '50% 85%' },
  sofa: { src: family('sofa'), alt: 'Justin, his wife and their two daughters on a white sofa in front of a brick wall, beside a Christmas tree.', position: '50% 72%' },
} satisfies Record<string, { src: string | undefined; alt: string; position?: string }>;

/** The ones among `names` whose files are present, in that order. */
export const justinPhotos = (...names: (keyof typeof JUSTIN_PHOTOS)[]) =>
  names.map((name) => JUSTIN_PHOTOS[name]).filter((item): item is { src: string; alt: string; position: string } => Boolean(item.src));

/**
 * Small things seen from above, cut out, for the About page's table of photos (Justin, Dec 3 2026:
 * "objects ... isolated on the white background and composed with the existing photo style ... just
 * objects top down ... laid out in the page"). Made for him with Higgsfield (GPT Image 2.6, then its
 * background remover): pictures of things, not photographs of his own. What they are comes from
 * what he has said of himself: design and code, golf, a dad of two who draws up app ideas, and a
 * slice of pizza for the pizza review app.
 */
const OBJECTS = import.meta.glob<string>('../assets/about/objects/*.webp', { eager: true, import: 'default' });
const thing = (name: string) => OBJECTS[`../assets/about/objects/${name}.webp`];

/**
 * How wide each thing's picture is in life, in centimetres (the whole picture: a pen lying across a
 * pad, a cup with its handle), so they keep their true proportions to one another (Justin, Dec 3
 * 2026: "make sure the objects have realistic proportions"). A golf ball is a seventh of a keyboard.
 */
const LIFE_SIZE: Record<string, number> = {
  keyboard: 30,
  sketchbook: 28,
  pizza: 20,
  cap: 19,
  drawing: 17,
  swatches: 14,
  bunny: 14,
  latte: 12,
  notes: 12,
  glove: 11,
  crayons: 9,
  bows: 8,
  phone: 7.2,
  pencil: 7,
  tees: 6.5,
  ball: 4.3,
};
/** The table's width a centimetre takes, in hundredths of that width: the keyboard is a fifth of the table. */
const PER_CM = 0.64;

/**
 * Where each thing lies round the fan of prints: `x`, `y` as shares of the table, `turn` in degrees.
 * Its width follows its size in life. Laid out for three prints in the middle three fifths of the
 * table: a row above, a row below, and a few down each side.
 */
export const JUSTIN_TABLE_OBJECTS = [
  // Above the prints.
  { name: 'sketchbook', x: 13.5, y: 10, turn: -8 },
  { name: 'swatches', x: 30.5, y: 8.5, turn: 14 },
  { name: 'tees', x: 41, y: 8, turn: 22 },
  { name: 'latte', x: 51, y: 8.5, turn: -12 },
  { name: 'drawing', x: 64, y: 8.5, turn: 6 },
  { name: 'crayons', x: 76.5, y: 10, turn: -18 },
  { name: 'bows', x: 86.5, y: 11, turn: 10 },
  // Down the left side.
  { name: 'glove', x: 8.5, y: 36, turn: -14 },
  { name: 'ball', x: 14.5, y: 54, turn: 0 },
  { name: 'phone', x: 7.5, y: 68, turn: -7 },
  // Down the right side.
  { name: 'cap', x: 91, y: 37, turn: 12 },
  { name: 'pencil', x: 86, y: 56, turn: 18 },
  { name: 'bunny', x: 92.5, y: 70, turn: -9 },
  // Below them.
  { name: 'keyboard', x: 25, y: 91, turn: 4 },
  { name: 'notes', x: 43, y: 91.5, turn: 9 },
  { name: 'pizza', x: 58, y: 91, turn: -10 },
]
  .map((object) => ({ ...object, w: +(LIFE_SIZE[object.name] * PER_CM).toFixed(2), src: thing(object.name) }))
  .filter((object): object is typeof object & { src: string } => Boolean(object.src));

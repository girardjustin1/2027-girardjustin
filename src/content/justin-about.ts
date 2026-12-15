import type { AboutContent } from '@/components/about/about-section';
import photo from '@/assets/about/justin-about-color.jpg';
import photoBw from '@/assets/about/justin-about.jpg';

/**
 * DRAFT COPY — not final. Dec 4 2026: highlights and outro replaced with the GJ Copywriter Agent's
 * number-free set (Pawlicy conversion claim withdrawn; the November results lines are retired).
 * Text is the LinkedIn About from Profile and Team/LinkedIn Profile/linkedin-rewrite-2026-11-11.md
 * (minus the "Portfolio:" line). It has NOT passed Walter Writes yet: Walter detect scored it 72
 * (likely AI) and the Dec 1 humanize pass failed the locked-terms/facts check, so it was not used.
 * Replace once Justin approves final copy.
 */
export const JUSTIN_ABOUT: AboutContent = {
  heading: 'Justin Girard',
  intro: [
    "I'm a product designer and design systems designer. I prototype and build design systems in React, TypeScript, and Storybook, working with founders from concept to launch.",
  ],
  highlightsLabel: 'Recent work',
  highlights: [
    'At Barstool Sports I was the lead product designer and product manager for the One Bite iOS app.',
    'At Fusion Worldwide I moved the design files from Sketch to Figma and put its websites on one design system.',
    'I built the tournament platform for SEA Cup 2026, a golf event I organized on my own, with AI assistance in Claude Code.',
  ],
  outro: [
    'I also do contract design systems work, for an event hotel booking platform, a publisher ad platform and golf venues.',
    "I'm open to remote work: full-time, contract or fractional.",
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
 * The family photos Justin gave on Dec 3 2026 (references/120226). They show his wife and children
 * and were kept out of git, this repository being public, until he said they could go in ("Publish
 * them", Dec 3 2026). Looked up, not imported, so the site still builds where one is missing.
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
 * then this one, IMG_6463, with the caption "Merry Xmas 2026"): the family at Christmas. Should its
 * file ever be missing, the black-and-white photo of Justin stands in, with its own caption.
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
 * Every photo Justin has given of himself and his family, by name, for the About page. A family
 * one is present only where its file is: look before using one.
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
 * Where each thing lies round the prints: `x`, `y` as shares of the table, `turn` in degrees. Its
 * width follows its size in life. Laid out for six prints across the middle of the table: a row of
 * things above them and a row below.
 */
export const JUSTIN_TABLE_OBJECTS = [
  // Above the prints.
  { name: 'sketchbook', x: 12, y: 13, turn: -8 },
  { name: 'swatches', x: 28, y: 11, turn: 14 },
  { name: 'ball', x: 36.5, y: 17, turn: 0 },
  { name: 'tees', x: 42.5, y: 10, turn: 22 },
  { name: 'latte', x: 52, y: 11, turn: -12 },
  { name: 'drawing', x: 65, y: 11, turn: 6 },
  { name: 'crayons', x: 77, y: 13, turn: -18 },
  { name: 'bows', x: 86, y: 11, turn: 10 },
  { name: 'pencil', x: 93.5, y: 17, turn: 18 },
  // Below them.
  { name: 'glove', x: 6, y: 86, turn: -14 },
  { name: 'keyboard', x: 22, y: 89.5, turn: 4 },
  { name: 'phone', x: 36.5, y: 88, turn: -7 },
  { name: 'notes', x: 46, y: 89.5, turn: 9 },
  { name: 'pizza', x: 59, y: 89, turn: -10 },
  { name: 'cap', x: 74.5, y: 88, turn: 12 },
  { name: 'bunny', x: 89, y: 88, turn: -9 },
]
  .map((object) => ({ ...object, w: +(LIFE_SIZE[object.name] * PER_CM).toFixed(2), src: thing(object.name) }))
  .filter((object): object is typeof object & { src: string } => Boolean(object.src));

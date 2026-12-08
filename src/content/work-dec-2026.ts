import type { ShowcaseProject } from '@/components/showcase/showcase';

/**
 * Four projects added Dec 7 2026 (Justin: "work on getting 4 new case studies up on my site ... link the
 * storybooks for the link that shows up below the image collages ... i have tagged an image as 'middle'
 * in the file names that i want in the very middle of the 9 picture grid").
 *
 * Pictures: the GJ Image Production Agent's finals, chosen by Justin into
 * references/case-studies_dec-2026/<project>/, here as WebP (1920 wide, and 800 wide for the mosaic).
 * Each is an exact capture of the project's own pages, screens and Storybook, placed in code or in an
 * ls.graphics device mockup (see Assets/image-production/<project>/…/manifest.json). Alt text: the
 * Portfolio Agent's, written from the pictures.
 *
 * Links: each project's public Storybook (Justin's rule: no code links, always the Storybook links).
 * Names, categories and years: the master profile (Meraki Spa and Rollin' Asia may be named, Dec 6
 * 2026). The categories are the Portfolio Agent's short labels, for the GJ Copywriter Agent to check.
 * No panel copy yet: the details sheet is off on the site, so `sections` stays empty until the
 * Copywriter writes it.
 */

/**
 * `h`: the picture's height at 1920 wide, when it is not 1087 (the 2560 × 1440 Nimbus renders are 1080).
 * `middle`: this is the project's middle picture, when its file name does not end in "-middle".
 * `thumbnail`: this picture, not the middle one, is the project's card on the home page.
 */
type Pic = { file: string; alt: string; h?: number; middle?: boolean; thumbnail?: boolean };

const FULL = import.meta.glob<string>('../assets/work-dec-2026/*/*.webp', { eager: true, import: 'default' });

function pics(folder: string, list: Pic[]) {
  return list.map((p, i) => {
    const at = (suffix: string) => {
      const url = FULL[`../assets/work-dec-2026/${folder}/${p.file}${suffix}.webp`];
      if (!url) throw new Error(`Missing picture ${folder}/${p.file}${suffix}.webp`);
      return url;
    };
    return { id: String(i + 1).padStart(2, '0'), kind: 'image' as const, src: at(''), thumb: at('-sm'), w: 1920, h: p.h ?? 1087, alt: p.alt };
  });
}

/**
 * A project led by its middle picture, the one Justin tagged "middle": it is the card's cover, picture 1
 * (the first one on a phone, where the pictures are a list), and the middle of the mosaic on a wide
 * screen (Justin, Dec 7 2026: "make sure the middle screenshots are the thumbnail as well as the first
 * image on mobile when you expand the case study"). The others keep their order, and the mosaic lays
 * them round the middle picture in that order, so the wide grid is the same as with it fifth.
 */
function project(input: Omit<ShowcaseProject, 'cover' | 'shots' | 'sections' | 'middle'> & { folder: string; pictures: Pic[] }): ShowcaseProject {
  const { folder, pictures, ...rest } = input;
  const at = pictures.findIndex((p) => p.middle || p.file.endsWith('-middle'));
  if (at < 0) throw new Error(`${folder}: no picture tagged "middle"`);
  const ordered = [pictures[at], ...pictures.filter((_, i) => i !== at)];
  const shots = pics(folder, ordered);
  const thumb = Math.max(0, ordered.findIndex((p) => p.thumbnail));
  return {
    ...rest,
    cover: { src: shots[thumb].src, alt: shots[thumb].alt, shot: thumb },
    shots,
    middle: 0,
    sections: [],
  };
}

export const NIMBUS_WORK = project({
  id: 'nimbus-design-systems',
  name: 'Nimbus',
  category: 'Publisher Ad Platform',
  years: '2026',
  folder: 'nimbus',
  links: [
    { label: 'View the Nimbus product Storybook', href: 'https://girardjustin1.github.io/nimbus-v1/' },
    { label: 'View the Nimbus blog Storybook', href: 'https://girardjustin1.github.io/nimbus-webflow/' },
  ],
  pictures: [
    { file: 'nimbus-blog-kit-03', alt: 'Nimbus blog pages on a laptop, a display and a tablet, among them the SDK 3.0 article' },
    { file: 'nimbus-blog-quality-03', alt: 'A Nimbus blog article open on a laptop, seen from above on dark grey' },
    { file: 'dark-chart-lines', alt: 'Coloured chart lines in the Nimbus palette on a dark ground' },
    { file: 'nimbus-middle', h: 1080, alt: 'The Nimbus wordmark over pink clouds on a teal sky' },
    { file: 'dark-funnel', alt: 'A five-stage funnel drawn in points of light in the Nimbus palette' },
    { file: 'nimbus-ds-dark-01', alt: 'Nimbus design system pages: colour tokens, the type scale and brand icons' },
    // The blog components turned 30 degrees on dark teal (Justin, Dec 8 2026), in place of
    // nimbus-screens-angle30-01. From Assets/image-production/nimbus/mosaic-angles-2026-12-06: exact captures.
    { file: 'nimbus-mosaic-angle30-02', alt: 'Nimbus blog components laid at an angle on dark teal: charts, stat cards with the blog’s sample figures, callouts and a code sample' },
    { file: 'nimbus-dark-03', h: 1080, alt: 'Points of light in the Nimbus palette drifting on a dark ground' },
    // The home page card (Justin, Dec 7 2026: "can we put this as the thumbnail on the homepage", of picture 9).
    { file: 'nimbus-product-07', h: 1080, thumbnail: true, alt: 'Two laptops showing the Nimbus dashboard, floating over pink clouds' },
  ],
});

/** Meraki's pictures in a shuffled order (Justin, Dec 7 2026: "can you randomize these", then "again"), set so the white ones alternate with the tinted ones. */
export const MERAKI_WORK = project({
  id: 'meraki-spa',
  name: 'Meraki Spa',
  category: 'Spa and Nail Salon',
  years: '2026',
  folder: 'meraki',
  links: [
    { label: 'View the Meraki website Storybook', href: 'https://girardjustin1.github.io/meraki-website/storybook/' },
    { label: 'View the Meraki inventory Storybook', href: 'https://girardjustin1.github.io/meraki-inventory-mgmt/storybook/' },
  ],
  pictures: [
    { file: 'meraki-inventory-device-03', alt: 'The Meraki inventory app on a laptop and two phones' },
    { file: 'meraki-social-01', alt: 'Meraki social posts and ads on dark green: a seasonal pedicure, salon hours and gift cards' },
    { file: 'meraki-inventory-system-03', alt: 'Meraki inventory app screens laid at an angle' },
    { file: 'meraki-screens-03', alt: 'The Meraki services page beside two phone pages: gift cards and a signature pedicure' },
    { file: 'meraki-middle', alt: 'The Meraki home page on a tablet on a wooden desk beside a vase' },
    { file: 'meraki-early-booking-phones-01', alt: 'Two phones on aqua showing the Meraki booking flow' },
    { file: 'meraki-system-02', alt: 'Meraki design system pages in columns: illustrations, colours, type and spacing' },
    { file: 'meraki-system-03', alt: 'Every Meraki page as phone screens laid at an angle' },
    { file: 'meraki-inventory-device-02', alt: 'Three phones showing the Meraki inventory app: a barcode scan and a product list' },
  ],
});

export const ROLLIN_ASIA_WORK = project({
  id: 'rollin-asia',
  name: 'Rollin’ Asia',
  category: 'Restaurant',
  years: '2026',
  folder: 'rollin-asia',
  // The restaurant's live site, beside its Storybook (Justin, Dec 8 2026).
  links: [
    { label: 'Visit Rollin’ Asia', href: 'https://rollinasiarestaurant.com/' },
    { label: 'View the Rollin’ Asia Storybook', href: 'https://rollinasia-storybook.vercel.app/' },
  ],
  pictures: [
    { file: 'rollin-asia-now-open-03', alt: 'A Rollin’ Asia “Now Open” sidewalk sign with the mascot waving' },
    { file: 'rollin-asia-print-02', alt: 'Rollin’ Asia mascot stickers in red ink on an orange ground' },
    { file: 'rollin-asia-screens-01', alt: 'Six Rollin’ Asia phone pages in a row on dark red: menu, catering and appetizers' },
    { file: 'rollin-asia-spread-03', alt: 'Rollin’ Asia takeout boxes, bowls and chopstick sleeves with dumplings, noodles and fried chicken' },
    { file: 'rollin-asia-middle', alt: 'The Rollin’ Asia menu page, “Good noodles. Good mood.”, on a laptop resting on an orange seat' },
    { file: 'rollin-asia-system-02', alt: 'Rollin’ Asia brand system pages in columns: colours, type, mascot and icons' },
    { file: 'rollin-asia-system-03', alt: 'Rollin’ Asia pages and phone screens as a wall on red' },
    // From the illustration set (Assets/image-production/rollin-asia/illustration-food-2026-12-06), in place of rollin-asia-wall-02 (Justin, Dec 7 2026).
    { file: 'rollin-asia-icons-01', alt: 'The Rollin’ Asia icon set in red line art on cream: dietary marks, spice levels, ingredients and ordering icons' },
    { file: 'rollin-asia-wide-03', alt: 'The Rollin’ Asia mascot holding a chili pepper beside a box of fried chicken' },
  ],
});

/** ROAR's pictures in a shuffled order (Justin, Dec 7 2026: "can you randomize these", asked twice), set so the dark and the light ones alternate round the grid. */
export const ROAR_WORK = project({
  id: 'roar',
  name: 'ROAR',
  category: 'Sports Picks',
  years: '2026',
  folder: 'roar',
  // Every ROAR picture on ROAR blue #2F4BFF since Dec 8 2026 (Justin; Assets/image-production/roar/blue-ground-2026-12-08).
  links: [{ label: 'Read the ROAR case study', href: 'https://girardjustin1.github.io/roar/?path=/docs/case-study-the-problem--docs' }],
  pictures: [
    // The middle picture (Justin, Dec 7 2026), after roar-middle, roar-cappers-scene-03 and roar-brand-01.
    // From Assets/image-production/roar/brand-library-2026-12-06: ROAR's own wordmark; the brush backdrop is
    // AI-generated (that run's manifest).
    { file: 'roar-brand-04', middle: true, alt: 'The ROAR wordmark in white over dark brush strokes on ROAR blue' },
    // In place of roar-flows-01 (Justin, Dec 7 2026). From Assets/image-production/roar/case-study-2026-12-06;
    // turned 30 degrees the same way as roar-screens-03, same 28 screens (Justin, Dec 8 2026; roar/angle-match-2026-12-08).
    { file: 'roar-system-03', alt: 'ROAR screens laid at an angle as a wall on ROAR blue: the feed, bet ideas, cappers and the sign-up screen' },
    // From the brand library set (Assets/image-production/roar/brand-library-2026-12-06), in place of roar-hero-03 (Justin, Dec 7 2026).
    { file: 'roar-architecture-01', alt: 'ROAR’s system overview on a laptop on ROAR blue: sources, engine, data and experience' },
    // In place of roar-assets-01 (Justin, Dec 7 2026). From Assets/image-production/roar/cappers-record-2026-12-07:
    // the phone screens are exact captures; the paint-stroke backdrop is AI-generated (that run's manifest).
    { file: 'roar-cappers-scene-03', alt: 'Two phones showing ROAR’s cappers list and a capper’s record by league and bet type, between dark and lime paint strokes on ROAR blue' },
    // In place of roar-cappers-03 (Justin, Dec 7 2026). From Assets/image-production/roar/brand-library-2026-12-06:
    // ROAR's finished ads and their backdrops; the brush backdrops are AI-generated (that run's manifest).
    { file: 'roar-brand-03', alt: 'A wall of ROAR ads on blue: “Tail it. Or fade it.”, “Said by a guest. On their record.” and “3 of 4 legs hit. Lost by one leg.”' },
    { file: 'roar-system-02', alt: 'ROAR design library pages in columns: logo, colours, type and components' },
    { file: 'roar-assets-02', alt: 'ROAR screens in a row on ROAR blue: favorites, a game and the board' },
    { file: 'roar-mosaic-01', alt: 'ROAR components laid flat on ROAR blue: score cards, pick cards and buttons' },
    // The ninth picture (Justin, Dec 8 2026). From Assets/image-production/roar/brand-library-2026-12-06:
    // exact screen captures, turned 30 degrees on the light ground (that run's manifest).
    { file: 'roar-screens-03', alt: 'ROAR screens turned at an angle on ROAR blue: the feed, saved bets, the review queue, cappers and a bet idea' },
  ],
});

/** Newest first. */
export const WORK_DEC_2026: ShowcaseProject[] = [NIMBUS_WORK, ROAR_WORK, MERAKI_WORK, ROLLIN_ASIA_WORK];

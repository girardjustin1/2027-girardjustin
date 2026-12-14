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
  // The written case study link is off for now (Justin, Dec 14 2026: "remove the read the nimbus case study for now"),
  // while the project details pages are reworked; the page itself (#/work/nimbus) still exists.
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

/**
 * Meraki's pictures in a shuffled order (Justin, Dec 7 2026: "can you randomize these", then "again"), set so the white ones alternate with the tinted ones.
 * Product first since Dec 13 2026 (Justin, his WEF Future of Jobs pass: "Reframe Meraki only"): the label names the
 * inventory app, the social ads picture made way
 * for the inventory pages on dark green (his pick, "9: desktop on dark green"), since replaced by two iPhone 18 Pros (Dec 13).
 */
// Home-page card: the middle picture, the tablet on the desk (Justin, Dec 13 2026: back "with the original" after the laptop cover).
export const MERAKI_WORK = project({
  id: 'meraki-spa',
  name: 'Meraki Spa',
  category: 'Inventory App and Website',
  years: '2026',
  folder: 'meraki',
  // The live site first: Justin launched merakispainc.com on Dec 10 2026 and asked for it here on Dec 11.
  links: [
    { label: 'Visit merakispainc.com', href: 'https://www.merakispainc.com/' },
    { label: 'View the Meraki website Storybook', href: 'https://girardjustin1.github.io/meraki-website/storybook/' },
    { label: 'View the Meraki inventory Storybook', href: 'https://girardjustin1.github.io/meraki-inventory-mgmt/storybook/' },
  ],
  pictures: [
    // Order since Dec 13 2026 (Justin: "teal, then white color, teal, then white color for each background frame"): on a phone the
    // middle picture comes first, then these in order, so the grounds alternate light, teal, light, teal... (5 light, 4 teal).
    // Three straight iPhone 18 Pros on the Meraki teal (Justin, Dec 13 2026: the pages in meraki-inventory-backdrop-03 were cut
    // short so its nav floated; he chose three straight phones, "the color that I circled" #65C5C2). Exact captures of the live
    // prototype in ls.graphics, laid out three across (Assets/image-production/meraki-inventory/full-screen-macbook-2026-12-13).
    { file: 'meraki-inventory-three-phones-01', h: 1081, alt: 'Three phones on teal showing the Meraki inventory app: Home, the Stock list and Insights' },
    { file: 'meraki-inventory-device-03', alt: 'The Meraki inventory app on a laptop and two phones' },
    // In place of meraki-inventory-device-02 (Justin, Dec 13 2026: "Do 3 more screens in the same look and feel"). The scan screen is
    // the staged one with a generated camera photo of a generic bottle ("put the barcode in this image"); its barcode is invented.
    { file: 'meraki-inventory-three-phones-02', h: 1081, alt: 'Three phones on teal showing the Meraki inventory app: shelf counts, a barcode in the scanner and receiving a delivery' },
    { file: 'meraki-screens-03', alt: 'The Meraki services page beside two phone pages: gift cards and a signature pedicure' },
    { file: 'meraki-middle', alt: 'The Meraki home page on a tablet on a wooden desk beside a vase' },
    { file: 'meraki-early-booking-phones-01', alt: 'Two phones on aqua showing the Meraki booking flow' },
    { file: 'meraki-system-02', alt: 'Meraki design system pages in columns: illustrations, colours, type and spacing' },
    // In place of meraki-inventory-system-03 (Justin, Dec 13 2026: three more mobile frames "in the same look and feel").
    { file: 'meraki-inventory-three-phones-03', h: 1081, alt: 'Three phones on teal showing the Meraki inventory app: a polish in stock with its swatch, Chrome Base out of stock, and Reports' },
    { file: 'meraki-system-03', alt: 'Every Meraki page as phone screens laid at an angle' },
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

/**
 * EventPipe (Justin, Dec 8 2026: "can you get this case study loaded in", from his picks in ~/Desktop/eventpipe).
 * The GJ Image Production Agent's finals (Assets/image-production/eventpipe/…, see each run's manifest):
 * exact captures of the Presto, EventPipe Admin and Banner Lab Storybooks, in ls.graphics device mockups
 * or laid out in code. Hotel names on the screens stay (Justin's decision, Dec 8 2026). Admin is desktop-only.
 * Name, category and years: the master profile (event hotel booking; Lead Product Designer, Feb 2024 - Dec 2026).
 * Link: the case study's own Storybook (Justin, Dec 9 2026: "link to new case study work"), alone: the two epprestodesign
 * Storybooks he gave on Dec 3 2026 came off the same day (real names on them; they stay public, unlinked).
 */
export const EVENTPIPE_WORK = project({
  id: 'eventpipe',
  name: 'EventPipe',
  category: 'Event Hotel Booking',
  years: '2024–2026',
  folder: 'eventpipe',
  links: [
    { label: 'Read the EventPipe case study', href: 'https://girardjustin1.github.io/eventpipe-design-work-2026/?path=/docs/start-here-overview--docs' },
  ],
  // Twelve pictures at first; eventpipe-ops-04 (the Admin screens in a grid), eventpipe-pages-01 (three
  // documentation pages), eventpipe-skyline-03 (the dashboard before a night skyline), eventpipe-flow-01 (five phones in
  // the booking flow) and eventpipe-admin-03 (the Admin component docs) taken out (Justin, Dec 8 2026).
  pictures: [
    // Rows (Justin, Dec 8 2026): first asked for by product ("design system and eventpipe back end on the top ... banner lab
    // with the logo and preso on the bottom"), then set by his swaps and picks the same evening. Top row: Admin, then Banner Lab.
    // The Admin foundations wall, its ground made a quiet pale glow (Justin, Dec 8 2026). Assets/image-production/eventpipe/storybook-walls-2026-12-08
    // (revision_admin_02_ground): exact captures on an AI-generated ground.
    { file: 'eventpipe-admin-02', alt: 'EventPipe Admin design system pages laid at an angle: colours, type, breakpoints, border radius and elevation' },
    // In place of eventpipe-flat-03 (Justin, Dec 8 2026). Assets/image-production/eventpipe/storybook-walls-2026-12-08: exact Admin captures
    // on an AI-generated ground.
    { file: 'eventpipe-admin-05', alt: 'EventPipe Admin screens laid at an angle: editing a contracted event, its fees and settings, and a hotel’s reservations list' },
    // On bannerlab-02's pale teal ground, then remade with the Welcome screen once (it showed twice) (Justin, Dec 8 2026;
    // storybook-walls-2026-12-08, revision_bannerlab_04_ground and revision_look_alikes), then without image-model names.
    { file: 'eventpipe-bannerlab-04', alt: 'Banner Lab screens laid at an angle on a pale teal ground: the welcome page and branded event banners' },
    // Middle row: Banner Lab either side of the logo (pictures 4 and 5 switched, Justin, Dec 8 2026).
    // Added after picture 3, then switched with picture 5, then remade without image-model names (Justin, Dec 8 2026). Assets/image-production/eventpipe/storybook-walls-2026-12-08: exact Banner Lab
    // captures on an AI-generated ground.
    { file: 'eventpipe-bannerlab-01', alt: 'Banner Lab canvases and page text dialogs laid at an angle on deep blue: brand kits, landing pages and banners for sample events' },
    // In place of bannerlab-concept-d2-2-prompt-to-page (Justin, Dec 8 2026). From Assets/image-production/eventpipe/
    // banner-lab-concepts-case-study-2026-12-08/final, the -v2-nomodel version (no image-model names on screen: Justin's
    // "Name Higgsfield, not models" rule, applied to the site on Dec 8 2026).
    { file: 'bannerlab-concept-d2-1-canvas-to-page', alt: 'Banner Lab on a laptop, its canvas holding a brand kit, page mockups and three sets of banners, beside a phone showing the branded booking page' },
    // The middle picture and home page card (Justin, Dec 8 2026), after eventpipe-windows-middle (the logo on a hotel front
    // at night) and the light logo pictures (logo-light-09, -15, -08, -07). EventPipe's real logo SVG over an AI-generated
    // sky above clouds; Assets/image-production/eventpipe/directions-2026-12-08/final/eventpipe-sky-01.png. The logo centred and
    // made smaller at Justin's request (revision_sky_01_logo).
    { file: 'eventpipe-sky-middle', alt: 'The EventPipe logo in white on a deep blue sky above a sea of teal clouds, a peach glow along the horizon' },
    // Bottom row: Presto, the guest booking engine.
    { file: 'eventpipe-pages-03', alt: 'The Presto journey map, a Storybook documentation page, on a laptop over thin blue arcs' },
    // The first eventpipe-presto-05 (Justin's pick from ~/Desktop/eventpipe), back in place of eventpipe-admin-03 (Justin,
    // Dec 8 2026). Its remake without repeats follows it.
    { file: 'eventpipe-presto-05-first', alt: 'Presto booking pages laid at an angle on a light ground: the Summer Soccer Classic 2027 event page, hotel results and hotel details' },
    // Remade without repeats (the landing and hotel details pages had shown twice) (Justin, Dec 8 2026); storybook-walls-2026-12-08.
    { file: 'eventpipe-presto-05', alt: 'Presto booking pages laid at an angle on a light ground: an event page and hotel results' },
  ],
});

/** Newest first. */
export const WORK_DEC_2026: ShowcaseProject[] = [EVENTPIPE_WORK, NIMBUS_WORK, ROAR_WORK, MERAKI_WORK, ROLLIN_ASIA_WORK];

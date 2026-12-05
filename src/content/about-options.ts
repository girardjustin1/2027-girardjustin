import type { AboutContent } from '@/components/about/about-section';

import { JUSTIN_ABOUT } from './justin-about';

/**
 * About me copy options from the GJ Copywriter Agent (Dec 1 2026), copied verbatim by script from
 * Profile and Team/portfolio-about-me-2026-12-01.md. Justin's direction: personal, not results-driven;
 * dad and husband first, then making apps. Walter detect: A–C 17/100 (likely human); D under the
 * 50-word minimum. Locked terms: product designer, over a decade (was 20 years until Dec 4 2026), high school, dad of two, husband,
 * DraftKings, Barstool Sports, One Bite, TenFore Golf, Boston.
 * Justin picks which option goes live. Option B is the copywriter's recommendation.
 * Option E (added Dec 1 2026 at Justin's request): three paragraphs, no employer, client or product
 * names. Walter detect 17/100 (likely human). Also copied verbatim by script from the same file.
 */
export const ABOUT_OPTIONS = {
  "A": {
    "label": "short (hero or intro block)",
    "paragraphs": [
      "I'm a product designer in the Boston area. Been working in design and technology for over a decade. I started early, in high school, and haven't looked back. Mostly sports: DraftKings, Barstool Sports and now TenFore Golf.",
      "At home I'm a husband and a dad of two. I golf for fun. I love making things, so if an app idea comes to mind I tend to build it."
    ]
  },
  "B": {
    "label": "story (full About page)",
    "paragraphs": [
      "I started early with technology, in high school, and haven't looked back. I've worked in design and technology for over a decade. These days I'm a product designer, and most of my work has been in sports (fantasy sports at DraftKings, the One Bite app at Barstool Sports, golf software at TenFore Golf).",
      "I'm also a golfer, so work and the weekend overlap quite a bit.",
      "Mostly I love making things. If I get an idea, I build the app to try it out. The latest was a tournament platform for a golf event I helped organize.",
      "What matters most to me isn't on this site. I'm a husband and a dad of two, and they come first."
    ]
  },
  "C": {
    "label": "family first",
    "paragraphs": [
      "First, I'm a husband and a dad of two.",
      "Then I'm a product designer. Over a decade in design and technology, mostly in sports. I've been at it since high school and haven't seen a reason to stop.",
      "I golf for fun and I work on golf software, so the two overlap quite a bit. I love making things, so if an app idea comes to mind I tend to build it."
    ]
  },
  "D": {
    "label": "one line (footer, card or meta description)",
    "paragraphs": [
      "Product designer and dad of two. Over a decade in design and technology, mostly in sports. I make apps for whatever comes to mind."
    ]
  },
  "E": {
    "label": "three-paragraph story, no company names",
    "paragraphs": [
      "I started early with technology, in high school, and haven't looked back. I've worked in design and technology for over a decade. I spent a few years in visual design for advertising campaigns, then moved into product design, and that's where I've stayed.",
      "Most of my work since has been in sports: fantasy sports, sports media and, these days, golf. Along the way I've worked with founders at early-stage startups, taking products from concept to launch, and freelanced for enterprise and agency clients. Lately my focus is design systems. I build them as working code, so what gets designed and what gets built start from the same components.",
      "Away from work I'm a husband and a dad of two, and they come first. Golf is my hobby. I love making things, so if I get an idea for an app I build it to try it out. The latest was a tournament platform for a golf event I helped organize."
    ]
  }
} as const;

export type AboutOptionKey = keyof typeof ABOUT_OPTIONS;

/** About content using one copy option; keeps the photo and heading from JUSTIN_ABOUT. */
export function aboutWithOption(key: AboutOptionKey): AboutContent {
  return {
    heading: JUSTIN_ABOUT.heading,
    intro: [...ABOUT_OPTIONS[key].paragraphs],
    highlights: [],
    outro: [],
    photo: JUSTIN_ABOUT.photo,
  };
}

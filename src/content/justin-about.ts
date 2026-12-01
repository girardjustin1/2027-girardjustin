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

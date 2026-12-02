import { expect } from 'storybook/test';

import preview from '../../../.storybook/preview';

import { STORY_LINKS, storyNavLinks } from '@/components/site/story-nav';
import { HOME_MOTION, HOME_PROPS } from '@/content/home-props';
import { INTRO_STATEMENTS } from '@/content/intro-statements';

import { CARD_REVEALS, HomePage, STATEMENT_EFFECTS, TEXT_REVEALS } from './home-page';

const CASE_STUDY_STORY = '/?path=/story/case-studies-nimbus--case-study';

const meta = preview.meta({
  title: 'Pages/Home',
  component: HomePage,
  parameters: { layout: 'fullscreen' },
  args: {
    // Shared content (src/content/home-props.tsx): intro 4, Justin's pick.
    ...HOME_PROPS,
    // First card opens the case study template so the flow can be clicked through.
    projects: HOME_PROPS.projects.map((p, i) => (i === 0 ? { ...p, href: CASE_STUDY_STORY } : p)),
    // Global top bar; links open the matching stories.
    nav: storyNavLinks('work'),
    homeHref: STORY_LINKS.work,
    linkTarget: '_top',
    onToggleTheme: () => document.documentElement.classList.toggle('dark'),
  },
  argTypes: {
    // Options from the GJ Copywriter Agent (src/content/intro-statements.ts); pick one in Controls.
    statement: { control: 'select', options: [...INTRO_STATEMENTS] },
    statementEffect: {
      control: 'select',
      options: [...STATEMENT_EFFECTS],
      description: 'Intro animation for the statement (React Bits text effects). Unset = cipher.',
    },
    cardReveal: {
      control: 'select',
      options: [...CARD_REVEALS],
      description: 'How project thumbnails enter on scroll (staggered, once).',
    },
    captionEffect: {
      control: 'select',
      options: ['auto', ...TEXT_REVEALS],
      description: "Caption / list title intro. 'auto' follows the statement effect.",
    },
    workLayout: { control: 'inline-radio', options: ['grid', 'list'] },
    navStyle: { control: 'inline-radio', options: ['top', 'side'] },
    backdrop: { control: 'inline-radio', options: ['none', 'contour-tide'] },
  },
});

export const NoCipher = meta.story({ args: { cipher: false } });

/** Subtle white React Bits Contour Tide ocean behind the hero. Waves are random per load. */
export const WithContourTide = meta.story({ args: { backdrop: 'contour-tide' } });

/** Same backdrop with fixed, non-random waves (for comparison). */
export const WithContourTideFixed = meta.story({ args: { backdrop: 'contour-tide', randomWaves: false } });

/** Contour Tide + the numbered list. */
export const WithContourTideList = meta.story({ args: { backdrop: 'contour-tide', workLayout: 'list' } });

/** Case studies as a numbered list with mockup thumbnails (carlthomasiv.com). */
export const WorkAsList = meta.story({ args: { workLayout: 'list' } });

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(canvas.getByRole('link', { name: /Nimbus/ })).toHaveAttribute('href', CASE_STUDY_STORY);
  },
});

export const Intro1DesignSystems = meta.story({ args: { statement: INTRO_STATEMENTS[0] } });
export const Intro2LovesMakingThings = meta.story({ args: { statement: INTRO_STATEMENTS[1] } });
export const Intro3Founders = meta.story({ args: { statement: INTRO_STATEMENTS[2] } });
export const Intro4FirstPerson = meta.story({ args: { statement: INTRO_STATEMENTS[3] } });
export const Intro5WhateverApp = meta.story({ args: { statement: INTRO_STATEMENTS[4] } });

/* ------------------------------------------------------------------ */
/* Recommended combination                                             */
/* ------------------------------------------------------------------ */

/**
 * Best combination: cipher headline, captions that decode the same way, thumbnails that resolve
 * from pixels in a stagger, Contour Tide behind the hero. Scroll to see the lower cards arrive.
 */
export const Recommended = meta.story({
  args: { ...HOME_MOTION },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toBeVisible();
    // The caption is real text (and the link's name) before, during and after its decode.
    await expect(canvas.getByRole('link', { name: /Nimbus/ })).toHaveAttribute('href', CASE_STUDY_STORY);
  },
});

/** Recommended motion with the numbered list: thumbnails resolve, titles decode. */
export const RecommendedList = meta.story({ args: { ...HOME_MOTION, workLayout: 'list' } });

/* ------------------------------------------------------------------ */
/* Statement intro effects (intro 4, Contour Tide). Captions follow.   */
/* ------------------------------------------------------------------ */

const fx = { backdrop: 'contour-tide', cardReveal: 'fade-up' } as const;

/** Cipher Reveal (current): the sentence decodes out of scrambled characters, left to right. */
export const IntroFxCipher = meta.story({ args: { ...fx, statementEffect: 'cipher' } });

/** Staggered Text: words rise out of a blur, one after another. The calmest option. */
export const IntroFxBlurWords = meta.story({ args: { ...fx, statementEffect: 'blur-words' } });

/** Blur Highlight: the sentence blurs in, then a brand-green marker sweeps across "design systems". */
export const IntroFxHighlight = meta.story({ args: { ...fx, statementEffect: 'highlight' } });

/** Ghost Type: "I design products" types itself, then the rest arrives as an accepted autocomplete. */
export const IntroFxTypewriter = meta.story({ args: { ...fx, statementEffect: 'typewriter' } });

/** Glyph Lottery: each letter spins like a slot reel and locks in. Click the headline to spin again. */
export const IntroFxLottery = meta.story({ args: { ...fx, statementEffect: 'lottery' } });

/** Luminous Type: a soft light drifts over the dim sentence, then the whole line comes up to full contrast. */
export const IntroFxSpotlight = meta.story({ args: { ...fx, statementEffect: 'spotlight' } });

/** Signal Type: letters flicker on like a sign being switched on. The loudest option. */
export const IntroFxSignal = meta.story({ args: { ...fx, statementEffect: 'signal' } });

/* ------------------------------------------------------------------ */
/* Thumbnail reveals (cipher headline + cipher captions)               */
/* ------------------------------------------------------------------ */

const cards = { backdrop: 'contour-tide', statementEffect: 'cipher' } as const;

/** Thumbnails are static; only the captions decode as each card scrolls in. */
export const CardsNone = meta.story({ args: { ...cards, cardReveal: 'none' } });

/** Thumbnails fade in and rise 28px. */
export const CardsFadeUp = meta.story({ args: { ...cards, cardReveal: 'fade-up' } });

/** A wipe opens each thumbnail from the top while the image settles from a slight zoom. */
export const CardsClip = meta.story({ args: { ...cards, cardReveal: 'clip' } });

/** Thumbnails come into focus from a blur and a slight zoom. */
export const CardsBlurScale = meta.story({ args: { ...cards, cardReveal: 'blur-scale' } });

/** Thumbnails resolve from large pixels to full detail (2D canvas, one-shot). Pairs with the cipher text. */
export const CardsPixelate = meta.story({ args: { ...cards, cardReveal: 'pixelate' } });

/** The earlier layout: name at the top left and the links down the left edge. */
export const SideNavLayout = meta.story({ args: { navStyle: 'side', backdrop: 'contour-tide' } });

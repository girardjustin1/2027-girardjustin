import preview from '../../../.storybook/preview';

import { HomePage } from './home-page';
import { HOME_STORY_ARG_TYPES, HOME_STORY_ARGS } from './home-story-meta';

/** Five ways the project thumbnails can enter on scroll (cipher headline and cipher captions). */
const meta = preview.meta({
  title: 'Scrolling Site (first build)/Home/Card Reveals',
  component: HomePage,
  parameters: { layout: 'fullscreen' },
  args: HOME_STORY_ARGS,
  argTypes: HOME_STORY_ARG_TYPES,
});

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

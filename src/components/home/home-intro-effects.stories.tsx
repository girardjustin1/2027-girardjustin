import preview from '../../../.storybook/preview';

import { HomePage } from './home-page';
import { HOME_STORY_ARG_TYPES, HOME_STORY_ARGS } from './home-story-meta';

/** Seven ways the headline can arrive (intro 4 over Contour Tide). Captions follow the same effect. */
const meta = preview.meta({
  title: 'Scrolling Site (first build)/Home/Intro Effects',
  component: HomePage,
  parameters: { layout: 'fullscreen' },
  args: HOME_STORY_ARGS,
  argTypes: HOME_STORY_ARG_TYPES,
});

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

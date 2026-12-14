import type { ComponentType } from 'react';

// Justin's picks for the round 17 V4 cards (Dec 14 2026): "1C, 2B, 3B, 4A, 5C, 6B", from the three options per card in
// src/content/what-i-do-art-options.ts (Storybook: Landing Page/Drafts/What I Do (V4 art options)).
import { AttributionPathsToAGoal } from '@/components/what-i-do-art/options/attribution-paths-to-a-goal';
import { ABTestSplit } from '@/components/what-i-do-art/options/a-b-test-split';
import { ImportConveyorDb } from '@/components/what-i-do-art/options/import-conveyor-db';
import { ReasoningStepsStairs } from '@/components/what-i-do-art/options/reasoning-steps-stairs';
import { TeamWikiBookshelf } from '@/components/what-i-do-art/options/team-wiki-bookshelf';
import { WeighingOptionsScale } from '@/components/what-i-do-art/options/weighing-options-scale';
// The float loop for every picture (and its pause and reduced-motion rules).
import '@/components/what-i-do-art/what-i-do-art.css';

/**
 * Pictures for the six "What I do" cards, in card order (index 0 to 5), from Justin's Liniqo library
 * (liniqo.com, through the Liniqo illustrations agent's MCP). Each is an inline SVG of stroked paths, so the
 * card's draw-in traces it once as it comes into view; then the drawing floats over its dashed floor for ever
 * (Justin, Dec 3 2026: looping animated, "draw in, then float"; what-i-do-art.css). Lines in currentColor (the
 * card sets the colour), one accent in the brand green, faces in the card colour (`--hairline-surface`). One
 * family (same 2.1 line and isometric floor; only card 4 has people), every viewBox 4:3 around the drawing.
 *
 * Dec 13 2026: Justin picked four new drawings to match the rebuilt card copy (two options per card, his circles):
 *   0 Tools teams are missing               barcode-scanner-2 (green scan line; replaced responsive-breakpoints)
 *   1 Product design, end to end            wireframe-sketch-frames (replaced goal-progress-ladder)
 *   2 Design systems in code                design-system-components (kept, Dec 3 pick)
 *   3 Prototypes people can test            prototype-flow-frames (replaced mobile-app-builder-layers)
 *   4 Working across product and engineering saas-hero-team-board (kept, Dec 3 pick)
 *   5 Brand and web                         business-website-storefront (replaced cta-button-click)
 *
 * Dec 14 2026: six new drawings for the round 17 V4 cards, Justin's picks from three options per card ("1C, 2B, 3B, 4A, 5C, 6B"):
 *   0 The right problem         attribution-paths-to-a-goal (several paths to one green flag)
 *   1 A shared memory           team-wiki-bookshelf (knowledge on a shelf, one green volume)
 *   2 Feel the difference       a-b-test-split (two working phone directions, the kept one green; Liniqo's name only)
 *   3 The honest version        import-conveyor-db (real data carried in from a database)
 *   4 Decided on evidence       weighing-options-scale (the call made on the heavier evidence)
 *   5 Further ahead each time   reasoning-steps-stairs (each build a step higher)
 *
 * Licence (liniqo.com/license, read Dec 3 2026): commercial use on websites is allowed on every
 * plan, no attribution needed. All six are from the paid library and rely on Justin's
 * paid key. The terms forbid reselling or giving away the files
 * themselves, and this repo is public, so the source files are readable here: Justin chose to commit them anyway
 * (Dec 3 2026: six drawings used on his own site, not a pack). Never commit the licence key or a
 * liniqo.com/api URL carrying it.
 */
export const WHAT_I_DO_ART: ComponentType<{ className?: string }>[] = [
  AttributionPathsToAGoal,
  TeamWikiBookshelf,
  ABTestSplit,
  ImportConveyorDb,
  WeighingOptionsScale,
  ReasoningStepsStairs,
];

import type { ComponentType } from 'react';

import { BarcodeScanner } from '@/components/what-i-do-art/barcode-scanner';
import { BusinessWebsiteStorefront } from '@/components/what-i-do-art/business-website-storefront';
import { DesignSystemComponents } from '@/components/what-i-do-art/design-system-components';
import { PrototypeFlowFrames } from '@/components/what-i-do-art/prototype-flow-frames';
import { SaasHeroTeamBoard } from '@/components/what-i-do-art/saas-hero-team-board';
import { WireframeSketchFrames } from '@/components/what-i-do-art/wireframe-sketch-frames';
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
 * Dec 14 2026: the same six drawings, reordered for the round 17 V4 cards (Justin: "I like V4 let's go with that"):
 *   0 What has to change        wireframe-sketch-frames
 *   1 A shared memory           design-system-components
 *   2 Choose with your hands    prototype-flow-frames
 *   3 The honest version        barcode-scanner-2 (real data going in)
 *   4 Decided on evidence       saas-hero-team-board (the one with people)
 *   5 Further ahead each time   business-website-storefront (a placeholder fit; a new drawing may suit better)
 *
 * Licence (liniqo.com/license, read Dec 3 2026): commercial use on websites is allowed on every
 * plan, no attribution needed. All six are from the paid library and rely on Justin's
 * paid key. The terms forbid reselling or giving away the files
 * themselves, and this repo is public, so the source files are readable here: Justin chose to commit them anyway
 * (Dec 3 2026: six drawings used on his own site, not a pack). Never commit the licence key or a
 * liniqo.com/api URL carrying it.
 */
export const WHAT_I_DO_ART: ComponentType<{ className?: string }>[] = [
  WireframeSketchFrames,
  DesignSystemComponents,
  PrototypeFlowFrames,
  BarcodeScanner,
  SaasHeroTeamBoard,
  BusinessWebsiteStorefront,
];

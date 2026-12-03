import type { ComponentType } from 'react';

import { CtaButtonClick } from '@/components/what-i-do-art/cta-button-click';
import { DesignSystemComponents } from '@/components/what-i-do-art/design-system-components';
import { FunnelConversionStages } from '@/components/what-i-do-art/funnel-conversion-stages';
import { GoalProgressLadder } from '@/components/what-i-do-art/goal-progress-ladder';
import { MobileAppBuilderLayers } from '@/components/what-i-do-art/mobile-app-builder-layers';
import { ResponsiveBreakpoints } from '@/components/what-i-do-art/responsive-breakpoints';
// The float loop for every picture (and its pause and reduced-motion rules).
import '@/components/what-i-do-art/what-i-do-art.css';

/**
 * Pictures for the six "What I do" cards, in card order (index 0 to 5), chosen by the Liniqo
 * illustrations agent on Dec 3 2026 from Justin's Liniqo library (liniqo.com, through its MCP).
 * Each is an inline SVG of stroked paths, so the card's draw-in traces it once as it comes into view;
 * then the drawing floats over its dashed floor for ever (Justin, Dec 3 2026: looping animated,
 * "draw in, then float"; what-i-do-art.css). Lines in currentColor (the card sets the colour), one
 * accent in the brand green, faces in the card colour (`--hairline-surface`). No people, one family
 * (same 2.1 line and isometric floor), every viewBox 4:3 around the drawing so all read the same size.
 *
 *   0 Strategy and product   goal-progress-ladder      (Analytics & Charts; Justin's pick, replacing
 *                            roadmap-milestone-path)
 *   1 Design systems         design-system-components  (Creative Studio Tools)
 *   2 Prototypes and apps    mobile-app-builder-layers (No-code & Automation; Justin's pick over ai-terminal-agent)
 *   3 Web and mobile         responsive-breakpoints    (Mobile & UX Components; Justin's final pick, after
 *                            trying phone-app)
 *   4 Marketing              funnel-conversion-stages  (Analytics & Charts, free; Justin asked for a funnel with
 *                            dots going into it: the dots are drawn and animated here, not Liniqo's)
 *   5 SEO and conversion     cta-button-click          (Marketing & SEO; Justin's pick when he asked to turn
 *                            "Brand and websites" into an SEO and conversion card; title and text from
 *                            the GJ Copywriter Agent)
 *
 * Licence (liniqo.com/license, read Dec 3 2026): commercial use on websites is allowed on every
 * plan, no attribution needed. Five are from the paid library and rely on Justin's paid
 * key; the funnel is one of the 100 free ones. The terms forbid reselling or giving away the files
 * themselves, and this repo is public, so the source files are readable here: Justin chose to commit them anyway
 * (Dec 3 2026: six drawings used on his own site, not a pack). Never commit the licence key or a
 * liniqo.com/api URL carrying it.
 */
export const WHAT_I_DO_ART: ComponentType<{ className?: string }>[] = [
  GoalProgressLadder,
  DesignSystemComponents,
  MobileAppBuilderLayers,
  ResponsiveBreakpoints,
  FunnelConversionStages,
  CtaButtonClick,
];

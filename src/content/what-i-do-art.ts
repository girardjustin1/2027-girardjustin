import type { ComponentType } from 'react';

import { CtaButtonClick } from '@/components/what-i-do-art/cta-button-click';
import { DesignSystemComponents } from '@/components/what-i-do-art/design-system-components';
import { GoalProgressLadder } from '@/components/what-i-do-art/goal-progress-ladder';
import { MobileAppBuilderLayers } from '@/components/what-i-do-art/mobile-app-builder-layers';
import { ResponsiveBreakpoints } from '@/components/what-i-do-art/responsive-breakpoints';
import { SaasHeroTeamBoard } from '@/components/what-i-do-art/saas-hero-team-board';
// The float loop for every picture (and its pause and reduced-motion rules).
import '@/components/what-i-do-art/what-i-do-art.css';

/**
 * Pictures for the six "What I do" cards, in card order (index 0 to 5), chosen by the Liniqo
 * illustrations agent on Dec 3 2026 from Justin's Liniqo library (liniqo.com, through its MCP).
 * Each is an inline SVG of stroked paths, so the card's draw-in traces it once as it comes into view;
 * then the drawing floats over its dashed floor for ever (Justin, Dec 3 2026: looping animated,
 * "draw in, then float"; what-i-do-art.css). Lines in currentColor (the card sets the colour), one
 * accent in the brand green, faces in the card colour (`--hairline-surface`). One family (same
 * 2.1 line and isometric floor; only card 4 has people), every viewBox 4:3 around the drawing so all read the same size.
 *
 *   0 Strategy and product   goal-progress-ladder      (Analytics & Charts; Justin's pick, replacing
 *                            roadmap-milestone-path)
 *   1 Design systems         design-system-components  (Creative Studio Tools)
 *   2 Prototypes and apps    mobile-app-builder-layers (No-code & Automation; Justin's pick over ai-terminal-agent)
 *   3 Web and mobile         responsive-breakpoints    (Mobile & UX Components; Justin's final pick, after
 *                            trying phone-app)
 *   4 Design operations      saas-hero-team-board      (Hero Scenes: SaaS; Justin's pick, the only picture with
 *                            people. Replaced the Marketing funnel when he chose "Design operations")
 *   5 Conversion             cta-button-click          (Marketing & SEO; Justin's pick when he turned "Brand
 *                            and websites" into an SEO and conversion card; copy by the GJ Copywriter Agent)
 *
 * Licence (liniqo.com/license, read Dec 3 2026): commercial use on websites is allowed on every
 * plan, no attribution needed. All six are from the paid library and rely on Justin's
 * paid key. The terms forbid reselling or giving away the files
 * themselves, and this repo is public, so the source files are readable here: Justin chose to commit them anyway
 * (Dec 3 2026: six drawings used on his own site, not a pack). Never commit the licence key or a
 * liniqo.com/api URL carrying it.
 */
// Card order since Dec 13 2026 (Justin: "Yes, but Meraki first"); each drawing moved with the card it was chosen for:
// 0 Tools teams are missing (was Web and mobile), 1 Product design, end to end (was Strategy and product),
// 2 Design systems in code, 3 Prototypes people can test (was Prototypes and apps), 4 Working across product and
// engineering (was Design operations), 5 Brand and web (was the SEO card).
export const WHAT_I_DO_ART: ComponentType<{ className?: string }>[] = [
  ResponsiveBreakpoints,
  GoalProgressLadder,
  DesignSystemComponents,
  MobileAppBuilderLayers,
  SaasHeroTeamBoard,
  CtaButtonClick,
];

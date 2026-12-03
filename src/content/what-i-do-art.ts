import type { ComponentType } from 'react';

import { DesignSystemComponents } from '@/components/what-i-do-art/design-system-components';
import { FunnelConversionStages } from '@/components/what-i-do-art/funnel-conversion-stages';
import { LandingPageWireframe } from '@/components/what-i-do-art/landing-page-wireframe';
import { MobileAppBuilderLayers } from '@/components/what-i-do-art/mobile-app-builder-layers';
import { RoadmapMilestonePath } from '@/components/what-i-do-art/roadmap-milestone-path';
import { SaasHeroMobileScreens } from '@/components/what-i-do-art/saas-hero-mobile-screens';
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
 *   0 Strategy and product   roadmap-milestone-path    (Project & Productivity)
 *   1 Design systems         design-system-components  (Creative Studio Tools)
 *   2 Prototypes and apps    mobile-app-builder-layers (No-code & Automation; Justin's pick over ai-terminal-agent)
 *   3 Web and mobile         saas-hero-mobile-screens  (Hero Scenes: SaaS; Justin asked to see more options:
 *                            responsive-devices-web, responsive-breakpoints, phone-app, app-store-listing,
 *                            side by side in the draft story. Delete the ones not picked.)
 *   4 Marketing              funnel-conversion-stages  (Analytics & Charts, free; Justin asked for a funnel in place of
 *                            brand-style-board when the card changed from Branding to Marketing)
 *   5 Websites and marketing landing-page-wireframe    (Marketing & SEO)
 *
 * Licence (liniqo.com/license, read Dec 3 2026): commercial use on websites is allowed on every
 * plan, no attribution needed. Five are from the paid library and rely on Justin's paid
 * key; the funnel is one of the 100 free ones. The terms forbid reselling or giving away the files
 * themselves, and this repo is public, so the source files are readable here: Justin chose to commit them anyway
 * (Dec 3 2026: six drawings used on his own site, not a pack). Never commit the licence key or a
 * liniqo.com/api URL carrying it.
 */
export const WHAT_I_DO_ART: ComponentType<{ className?: string }>[] = [
  RoadmapMilestonePath,
  DesignSystemComponents,
  MobileAppBuilderLayers,
  SaasHeroMobileScreens,
  FunnelConversionStages,
  LandingPageWireframe,
];

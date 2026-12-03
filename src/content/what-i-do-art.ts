import type { ComponentType } from 'react';

import { BrandStyleBoard } from '@/components/what-i-do-art/brand-style-board';
import { DesignSystemComponents } from '@/components/what-i-do-art/design-system-components';
import { LandingPageWireframe } from '@/components/what-i-do-art/landing-page-wireframe';
import { MobileAppBuilderLayers } from '@/components/what-i-do-art/mobile-app-builder-layers';
import { RoadmapMilestonePath } from '@/components/what-i-do-art/roadmap-milestone-path';
import { SaasHeroMobileScreens } from '@/components/what-i-do-art/saas-hero-mobile-screens';

/**
 * Pictures for the six "What I do" cards, in card order (index 0 to 5), chosen by the Liniqo
 * illustrations agent on Dec 3 2026 from Justin's Liniqo library (liniqo.com, through its MCP).
 * Each is an inline SVG of stroked paths, so the card's draw-in traces it once as it comes into view:
 * lines in currentColor (the card sets the colour), one accent in the brand green, faces in the card
 * colour (`--hairline-surface`). No people, one family (same 2.1 line and isometric floor).
 *
 *   0 Strategy and product   roadmap-milestone-path    (Project & Productivity)
 *   1 Design systems         design-system-components  (Creative Studio Tools)
 *   2 Prototypes and apps    mobile-app-builder-layers (No-code & Automation; Justin's pick over ai-terminal-agent)
 *   3 Web and mobile         saas-hero-mobile-screens  (Hero Scenes: SaaS)
 *   4 Branding               brand-style-board         (Marketing & SEO)
 *   5 Websites and marketing landing-page-wireframe    (Marketing & SEO)
 *
 * Licence (liniqo.com/license, read Dec 3 2026): commercial use on websites is allowed on every
 * plan, no attribution needed. All six are from the paid library (not among the 100 free ones), so
 * they rely on Justin's paid key. The terms forbid reselling or giving away the files themselves,
 * and this repo is public, so the source files are readable here: Justin chose to commit them anyway
 * (Dec 3 2026: six drawings used on his own site, not a pack). Never commit the licence key or a
 * liniqo.com/api URL carrying it.
 */
export const WHAT_I_DO_ART: ComponentType<{ className?: string }>[] = [
  RoadmapMilestonePath,
  DesignSystemComponents,
  MobileAppBuilderLayers,
  SaasHeroMobileScreens,
  BrandStyleBoard,
  LandingPageWireframe,
];

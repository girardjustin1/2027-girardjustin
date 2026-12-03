import eventpipe from '@/assets/projects/v2/eventpipe-components.jpg';
import meraki from '@/assets/projects/v2/meraki-components.jpg';
import nimbus from '@/assets/projects/v2/nimbus-components.jpg';
import rollin from '@/assets/projects/v2/rollin-components.jpg';
import tenfore from '@/assets/scenes/tenfore/counter-payment.jpg';

import type { Project } from './projects';

/**
 * Suggested covers (Dec 1 2026), baked from the "Suggested" options in Scrolling Site / Home /
 * Cover Images: four are built from real components of each design system, TenFore is a clubhouse
 * scene with a real Birdie v2 screen. Not final: Justin picks, then projects.ts takes the winners.
 */
export const SUGGESTED_COVERS: Record<string, string> = {
  nimbus,
  'tenfore-golf': tenfore,
  eventpipe,
  meraki,
  'rollin-asia': rollin,
};

export function withSuggestedCovers<T extends Project>(projects: T[]): T[] {
  return projects.map((p) => (SUGGESTED_COVERS[p.id] ? { ...p, image: SUGGESTED_COVERS[p.id] } : p));
}

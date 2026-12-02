import eventpipe from '@/assets/projects/v2/eventpipe-laptop-phone.jpg';
import meraki from '@/assets/projects/v2/meraki-laptop-water.jpg';
import nimbus from '@/assets/projects/v2/nimbus-laptop-gradient.jpg';
import rollin from '@/assets/projects/v2/rollin-duo.jpg';
import tenfore from '@/assets/projects/v2/tenfore-tablet-hands.jpg';

import type { Project } from './projects';

/**
 * Suggested new covers (Dec 1 2026), baked from the "Suggested" options in
 * Case Studies / Thumbnail Ideation. Not final: Justin picks, then projects.ts takes the winners.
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

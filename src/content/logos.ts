/**
 * Logo registry for the logo roll / marquee.
 *
 * Files live in src/assets/logos (one-color, currentColor). Sources:
 * - Old girardjustin.com About marquee strip (split into single SVGs).
 * - Local project repos: TenFore (tf-crane-ds-v1/brand), EventPipe (presto-2026), Nimbus (nimbus-ds-v1),
 *   Netflix (nf-ds-v1), SEA Cup 2026 (asiaCup), ROAR (handicap-follower). Full-color originals in logos/color.
 *
 * status:
 * - 'confirmed': the company/project is in justin-master-profile.md or master-experience.md, or Justin
 *   has said in chat that it belongs (the note says which).
 * - 'confirm': on the old site or found locally, but NOT in the master profile. Justin must confirm the
 *   relationship before it ships (showing a logo implies client work).
 */
export type LogoStatus = 'confirmed' | 'confirm';

export type LogoEntry = {
  id: string;
  name: string;
  status: LogoStatus;
  /** How Justin is connected to it, per the master profile. */
  note: string;
  /** Keep in the library but leave out of the footer logo roll. */
  hideInRoll?: boolean;
  /** Optical size tweak in the roll (1 = default height). */
  scale?: number;
};

export const LOGOS: LogoEntry[] = [
  { id: 'tenfore-golf', name: 'TenFore Golf', status: 'confirmed', note: 'Design Systems Designer (Contract)' },
  { id: 'eventpipe', name: 'EventPipe', status: 'confirmed', note: 'Lead Product Designer (Contract)' },
  { id: 'nimbus', name: 'Nimbus', status: 'confirmed', note: 'Design Systems Designer (Contract)', scale: 0.8 },
  { id: 'fusion-worldwide', name: 'Fusion Worldwide', status: 'confirmed', note: 'Freelance Product Designer' },
  { id: 'pawlicy-advisor', name: 'Pawlicy Advisor', status: 'confirmed', note: 'Principal Designer' },
  { id: 'toweriq', name: 'TowerIQ', status: 'confirmed', note: 'Principal Designer (Freelance)', hideInRoll: true },
  { id: 'barstool-sports', name: 'Barstool Sports', status: 'confirmed', note: 'Interdisciplinary Art Director' },
  { id: 'draftkings', name: 'DraftKings', status: 'confirmed', note: 'Sr. Product Designer' },
  { id: 'tablelist', name: 'Tablelist', status: 'confirmed', note: 'Principal Designer' },
  { id: 'korn-ferry', name: 'Korn Ferry', status: 'confirmed', note: 'Mondo client' },
  { id: 'scholastic', name: 'Scholastic', status: 'confirmed', note: 'Mondo client' },
  { id: 'webmd', name: 'WebMD', status: 'confirmed', note: 'Mondo client' },
  { id: 'dentsu', name: 'Dentsu', status: 'confirmed', note: 'Mondo client (Dentsu Aegis Network)' },
  { id: 'nuts-com', name: 'Nuts.com', status: 'confirmed', note: 'Mondo client' },
  { id: 'sea-cup-2026', name: 'SEA Cup 2026', status: 'confirmed', note: 'Personal project', hideInRoll: true },
  { id: 'roar', name: 'ROAR', status: 'confirmed', note: 'Personal project', hideInRoll: true },
  { id: 'ma-ticket-winners', name: 'MA Ticket Winners', status: 'confirmed', note: 'Personal project; mark made for it with Higgsfield, Dec 3 2026', hideInRoll: true },

  { id: 'netflix', name: 'Netflix', status: 'confirmed', note: 'Justin asked for it among the teams he has designed for (chat, Dec 3 2026). Local nf-ds-v1 project; the work is not described in the master profile', hideInRoll: true },
  { id: 'google', name: 'Google', status: 'confirm', note: 'Old site strip only' },
  { id: 'nike', name: 'Nike', status: 'confirm', note: 'Old site strip only' },
  { id: 'puma', name: 'Puma', status: 'confirmed', note: 'Justin asked for it among the teams he has designed for (chat, Dec 3 2026). Inphantry campaign client, per his LinkedIn', hideInRoll: true },
  { id: 'liberty-mutual', name: 'Liberty Mutual', status: 'confirm', note: 'Old site strip only' },
  { id: 'john-hancock', name: 'John Hancock', status: 'confirm', note: 'Old site strip only' },
  { id: 'action-network', name: 'Action Network', status: 'confirm', note: 'Old site strip only' },
  { id: 'betcaddy', name: 'BetCaddy', status: 'confirm', note: 'Old site strip only' },
  { id: 'jock-mkt', name: 'Jock MKT', status: 'confirm', note: 'Old site strip only' },
];

export const CONFIRMED_LOGOS = LOGOS.filter((l) => l.status === 'confirmed');

/** Logos shown in the footer roll: confirmed and not hidden. */
export const ROLL_LOGOS = CONFIRMED_LOGOS.filter((l) => !l.hideInRoll);

const urls = import.meta.glob('../assets/logos/*.svg', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/** URL of the one-color SVG for a logo id. */
export function logoUrl(id: string): string {
  const url = urls[`../assets/logos/${id}.svg`];
  if (!url) throw new Error(`Missing logo file: src/assets/logos/${id}.svg`);
  return url;
}

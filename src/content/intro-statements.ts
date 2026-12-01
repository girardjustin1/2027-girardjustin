/**
 * Home page intro statements from the GJ Copywriter Agent (Dec 1 2026).
 * Facts from justin-master-profile.md section 2. Walter detect (final pass): 15, likely human, every line.
 * Walter humanize was not used (it rejects text under 50 words); no tool changes to the wording.
 */
export const INTRO_STATEMENTS = [
  'Justin Girard is a product designer who builds design systems in code.',
  'Justin Girard is a product designer who loves making things.',
  'Justin Girard works with founders to take products from concept to launch.',
  'I design products and build the design systems behind them.',
  "I'm a product designer, and I build whatever app comes to mind.",
] as const;

/** Copywriter's pick: closest to the rachelchen.tech feel and the personal About direction. */
export const DEFAULT_INTRO = INTRO_STATEMENTS[1];

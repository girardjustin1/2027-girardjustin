/**
 * Where a visitor is in the Showcase, in terms that fit in a URL:
 *   /showcase                 the covers
 *   /showcase/<project>       a project's mosaic
 *   /showcase/<project>/<n>   picture n of that project, counted from 1
 *   /showcase/<project>/details   that project's details sheet
 *   /showcase/about           the About overlay
 *   /showcase/resume          the Resume overlay
 */
export type ShowcaseOverlay = 'about' | 'resume';

export type ShowcaseLocation = {
  /** Project id, or null on the covers. */
  project: string | null;
  /** Picture number within the project, counted from 1. Null in the mosaic. */
  shot: number | null;
  /** The overlay that is open over the covers, if any. */
  overlay: ShowcaseOverlay | null;
  /** The project's details sheet is open. */
  details?: boolean;
};

export const SHOWCASE_HOME: ShowcaseLocation = { project: null, shot: null, overlay: null };

/** The path for a location, e.g. `/showcase/toweriq/4`. */
export function showcasePath(location: ShowcaseLocation, base = '/showcase'): string {
  if (location.overlay) return `${base}/${location.overlay}`;
  if (location.project == null) return base;
  const project = `${base}/${encodeURIComponent(location.project)}`;
  if (location.details) return `${project}/details`;
  return location.shot == null ? project : `${project}/${location.shot}`;
}

/** The location a path points at, or null when the path is not under `base`. */
export function parseShowcasePath(path: string, base = '/showcase'): ShowcaseLocation | null {
  if (path !== base && !path.startsWith(`${base}/`)) return null;
  const [first, second] = path.slice(base.length).split('/').filter(Boolean);
  if (!first) return SHOWCASE_HOME;
  if (first === 'about' || first === 'resume') return { project: null, shot: null, overlay: first };
  let project = first;
  try {
    project = decodeURIComponent(first);
  } catch {
    // A badly encoded id simply will not match a project.
  }
  if (second === 'details') return { project, shot: null, overlay: null, details: true };
  const shot = second && /^\d+$/.test(second) && Number(second) >= 1 ? Number(second) : null;
  return { project, shot, overlay: null };
}

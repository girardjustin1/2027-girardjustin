/**
 * Geometry for the Showcase. Everything is positioned from these pure functions so each picture can
 * travel between three places with one transform: its cover, its slot in the mosaic, and the filmstrip.
 */
export type Rect = { x: number; y: number; w: number; h: number };

export const NARROW = 768;
const PAD = 16;
/** Space between the pictures of a mosaic: enough for their round corners to read. */
const GAP = 6;

/** A cover is a tall card: its width over its height. */
const COVER_ASPECT = 0.72;
/** A cover's corner radius, as a share of its width. */
const COVER_ROUND = 0.18;
/** How wide a cover grows under the pointer, in cover widths. The others narrow to make the room. */
const COVER_GROW = 2.2;
/** The most a cover narrows for its neighbour, as a share of its width. */
const COVER_GIVE = 0.4;

export type Covers = {
  rects: Rect[];
  /** Corner radius of every cover. */
  radius: number;
  /** The full size of the covers. Taller than the screen: they scroll down. */
  contentW: number;
  contentH: number;
};

/** How many covers sit in one row on a wide screen. */
export function coversPerRow(W: number): number {
  return W >= 900 ? 4 : 3;
}

/**
 * Cover cards. Wide screens: rows of four (three on smaller windows), so seven covers sit as 4 + 3.
 * One row is centred on the screen; with more, the first row starts higher, the next shows below it
 * and the covers scroll down. Narrow screens: a two-column grid that scrolls down.
 * With `grown` (wide screens only) that cover is widened and the others in its row narrow, so the
 * row keeps its length. The grown cover always still covers the place it had, so the pointer stays on it.
 */
export function coverRects(count: number, W: number, H: number, grown: number | null = null): Covers {
  if (W < NARROW) {
    const gap = 10;
    const w = (W - PAD * 2 - gap) / 2;
    const h = w / COVER_ASPECT;
    const top = 96;
    const rects = Array.from({ length: count }, (_, i) => ({
      x: PAD + (i % 2) * (w + gap),
      y: top + Math.floor(i / 2) * (h + gap),
      w,
      h,
    }));
    const last = rects[rects.length - 1];
    return { rects, radius: w * COVER_ROUND, contentW: W, contentH: last ? last.y + last.h + 48 : H };
  }
  const perRow = coversPerRow(W);
  const pad = W >= 1100 ? 32 : 24;
  const gap = Math.round(Math.min(28, Math.max(12, W * 0.016)));
  let w = (W - pad * 2 - gap * (perRow - 1)) / perRow;
  let h = w / COVER_ASPECT;
  const maxH = Math.max(160, H * 0.64);
  if (h > maxH) {
    h = maxH;
    w = h * COVER_ASPECT;
  }
  const rows = Math.ceil(count / perRow);
  // Every row starts at the same left edge; a single short row is centred instead.
  const across = rows > 1 ? perRow : Math.max(1, count);
  const x0 = (W - (w * across + gap * (across - 1))) / 2;
  const y0 = rows > 1 ? Math.max(88, H * 0.15) : Math.max(88, H * 0.49 - h / 2);
  const rects: Rect[] = [];
  let slimmest = w;
  for (let row = 0; row < rows; row++) {
    const first = row * perRow;
    const n = Math.min(perRow, count - first);
    const grows = grown != null && grown >= first && grown < first + n && n > 1;
    const wide = grows ? w * Math.min(COVER_GROW, 1 + (n - 1) * COVER_GIVE) : w;
    const slim = grows ? (w * n - wide) / (n - 1) : w;
    slimmest = Math.min(slimmest, slim);
    let x = x0;
    for (let i = first; i < first + n; i++) {
      const rect = { x, y: y0 + row * (h + gap), w: grows && i === grown ? wide : slim, h };
      rects.push(rect);
      x += rect.w + gap;
    }
  }
  return {
    rects,
    // The corners keep their size whatever the cover's width.
    radius: Math.min(56, w * COVER_ROUND, slimmest / 2),
    contentW: W,
    contentH: rows > 1 ? y0 + rows * h + (rows - 1) * gap + Math.max(48, H * 0.08) : H,
  };
}

/** Where the mosaic may sit: under the nav, above the project panel. */
export function mosaicArea(W: number, H: number, reserve = 200): Rect {
  const top = Math.max(100, H * 0.14);
  const bottom = H - reserve - 44;
  return { x: W * 0.0625, y: top, w: W * 0.875, h: Math.max(160, bottom - top) };
}

/** How tall the rows can be for a given arrangement, limited by the area's height and its widest row. */
function rowHeight(rows: number[][], aspects: number[], area: Rect): number {
  let rowH = (area.h - GAP * (rows.length - 1)) / rows.length;
  for (const row of rows) {
    const sum = row.reduce((acc, idx) => acc + aspects[idx], 0);
    rowH = Math.min(rowH, (area.w - GAP * (row.length - 1)) / sum);
  }
  return rowH;
}

/** Splits a list into `parts` runs of near-equal length, the longer ones first. */
function split(list: number[], parts: number): number[][] {
  const out: number[][] = [];
  let start = 0;
  for (let i = 0; i < parts; i++) {
    const size = Math.ceil((list.length - start) / (parts - i));
    out.push(list.slice(start, start + size));
    start += size;
  }
  return out;
}

/**
 * Row arrangements that put one picture (`focus`) in the exact middle: an odd number of rows, and in
 * the middle row as many pictures to its left as to its right. The other pictures keep their order
 * around it. Returns the arrangement with the tallest rows; ties go to the more even one.
 */
function rowsAround(aspects: number[], area: Rect, focus: number): number[][] | null {
  const n = aspects.length;
  const others = aspects.map((_, i) => i).filter((i) => i !== focus);
  let best: { rows: number[][]; rowH: number; spread: number; middle: number } | null = null;
  for (const r of [1, 3, 5]) {
    const side = (r - 1) / 2;
    for (let m = 1; m <= n; m += 2) {
      const rest = n - m;
      if (side === 0 ? rest !== 0 : rest < side * 2) continue;
      const above = Math.floor(rest / 2);
      const half = (m - 1) / 2;
      const rows = [
        ...(side ? split(others.slice(0, above), side) : []),
        [...others.slice(above, above + half), focus, ...others.slice(above + half, above + m - 1)],
        ...(side ? split(others.slice(above + m - 1), side) : []),
      ];
      const rowH = rowHeight(rows, aspects, area);
      const counts = rows.map((row) => row.length);
      const spread = Math.max(...counts) - Math.min(...counts);
      const better =
        !best ||
        rowH > best.rowH + 0.5 ||
        (Math.abs(rowH - best.rowH) <= 0.5 && (spread < best.spread || (spread === best.spread && m > best.middle)));
      if (better) best = { rows, rowH, spread, middle: m };
    }
  }
  return best ? best.rows : null;
}

/**
 * Justified rows: every row has the same height, rows are centred, and the row count is whichever
 * gives the tallest pictures that still fit the area. With `focus` (a project's video), that picture
 * sits in the exact middle of the mosaic and the others are arranged around it.
 */
export function mosaicRects(aspects: number[], area: Rect, focus?: number): Rect[] {
  const n = aspects.length;
  if (n === 0) return [];
  let rows: number[][] | null = focus != null && focus >= 0 && focus < n ? rowsAround(aspects, area, focus) : null;
  if (!rows) {
    let best: { rows: number[][]; rowH: number } | null = null;
    const all = aspects.map((_, i) => i);
    for (let r = 1; r <= Math.min(4, n); r++) {
      const candidate = split(all, r);
      const h = rowHeight(candidate, aspects, area);
      if (!best || h > best.rowH + 0.5) best = { rows: candidate, rowH: h };
    }
    rows = best!.rows;
    focus = undefined;
  }
  const rowH = rowHeight(rows, aspects, area);
  const totalH = rows.length * rowH + GAP * (rows.length - 1);
  const y0 = area.y + (area.h - totalH) / 2;
  const out: Rect[] = new Array(n);
  rows.forEach((row, ri) => {
    const rowW = row.reduce((acc, idx) => acc + aspects[idx] * rowH, 0) + GAP * (row.length - 1);
    let x = area.x + (area.w - rowW) / 2;
    if (focus != null && row.includes(focus)) {
      // Pictures of slightly different shapes would leave the focus a little off: line it up exactly.
      const before = row.slice(0, row.indexOf(focus)).reduce((acc, idx) => acc + aspects[idx] * rowH + GAP, 0);
      x = area.x + area.w / 2 - before - (aspects[focus] * rowH) / 2;
    }
    for (const idx of row) {
      const w = aspects[idx] * rowH;
      out[idx] = { x, y: y0 + ri * (rowH + GAP), w, h: rowH };
      x += w + GAP;
    }
  });
  return out;
}

export type Filmstrip = {
  /** Every picture laid out left to right, starting at x = 0. `y` is already a screen position. */
  rects: Rect[];
  /** The x of each picture's middle, in the same strip coordinates. */
  centres: number[];
};

/**
 * Filmstrip: the pictures in one row, as large as the space between the top bar and the project
 * panel allows, with the neighbours peeking in from both sides. The row does not depend on which
 * picture is selected: the strip as a whole slides, so `centres[i]` under the middle of the screen
 * shows picture i.
 */
export function filmstripLayout(aspects: number[], W: number, H: number, reserve = 200): Filmstrip {
  const narrow = W < NARROW;
  const gap = narrow ? 8 : Math.max(32, W * 0.04);
  const top = 88;
  const bottom = Math.max(top + 120, H - reserve - 28);
  const maxW = narrow ? W - 40 : W * 0.8;
  const maxH = bottom - top;
  const cy = (top + bottom) / 2;
  const rects: Rect[] = [];
  const centres: number[] = [];
  let x = 0;
  for (const a of aspects) {
    const h = Math.max(1, Math.min(maxH, maxW / a));
    const w = h * a;
    rects.push({ x, y: cy - h / 2, w, h });
    centres.push(x + w / 2);
    x += w + gap;
  }
  return { rects, centres };
}

/**
 * Corner radius of a project's picture, on screen. Small in the mosaic, where the pictures are small
 * and share one row height; larger in the filmstrip, where one picture fills most of the screen.
 */
export function shotRadius(rect: Rect, place: 'mosaic' | 'strip'): number {
  const side = Math.min(rect.w, rect.h);
  return place === 'strip' ? Math.min(36, Math.max(14, side * 0.05)) : Math.min(22, Math.max(6, rect.h * 0.12));
}

/** The picture whose middle is closest to a strip position. */
export function nearestShot(centres: number[], position: number): number {
  let best = 0;
  for (let i = 1; i < centres.length; i++) {
    if (Math.abs(centres[i] - position) < Math.abs(centres[best] - position)) best = i;
  }
  return best;
}

export type CoverFit = {
  /** Where the whole picture sits so that it fills the cover, like `object-fit: cover`. */
  rect: Rect;
  /** How much of the picture to hide on each side so only the cover's shape shows, as fractions of the picture. */
  inset: { top: number; right: number; bottom: number; left: number };
};

/**
 * A picture folded away under its project's cover: scaled to fill the cover and cropped to its shape.
 * `px` and `py` (0 to 1) choose which part shows, the same way `object-position` does.
 */
export function fitOnCover(aspect: number, cover: Rect, px = 0.5, py = 0.5): CoverFit {
  if (cover.w <= 0 || cover.h <= 0) return { rect: cover, inset: { top: 0, right: 0, bottom: 0, left: 0 } };
  const wide = aspect >= cover.w / cover.h;
  const w = wide ? cover.h * aspect : cover.w;
  const h = wide ? cover.h : cover.w / aspect;
  const spareX = w - cover.w;
  const spareY = h - cover.h;
  return {
    rect: { x: cover.x - spareX * px, y: cover.y - spareY * py, w, h },
    inset: { top: (spareY * py) / h, right: (spareX * (1 - px)) / w, bottom: (spareY * (1 - py)) / h, left: (spareX * px) / w },
  };
}

/** Reads an `object-position` such as "30% 50%" into two fractions. Anything else means the middle. */
export function parsePosition(position?: string): [number, number] {
  const parts = (position ?? '').trim().split(/\s+/).map((part) => (/^-?[\d.]+%$/.test(part) ? parseFloat(part) / 100 : NaN));
  const x = Number.isFinite(parts[0]) ? parts[0] : 0.5;
  const y = Number.isFinite(parts[1]) ? parts[1] : 0.5;
  return [x, y];
}

/**
 * Geometry for the Showcase. Everything is positioned from these pure functions so each picture can
 * travel between three places with one transform: its cover, its slot in the mosaic, and the filmstrip.
 */
export type Rect = { x: number; y: number; w: number; h: number };

export const NARROW = 768;
const PAD = 16;
const GAP = 2;

/** Cover tiles: one centred row on wide screens, a two-column grid that scrolls on narrow ones. */
export function coverRects(count: number, W: number, H: number): { rects: Rect[]; captionH: number; contentH: number } {
  const captionH = 52;
  if (W < NARROW) {
    const w = (W - PAD * 2 - GAP) / 2;
    const h = w * 1.25;
    const top = 96;
    const rects = Array.from({ length: count }, (_, i) => ({
      x: PAD + (i % 2) * (w + GAP),
      y: top + Math.floor(i / 2) * (h + captionH + 14),
      w,
      h,
    }));
    const last = rects[rects.length - 1];
    return { rects, captionH, contentH: last ? last.y + last.h + captionH + 48 : H };
  }
  let w = (W - PAD * 2 - GAP * (count - 1)) / count;
  let h = w * 1.25;
  const maxH = H * 0.5;
  if (h > maxH) {
    h = maxH;
    w = h * 0.8;
  }
  const rowW = w * count + GAP * (count - 1);
  const x0 = (W - rowW) / 2;
  const y = Math.max(96, H * 0.457 - h / 2);
  return { rects: Array.from({ length: count }, (_, i) => ({ x: x0 + i * (w + GAP), y, w, h })), captionH, contentH: H };
}

/** Where the mosaic may sit: under the nav, above the project panel. */
export function mosaicArea(W: number, H: number, reserve = 200): Rect {
  const top = Math.max(100, H * 0.14);
  const bottom = H - reserve - 44;
  return { x: W * 0.0625, y: top, w: W * 0.875, h: Math.max(160, bottom - top) };
}

/**
 * Justified rows: every row has the same height, rows are centred, and the row count is whichever
 * gives the tallest pictures that still fit the area.
 */
export function mosaicRects(aspects: number[], area: Rect): Rect[] {
  const n = aspects.length;
  if (n === 0) return [];
  let best: { rows: number[][]; rowH: number } | null = null;
  for (let r = 1; r <= Math.min(4, n); r++) {
    const rows: number[][] = [];
    let start = 0;
    for (let i = 0; i < r; i++) {
      const size = Math.ceil((n - start) / (r - i));
      rows.push(Array.from({ length: size }, (_, k) => start + k));
      start += size;
    }
    let rowH = (area.h - GAP * (r - 1)) / r;
    for (const row of rows) {
      const sum = row.reduce((acc, idx) => acc + aspects[idx], 0);
      rowH = Math.min(rowH, (area.w - GAP * (row.length - 1)) / sum);
    }
    if (!best || rowH > best.rowH + 0.5) best = { rows, rowH };
  }
  const { rows, rowH } = best!;
  const totalH = rows.length * rowH + GAP * (rows.length - 1);
  const y0 = area.y + (area.h - totalH) / 2;
  const out: Rect[] = new Array(n);
  rows.forEach((row, ri) => {
    const rowW = row.reduce((acc, idx) => acc + aspects[idx] * rowH, 0) + GAP * (row.length - 1);
    let x = area.x + (area.w - rowW) / 2;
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

/** The picture whose middle is closest to a strip position. */
export function nearestShot(centres: number[], position: number): number {
  let best = 0;
  for (let i = 1; i < centres.length; i++) {
    if (Math.abs(centres[i] - position) < Math.abs(centres[best] - position)) best = i;
  }
  return best;
}

/** A 16:9 picture resting on a 4:5 cover: same width as the cover, centred on it. */
export function restOnCover(aspect: number, cover: Rect): Rect {
  const w = cover.w;
  const h = w / aspect;
  return { x: cover.x, y: cover.y + (cover.h - h) / 2, w, h };
}

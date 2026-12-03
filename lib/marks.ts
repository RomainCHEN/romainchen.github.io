/**
 * Annotation mark geometry.
 *
 * Every mark is a line drawn against the real bounding box of the word it
 * belongs to. The box arrives from the browser after the fonts have loaded, so
 * these functions take it as an argument and never assume a size: the same
 * correction line is 3px of nib on a phone headline and 4px on a desktop one.
 *
 * Paths are built with a slight asymmetry on purpose. A perfectly even
 * underline reads as a border; a line that dips low in the middle and lifts at
 * the end reads as a hand that was moving.
 */

/** A word's box, measured relative to the mark layer's own origin. */
export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type MarkKind = 'correction' | 'strike' | 'circle' | 'contour' | 'breath';

/** The five tone shapes of Spokely's score, as a normalised 0–1 curve. */
export type Tone = 'fall' | 'rise' | 'fall-rise' | 'rise-fall' | 'level';

/**
 * Tone contours, taken from Spokely's own notation so the two agree: a fall is
 * the same shape here as it is in the score it is quoting.
 * Source: Spokely docs/visual-grammar.md, TONE_PATHS in tone-contour.tsx.
 *
 * Each builder places the shape at (x, y) and fills a w x h box, so a contour
 * sits under whichever word it annotates without a second transform.
 */
const TONE_SHAPE: Record<Tone, (x: number, y: number, w: number, h: number) => string> = {
  fall: (x, y, w, h) =>
    `M${x} ${y + h * 0.2} C ${x + w * 0.27} ${y + h * 0.2}, ${x + w * 0.57} ${y + h * 0.85}, ${x + w} ${y + h * 0.85}`,
  rise: (x, y, w, h) =>
    `M${x} ${y + h * 0.85} C ${x + w * 0.4} ${y + h * 0.85}, ${x + w * 0.66} ${y + h * 0.2}, ${x + w} ${y + h * 0.2}`,
  'fall-rise': (x, y, w, h) =>
    `M${x} ${y + h * 0.2} C ${x + w * 0.27} ${y + h * 0.85}, ${x + w * 0.53} ${y + h * 0.85}, ${x + w * 0.71} ${y + h * 0.55} S ${x + w * 0.87} ${y + h * 0.2}, ${x + w} ${y + h * 0.2}`,
  'rise-fall': (x, y, w, h) =>
    `M${x} ${y + h * 0.85} C ${x + w * 0.27} ${y + h * 0.2}, ${x + w * 0.53} ${y + h * 0.2}, ${x + w * 0.71} ${y + h * 0.45} S ${x + w * 0.87} ${y + h * 0.85}, ${x + w} ${y + h * 0.85}`,
  level: (x, y, w, h) => `M${x} ${y + h * 0.52} L ${x + w} ${y + h * 0.52}`,
};

/**
 * A red-pen underline. Sits just below the baseline rather than under the
 * descenders, which is where a hand would put it, and crosses any descender in
 * the word on the way.
 */
export function correctionPath(box: Box): string {
  const { x, width: w } = box;
  // 0.9 of the box height lands a little under the baseline for a line of
  // display type, where the box includes the leading.
  const y = box.y + box.height * 0.9;
  const dip = Math.max(1.5, box.height * 0.022);
  return `M${x} ${y} C ${x + w * 0.3} ${y + dip * 1.4}, ${x + w * 0.62} ${y - dip * 0.8}, ${x + w} ${y + dip * 0.3}`;
}

/** A strike through the middle of the word, for a title being corrected. */
export function strikePath(box: Box): string {
  const { x, width: w } = box;
  const y = box.y + box.height * 0.56;
  const rise = Math.max(1, box.height * 0.028);
  return `M${x} ${y + rise} C ${x + w * 0.35} ${y - rise * 0.6}, ${x + w * 0.68} ${y + rise * 0.8}, ${x + w} ${y - rise * 0.4}`;
}

/**
 * A pen circle around the word, drawn as one open loop that overshoots where it
 * started, the way a hand closes a circle without lifting.
 */
export function circlePath(box: Box): string {
  const padX = box.height * 0.16;
  const padY = box.height * 0.1;
  const left = box.x - padX;
  const right = box.x + box.width + padX;
  const top = box.y + box.height * 0.08 - padY;
  const bottom = box.y + box.height * 0.94 + padY;
  const midY = (top + bottom) / 2;
  const w = right - left;
  // Start a third of the way along the top, loop right, and come back past the
  // start point so the ends cross.
  return [
    `M${left + w * 0.3} ${top}`,
    `C ${left + w * 0.7} ${top - 2}, ${right + 2} ${top + (midY - top) * 0.5}, ${right} ${midY}`,
    `C ${right - 1} ${bottom - (bottom - midY) * 0.25}, ${left + w * 0.72} ${bottom + 2}, ${left + w * 0.38} ${bottom}`,
    `C ${left + w * 0.12} ${bottom - 1}, ${left - 2} ${midY + (bottom - midY) * 0.35}, ${left} ${midY}`,
    `C ${left + 1} ${top + (midY - top) * 0.45}, ${left + w * 0.16} ${top - 1}, ${left + w * 0.44} ${top + 1}`,
  ].join(' ');
}

/** A tone contour under the word, in one of the five shapes. */
export function contourPath(box: Box, tone: Tone): string {
  const h = Math.max(6, box.height * 0.16);
  const top = box.y + box.height * 0.94;
  return TONE_SHAPE[tone](box.x, top, box.width, h);
}

/**
 * A linking arc between two words, hung under the junction between them, the
 * way Spokely draws connected speech.
 *
 * The arc leaves from near the end of the first word and lands near the start
 * of the second, by a fixed share of the type size rather than of each word's
 * width: a long word and a short one should get the same small bridge, not an
 * arc that stretches with whichever word happens to be wider.
 */
export function linkPath(from: Box, to: Box): string {
  const reach = from.height * 0.42;
  const startX = Math.max(from.x, from.x + from.width - reach);
  const endX = Math.min(to.x + to.width, to.x + reach * 0.7);
  const y = Math.max(from.y + from.height, to.y + to.height) - from.height * 0.06;
  const depth = Math.max(5, from.height * 0.1);
  const midX = (startX + endX) / 2;
  return `M${startX} ${y} Q ${midX} ${y + depth * 2.2}, ${endX} ${y}`;
}

/**
 * A breath mark: two short uprights in the gap between two words, the ‖ of a
 * score. Returned as a pair of line segments rather than a path, because two
 * strokes drawn in sequence look like two pen strokes.
 *
 * The box is the breath gap itself, an inline block one cap-height tall sitting
 * on the baseline, so the bars run from a little below its top to its foot.
 */
export function breathLines(box: Box): { x1: number; y1: number; x2: number; y2: number }[] {
  const top = box.y + box.height * 0.12;
  const bottom = box.y + box.height * 0.98;
  const mid = box.x + box.width / 2;
  const gap = Math.max(4, box.width * 0.3);
  return [
    { x1: mid - gap / 2, y1: top, x2: mid - gap / 2, y2: bottom },
    { x1: mid + gap / 2, y1: top, x2: mid + gap / 2, y2: bottom },
  ];
}

/** Stroke width for a mark, scaled off the type it annotates. */
export function strokeFor(kind: MarkKind, box: Box): number {
  const h = box.height;
  switch (kind) {
    case 'correction':
      // The red pen is the heaviest mark on the page: 3 to 4px on display type.
      return clamp(h * 0.042, 2.4, 4.2);
    case 'strike':
      return clamp(h * 0.032, 2, 3.4);
    case 'circle':
      return clamp(h * 0.03, 1.8, 3.2);
    case 'contour':
      return clamp(h * 0.03, 1.8, 3);
    case 'breath':
      // The box here is the cap-height gap, a third the height of a word box.
      return clamp(h * 0.07, 2, 3.6);
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

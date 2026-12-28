/**
 * Pen geometry.
 *
 * The site's paper marks are open, slightly uneven strokes: a micro-arc that
 * dips and lifts rather than a ruled line, because a hand was moving when it
 * was made. Each shape here is written in a small normalised view box so an
 * inline SVG can stretch to the word or line it annotates without measuring
 * anything in the browser. Every path carries `pathLength="1"` where it is
 * drawn, so its dash is the whole stroke whatever size it is rendered at.
 */

/** The micro-arc of the red pen under `person` / `人`, in a 120 x 16 box. */
export const PEN_UNDERLINE = {
  viewBox: '0 0 120 16',
  /** The main pass: dips just past the middle and lifts toward the end. */
  main: 'M2 9.4 C 24 6.4, 48 12.6, 74 9.5 S 104 6.8, 118 9.9',
  /** A lighter, shorter second pass riding the same line. */
  echo: 'M18 11.9 C 42 10.2, 78 12.6, 106 10.3',
};

/**
 * The proofreader's mark for a glossed word, in a 100 x 24 box. One open
 * stroke: a relaxed caret with its right foot a touch higher than its left,
 * the way a translator's pen leaves an insertion mark without a ruler.
 */
export const PROOF_ARC = {
  viewBox: '0 0 100 24',
  main: 'M6 19 C 26 15, 40 9, 50 5 C 60 9, 74 15, 94 17',
};

/** The path of the judgement thread's vertical ink line, in a 32 x 100 box. */
export const THREAD_LINE = 'M16 0 C 8 14, 24 22, 17 36 C 10 50, 25 58, 17 72 C 11 84, 20 92, 16 100';

/**
 * The length of a path as it is drawn on screen, in CSS pixels.
 *
 * These strokes stretch with their word or rail and carry non-scaling
 * strokes, so the browser's dash maths works in the path's own units rather
 * than the screen's. Measuring the screen-space length by walking the path's
 * points through its current matrix gives a dash that always covers the whole
 * stroke, whatever the box it sits in.
 */
export function screenLength(path: SVGPathElement): number {
  const ctm = path.getScreenCTM();
  const total = path.getTotalLength();
  if (!ctm || !total) return 1;
  let length = 0;
  let previous = path.getPointAtLength(0).matrixTransform(ctm);
  const steps = 24;
  for (let i = 1; i <= steps; i += 1) {
    const point = path.getPointAtLength((total * i) / steps).matrixTransform(ctm);
    length += Math.hypot(point.x - previous.x, point.y - previous.y);
    previous = point;
  }
  return Math.max(1, length);
}

/**
 * Spokely's hand-drawn pitch line above a nucleus, one open micro-arc per
 * tone, in a 100 x 20 box. Each is a slightly uneven stroke rather than a
 * diagram line; the shapes follow the tone the score already names.
 */
const PROSODY: Record<string, string> = {
  fall: 'M3 6.5 C 30 5.5, 62 9.5, 97 16',
  rise: 'M3 15.5 C 32 14, 64 8.5, 97 5.5',
  'fall-rise': 'M3 6.5 C 24 13, 48 17.5, 68 13 S 88 5.5, 97 6.5',
  'rise-fall': 'M3 15.5 C 24 8, 48 3.5, 68 8.5 S 88 15.5, 97 14.5',
  level: 'M3 11 C 34 8, 66 13.5, 97 10.5',
};

export const PROSODY_BOX = '0 0 100 20';

export function prosodyArc(tone: string): string {
  const path = PROSODY[tone];
  if (!path) throw new Error(`ink: no prosody arc for tone "${tone}"`);
  return path;
}

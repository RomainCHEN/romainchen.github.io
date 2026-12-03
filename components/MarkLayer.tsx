'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  breathLines,
  circlePath,
  contourPath,
  correctionPath,
  linkPath,
  strikePath,
  strokeFor,
  type Box,
  type Tone,
} from '@/lib/marks';

interface Common {
  /** Milliseconds after mounting before a timed mark is drawn. */
  delay?: number;
  /**
   * Draw this mark from the scroll position instead of on a timer.
   *
   * The pair is the stretch of the enclosing scene's progress (0 to 1) over
   * which the stroke goes from nothing to complete. The scene writes its
   * progress to `--scene-p`; where nothing writes it, the value falls back to
   * 1 and the mark is simply drawn, which is the reduced-motion, no-script and
   * no-scene behaviour.
   */
  scrub?: [number, number];
}

/**
 * A mark to draw, named by the word it belongs to rather than by a position.
 *
 * `on` is a `data-word` value inside the annotated element. The component finds
 * that element, measures it, and draws against the box it actually occupies, so
 * a mark follows its word through a font swap, a wrap, a resize or a text zoom
 * without anything being set by hand.
 */
export type MarkSpec = Common &
  (
    | { kind: 'correction' | 'strike' | 'circle'; on: string }
    | {
        kind: 'contour';
        on: string;
        tone: Tone;
        /**
         * The share of the word's width the contour spans, start and end, so a
         * tone can sit under the stressed syllable instead of the whole word.
         */
        span?: [number, number];
      }
    | { kind: 'breath'; on: string }
    | { kind: 'link'; from: string; to: string }
  );

const COLOUR: Record<MarkSpec['kind'], string> = {
  correction: 'var(--mark-red)',
  strike: 'var(--mark-red)',
  circle: 'var(--mark-red)',
  contour: 'var(--mark-red)',
  link: 'var(--mark-green)',
  breath: 'var(--mark-ochre)',
};

interface Drawn {
  key: string;
  /** The words this mark belongs to, so it can step aside while one is swapped. */
  words: string[];
  d?: string;
  lines?: { x1: number; y1: number; x2: number; y2: number }[];
  stroke: string;
  width: number;
  delay: number;
  scrub?: [number, number];
}

/**
 * Draws annotation marks over its own container.
 *
 * The container must be positioned; the layer fills it and sits above the text
 * without taking the pointer. Geometry is recomputed when the fonts settle and
 * whenever the container or a marked word resizes, through one ResizeObserver
 * and never per frame: marks do not move relative to their own words while the
 * page scrolls.
 *
 * Boxes are read in layout space, from the offset chain, never from
 * getBoundingClientRect. Transforms are everywhere on this page and none of
 * them should move a mark relative to its word: the statement's lines rise in
 * from a translate on arrival, the opening scene scales the whole statement,
 * and a swapped gloss slides its word. A box read off the screen mid-transform
 * is wrong, and since a transform never resizes anything, no observer would
 * ever correct it.
 */
export function MarkLayer({
  marks,
  /** Words whose marks step aside, because the word is showing its other reading. */
  hidden = [],
  className = '',
}: {
  marks: MarkSpec[];
  hidden?: string[];
  className?: string;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState<Drawn[]>([]);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  const measure = useCallback(() => {
    const host = svgRef.current?.parentElement;
    if (!host || host.offsetWidth === 0) return;

    const boxOf = (name: string): Box | null => {
      const el = host.querySelector(`[data-word="${name}"]`);
      if (!el) return null;
      // A glossed word is measured by its base, not by the annotation above it.
      const target = el.querySelector('[data-word-base]') ?? el;
      if (!(target instanceof HTMLElement) || target.offsetWidth === 0) return null;

      // Walk the offset chain up to the host. The host is positioned, so it is
      // always on that chain; reaching the top without meeting it means the
      // layer has been mounted in a container that is not positioned.
      let x = 0;
      let y = 0;
      let node: Element | null = target;
      while (node instanceof HTMLElement && node !== host) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent;
      }
      if (node !== host) {
        throw new Error('MarkLayer: its container must be positioned');
      }
      return { x, y, width: target.offsetWidth, height: target.offsetHeight };
    };

    const out: Drawn[] = [];
    marks.forEach((mark, i) => {
      const common = { delay: mark.delay ?? i * 110, scrub: mark.scrub };

      if (mark.kind === 'link') {
        const from = boxOf(mark.from);
        const to = boxOf(mark.to);
        // An arc between two words only makes sense while they share a line.
        // After a wrap the gap it describes no longer exists, so the mark is
        // dropped rather than drawn across the page.
        if (!from || !to) return;
        if (Math.abs(from.y - to.y) > from.height * 0.4 || to.x < from.x) return;
        out.push({
          key: `link-${i}`,
          words: [mark.from, mark.to],
          d: linkPath(from, to),
          stroke: COLOUR.link,
          width: strokeFor('contour', from),
          ...common,
        });
        return;
      }

      const box = boxOf(mark.on);
      if (!box) return;

      if (mark.kind === 'breath') {
        out.push({
          key: `breath-${i}`,
          words: [mark.on],
          lines: breathLines(box),
          stroke: COLOUR.breath,
          width: strokeFor('breath', box),
          ...common,
        });
        return;
      }

      const d =
        mark.kind === 'contour'
          ? contourPath(
              mark.span
                ? {
                    ...box,
                    x: box.x + box.width * mark.span[0],
                    width: box.width * (mark.span[1] - mark.span[0]),
                  }
                : box,
              mark.tone,
            )
          : mark.kind === 'strike'
            ? strikePath(box)
            : mark.kind === 'circle'
              ? circlePath(box)
              : correctionPath(box);

      out.push({
        key: `${mark.kind}-${i}`,
        words: [mark.on],
        d,
        stroke: COLOUR[mark.kind],
        width: strokeFor(mark.kind, box),
        ...common,
      });
    });

    setSize({ w: host.offsetWidth, h: host.offsetHeight });
    setDrawn(out);
  }, [marks]);

  useEffect(() => {
    const host = svgRef.current?.parentElement;
    if (!host) return;

    measure();

    // A web font swapping in moves every box on the page, and it lands after
    // the first measurement.
    let live = true;
    document.fonts.ready.then(() => {
      if (live) measure();
    });

    // One observer, coalesced into a frame because a resize fires in bursts
    // while a window is dragged. It watches every marked word as well as the
    // container: a late font slice can widen a word without changing the
    // height of the block it sits in.
    let frame = 0;
    const observer = new ResizeObserver(() => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    });
    observer.observe(host);
    host.querySelectorAll('[data-word]').forEach((el) => observer.observe(el));

    return () => {
      live = false;
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [measure]);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      focusable="false"
      className={`mark-layer ${className}`.trim()}
      viewBox={size ? `0 0 ${size.w} ${size.h}` : undefined}
      width={size?.w}
      height={size?.h}
    >
      {drawn.map((item) => (
        <g
          key={item.key}
          className="mark"
          data-away={item.words.some((w) => hidden.includes(w)) ? 'true' : 'false'}
        >
          {item.lines ? (
            item.lines.map((line, j) => (
              <Stroke key={j} item={item} line={line} delay={item.delay + j * 70} />
            ))
          ) : (
            <Stroke item={item} delay={item.delay} />
          )}
        </g>
      ))}
    </svg>
  );
}

/**
 * One stroke, path or line.
 *
 * The dash has to equal the stroke's own length for the draw to read as a nib
 * travelling along it, and only the browser knows the length of a curve, so it
 * is read back from the element after it mounts. A timed stroke then mounts
 * undrawn and is armed one frame later: mounting it already drawn would skip
 * the transition entirely.
 */
function Stroke({
  item,
  line,
  delay,
}: {
  item: Drawn;
  line?: { x1: number; y1: number; x2: number; y2: number };
  delay: number;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const [length, setLength] = useState(0);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const node = line ? lineRef.current : pathRef.current;
    if (!node) return;
    setLength(node.getTotalLength());
    const id = requestAnimationFrame(() => setArmed(true));
    return () => cancelAnimationFrame(id);
  }, [item.d, line]);

  const scrub = item.scrub;
  const style = length
    ? ({
        // Dash, then a gap at least as long. A bare dash length repeats, so at
        // full offset the pattern's next dash would show through and leave a
        // stub of ink where nothing has been drawn yet.
        strokeDasharray: `${length} ${length + item.width * 4}`,
        // Padded by the stroke width, or the round cap paints a dot at the
        // start of a stroke that has not been drawn.
        '--draw-length': `${length + item.width * 2}`,
        '--draw-ms': `${Math.round(Math.min(700, 200 + length * 1.1))}ms`,
        '--draw-delay': `${delay}ms`,
        ...(scrub ? { '--from': scrub[0], '--span': scrub[1] - scrub[0] } : {}),
      } as React.CSSProperties)
    : undefined;

  const shared = {
    stroke: item.stroke,
    strokeWidth: item.width,
    className: length ? (scrub ? 'mark-scrub' : 'mark-draw') : 'mark-pending',
    'data-drawn': armed ? 'true' : 'false',
    style,
  };

  return line ? (
    <line ref={lineRef} {...line} {...shared} />
  ) : (
    <path ref={pathRef} d={item.d} {...shared} />
  );
}

import Image from 'next/image';
import { figureBox, WIDE_VIEWPORT, wideFigureWidth } from '@/lib/figure';
import { inline } from '@/lib/inline';
import type { Locale } from '@/content/types';

/** A rectangle of the source, in the source's own pixels. */
interface View {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * A case figure. The size comes from lib/figure.ts, never from this file:
 * the frame's width is the figure box, and the image fills it. The frame
 * wears the world's panel edge. The mask reveal and the settle from 1.04 are
 * the case styles' own figure animation (components/case-type.css), so every
 * figure on the site enters the same way.
 *
 * The title and the caption are one figcaption, so a band that holds nothing
 * but a figure can set them beside it (body.css) and the picture never
 * arrives with nothing to read.
 *
 * A view shows part of the source at the frame's width instead of the whole
 * of it, for the one detail a figure's caption talks about.
 */
export function Figure({
  figure,
  locale,
  className = '',
  view,
  decorative = false,
}: {
  figure: {
    src: string;
    w?: number;
    h?: number;
    alt: { en: string; zh: string };
    title?: { en: string; zh: string };
    caption?: { en: string; zh: string };
  };
  locale: Locale;
  className?: string;
  view?: View;
  /** A detail that repeats what another figure on the page already says. */
  decorative?: boolean;
}) {
  const box = figureBox(figure.w, figure.h);
  const wide = wideFigureWidth(figure.w, figure.h);
  const w = figure.w ?? 2400;
  const h = figure.h ?? 1500;
  const style = view
    ? ({ '--vw': view.w, '--vh': view.h, '--vx': view.x, '--vy': view.y, '--src-w': w } as React.CSSProperties)
    : ({ '--box': `${box.width}px`, '--wide': `${wide}px` } as React.CSSProperties);
  return (
    <figure className={`case-figure spb-figure ${view ? 'spb-figure-view' : ''} ${className}`.trim()} style={style}>
      <div className="case-figure-frame srb-frame">
        <Image
          src={figure.src}
          alt={decorative ? '' : figure.alt[locale]}
          width={w}
          height={h}
          sizes={`(min-width: ${WIDE_VIEWPORT}px) ${wide}px, ${box.sizes}`}
          className="case-figure-img"
        />
      </div>
      {figure.title || (figure.caption && !decorative) ? (
        <figcaption className="case-caption spb-figure-text cb-small">
          {figure.title ? <h3 className="spb-figure-title cb-lead">{figure.title[locale]}</h3> : null}
          {figure.caption && !decorative ? <p className="spb-figure-note">{inline(figure.caption[locale])}</p> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

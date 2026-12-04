import Image from 'next/image';
import { figureBox, WIDE_VIEWPORT, wideFigureWidth } from '@/lib/figure';
import { inline } from '@/lib/inline';
import type { Locale } from '@/content/types';

/**
 * A case figure. The size comes from lib/figure.ts, never from this file:
 * the frame's width is the figure box, and the image fills it. The frame
 * wears the world's panel edge. The mask reveal and the settle from 1.04 are
 * the case styles' own figure animation (components/case-type.css), so every
 * figure on the site enters the same way.
 */
export function Figure({
  figure,
  locale,
  className = '',
}: {
  figure: { src: string; w?: number; h?: number; alt: { en: string; zh: string }; caption?: { en: string; zh: string } };
  locale: Locale;
  className?: string;
}) {
  const box = figureBox(figure.w, figure.h);
  const wide = wideFigureWidth(figure.w, figure.h);
  return (
    <figure
      className={`case-figure spb-figure ${className}`.trim()}
      style={{ '--box': `${box.width}px`, '--wide': `${wide}px` } as React.CSSProperties}
    >
      <div className="case-figure-frame srb-frame">
        <Image
          src={figure.src}
          alt={figure.alt[locale]}
          width={figure.w ?? 2400}
          height={figure.h ?? 1500}
          sizes={`(min-width: ${WIDE_VIEWPORT}px) ${wide}px, ${box.sizes}`}
          className="case-figure-img"
        />
      </div>
      {figure.caption ? <figcaption className="case-caption">{inline(figure.caption[locale])}</figcaption> : null}
    </figure>
  );
}

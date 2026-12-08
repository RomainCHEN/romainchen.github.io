import Image from 'next/image';
import { figureBox } from '@/lib/figure';
import { STR } from './strings';
import type { L, Locale } from '@/content/types';

type Shot = { src: string; w: number; h: number; alt: L; caption: L };

/**
 * The real screenshots, at the size the figure rule allows, in browser
 * frames and scrolling sideways. Each one links to the file itself at full
 * size, so nothing depends on a script to be read.
 *
 * Captions and alt text for the generate page are this body's own words; the
 * review and all-A shots keep the case study's.
 */
export function Wall({
  locale,
  shots,
}: {
  locale: Locale;
  shots: Shot[];
}) {
  return (
    <div className="pcb-wall" role="group" aria-label={STR.wall[locale]}>
      {shots.map((shot) => {
        const box = figureBox(shot.w, shot.h);
        return (
          <figure key={shot.src} className="pcb-shot">
            <div className="frame-browser pcb-frame" style={{ '--box': `${box.width}px` } as React.CSSProperties}>
              <div className="frame-chrome" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>fyp.z-chen.dev</span>
              </div>
              <Image src={shot.src} alt={shot.alt[locale]} width={shot.w} height={shot.h} sizes={box.sizes} />
            </div>
            <figcaption>
              <span>{shot.caption[locale]}</span>
              <a href={shot.src} target="_blank" rel="noopener noreferrer">
                {STR.enlarge[locale]} ↗
              </a>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

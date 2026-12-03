'use client';

import Image from 'next/image';
import { useFirstView } from './Poster';

/**
 * The portrait, mounted like a photograph pasted into a marked-up page: two
 * pen corners in the red the site annotates with, drawn on when the portrait
 * first comes into view. They are the same stroke-dashoffset draw as every
 * other mark, and under reduced motion or without scripting they are simply
 * there.
 *
 * Kept small. The design sets no portrait on the home page's first screen, and
 * here it is a margin plate beside the text rather than a hero.
 */
export function Portrait({ alt, priority = true }: { alt: string; priority?: boolean }) {
  const { ref, playing } = useFirstView<HTMLDivElement>();

  return (
    <div ref={ref} className="relative w-40 sm:w-48 lg:w-full lg:max-w-[13rem]">
      <div className="relative aspect-4/5 overflow-hidden bg-raise">
        <Image
          src="/portrait.jpg"
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 13rem, 12rem"
          className="object-cover object-[center_18%]"
        />
      </div>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 100 125"
        preserveAspectRatio="none"
        className="mark-layer portrait-marks"
        style={{ inset: '-6px', width: 'calc(100% + 12px)', height: 'calc(100% + 12px)' }}
      >
        <path
          className="portrait-corner"
          data-drawn={playing ? 'true' : 'false'}
          d="M2 24 C 1.6 14, 2.2 6, 3 2.4 C 10 1.6, 18 2, 27 2.6"
          pathLength={100}
          style={{ stroke: 'var(--mark-red)', strokeWidth: 1.5 }}
        />
        <path
          className="portrait-corner"
          data-drawn={playing ? 'true' : 'false'}
          d="M98 101 C 98.4 110, 97.8 117, 97 122.6 C 90 123.4, 82 123, 73 122.4"
          pathLength={100}
          style={{ stroke: 'var(--mark-red)', strokeWidth: 1.5, transitionDelay: '220ms' }}
        />
      </svg>
    </div>
  );
}

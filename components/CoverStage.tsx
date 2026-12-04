'use client';

import Image from 'next/image';
import { Stage } from './Stage';
import type { Locale, Project } from '@/content/types';

/**
 * The stage a chapter shows until its world has its own: the project's real
 * cover artefact in a browser frame. Each world replaces it with an
 * operable reconstruction in its own work package.
 */
export function CoverStage({ project, locale }: { project: Project; locale: Locale }) {
  const hero = project.hero;
  if (!hero) return null;
  // The full cover, not the index thumbnail: the stage is shown at half the
  // page width, and the thumbnail is too small to stay sharp at that size.
  const src = hero.src;
  const w = hero.w ?? 2400;
  const h = hero.h ?? 1500;
  return (
    <Stage label={hero.alt[locale]}>
      {() => (
        <div className="stage-layer" style={{ '--ry': '-6deg', '--rx': '3deg' } as React.CSSProperties}>
          <div className="frame-browser" data-depth style={{ '--depth': 10 } as React.CSSProperties}>
            <div className="frame-chrome" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>{project.title}</span>
            </div>
            <Image src={src} alt="" width={w} height={h} sizes="(min-width: 1024px) 50vw, 100vw" className="block h-auto w-full" />
          </div>
        </div>
      )}
    </Stage>
  );
}

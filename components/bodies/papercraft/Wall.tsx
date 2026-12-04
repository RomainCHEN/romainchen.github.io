'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { PromoFilm } from '@/components/PromoFilm';
import { STR } from './strings';
import type { Locale } from '@/content/types';

type Shot = { src: string; w: number; h: number; alt: string; caption: string };

/** The real screenshots in browser frames, scrolling sideways, opening large on click, then the film. */
export function Wall({ shots, locale, film }: { shots: Shot[]; locale: Locale; film: React.ReactNode }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const shot = open === null ? null : shots[open];

  return (
    <div className="pcb-wall">
      <ul className="pcb-wall-row" aria-label={STR.wall[locale]}>
        {shots.map((item, i) => (
          <li key={item.src}>
            <button type="button" className="pcb-shot" onClick={() => setOpen(i)} aria-label={`${STR.enlarge[locale]}: ${item.caption}`}>
              <span className="frame-browser pcb-frame">
                <span className="frame-chrome" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span>fyp.z-chen.dev</span>
                </span>
                <Image src={item.src} alt={item.alt} width={item.w} height={item.h} sizes="460px" />
              </span>
              <span className="pcb-shot-cap">{item.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      {shot ? (
        <div className="pcb-lightbox" role="dialog" aria-modal="true" aria-label={shot.caption}>
          <button type="button" className="pcb-lightbox-close" onClick={() => setOpen(null)}>
            {STR.close[locale]}
          </button>
          <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="90vw" />
          <p>{shot.caption}</p>
        </div>
      ) : null}

      <div className="pcb-film" data-print="hide">
        {film}
      </div>
    </div>
  );
}

export { PromoFilm };

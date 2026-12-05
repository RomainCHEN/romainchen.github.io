'use client';

import Image from 'next/image';
import { useRef } from 'react';
import type { Locale, Section } from '@/content/types';
import { STRINGS } from './strings';

type Figure = Extract<Section, { kind: 'figure' }>;

/**
 * The course poster as an object on the page: the whole sheet, upright, at
 * the size the print can carry, with its title and note beside it. Pressing
 * the sheet, or the link under the note, opens the full-resolution scan over
 * the page. On a phone the sheet is too small to read whole, so the page
 * shows one category at a size its type can be read at, and the link opens
 * the whole poster.
 */
export function Poster({ section, locale }: { section: Figure; locale: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <figure className="tcb-poster">
      <button
        type="button"
        className="tcb-poster-open cb-card"
        onClick={() => dialog.current?.showModal()}
        aria-label={STRINGS.openPoster[locale]}
      >
        <span className="tcb-poster-crop">
          <Image
            src={section.src}
            alt={section.alt[locale]}
            width={section.w ?? 1200}
            height={section.h ?? 1697}
            sizes="(min-width: 1024px) 34rem, 100vw"
          />
        </span>
      </button>
      <figcaption className="tcb-poster-text">
        {section.title ? <h3 className="tcb-poster-title">{section.title[locale]}</h3> : null}
        <p className="tcb-poster-note cb-small">{section.caption[locale]}</p>
        <button type="button" onClick={() => dialog.current?.showModal()} className="tcb-poster-link cb-small">
          {STRINGS.openPoster[locale]}
        </button>
      </figcaption>
      <dialog ref={dialog} className="tcb-poster-dialog" aria-label={section.alt[locale]}>
        <form method="dialog">
          <button type="submit" className="tcb-poster-close cb-small">
            {STRINGS.close[locale]}
          </button>
        </form>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={section.full ?? section.src} alt="" />
      </dialog>
    </figure>
  );
}

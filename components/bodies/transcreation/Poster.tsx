'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { Locale } from '@/content/types';
import { STRINGS } from './strings';

/** The course poster as an object. A click opens the full sheet over the page. */
export function Poster({
  src,
  full,
  alt,
  w,
  h,
  locale,
}: {
  src: string;
  full: string;
  alt: string;
  w: number;
  h: number;
  locale: Locale;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button type="button" className="tb-plate tb-poster" onClick={() => setOpen(true)} aria-label={STRINGS.poster[locale]}>
        <Image src={src} alt={alt} width={w} height={h} sizes="(min-width: 1024px) 34rem, 100vw" />
      </button>
      {open ? (
        <div className="tb-lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}>
          <button type="button" onClick={() => setOpen(false)}>
            {STRINGS.close[locale]}
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={full} alt="" />
        </div>
      ) : null}
    </>
  );
}

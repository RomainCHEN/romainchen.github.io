'use client';

import { useEffect, useRef } from 'react';
import type { Locale } from '@/content/types';

/** The width a figure is drawn at in the viewer, by the width of the window. */
function viewerWidth(natural: number, window: number): number {
  return Math.min(natural, window < 700 ? 2200 : 1800);
}

/**
 * The figures of a case page open in a full-window viewer when clicked or
 * tapped. On the page a screenshot is drawn at the width of its column, which
 * on a phone leaves a desktop tool's own text too small to read; the viewer
 * draws it at the width it was made at and lets the reader pan.
 */
export function Zoom({ locale }: { locale: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const picture = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const view = dialog.current;
    if (!view) return;
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const trigger = target.closest<HTMLElement>('[data-zoom]');
      const source = trigger?.querySelector('img');
      const image = picture.current;
      if (!source || !image) return;
      // Use the original file and its full width, not the responsive copy the
      // page drew for a narrow column.
      const fullWidth = Number(trigger?.dataset.zoomW || source.getAttribute('width')) || source.naturalWidth;
      image.src = trigger?.dataset.zoomSrc || source.getAttribute('src') || source.src || source.currentSrc;
      image.alt = source.alt;
      image.style.width = `${viewerWidth(fullWidth, window.innerWidth)}px`;
      view.showModal();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const close = (event: React.MouseEvent<HTMLElement>) => {
    event.currentTarget.closest('dialog')?.close();
  };

  return (
    <dialog
      ref={dialog}
      className="ec-zoom"
      aria-label={locale === 'zh' ? '图片原尺寸' : 'Figure at full size'}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={picture} alt="" onClick={close} />
      <button type="button" className="ec-zoom-close" aria-label={locale === 'zh' ? '关闭' : 'Close'} onClick={close} />
    </dialog>
  );
}

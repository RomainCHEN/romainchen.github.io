'use client';

import { useEffect } from 'react';

/**
 * Opens every folded section for printing, and closes the ones that were
 * closed again afterwards.
 *
 * The folds are native <details>, so a reader without scripting can still open
 * them, and a find-in-page hit inside one opens it in Chromium on its own. The
 * one thing a closed <details> will not do is print its contents, and a case
 * study printed to PDF should be the whole case study. The stylesheet also
 * forces the content box visible in print, which covers the browsers that
 * support `::details-content`; this covers the ones that do not.
 */
export function PrintFolds() {
  useEffect(() => {
    let opened: HTMLDetailsElement[] = [];

    const before = () => {
      opened = [...document.querySelectorAll<HTMLDetailsElement>('details.fold:not([open])')];
      opened.forEach((d) => {
        d.open = true;
      });
    };
    const after = () => {
      opened.forEach((d) => {
        d.open = false;
      });
      opened = [];
    };

    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);

  return null;
}

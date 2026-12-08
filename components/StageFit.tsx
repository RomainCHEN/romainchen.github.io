'use client';

import { useEffect, useRef } from 'react';

/** Vertical room a chapter keeps around its stage, top and bottom together. */
const ROOM = 160;

/**
 * Holds a chapter's stage and sizes it on a wide screen.
 *
 * Stages are drawn in pixels, and the rest of the page in rem, which grows
 * past 1440px (see `html` in globals.css). The stage is zoomed by the same
 * factor, the root font size over 16px, so it grows with the type around
 * it; its width stays the column's, and its contents reflow into it.
 *
 * A stage that would then be taller than the viewport less ROOM is zoomed
 * down until it fits: min(scale, (viewport - ROOM) / stage height). Zoom,
 * unlike a transform, also changes the box the stage takes in the layout, so
 * the chapter around it stays exactly as tall as what it shows.
 *
 * Below the wide layout the stage follows the copy at full width and scrolls
 * with the page, so it is left at its natural size.
 */
export function StageFit({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const wide = window.matchMedia('(min-width: 900px)');

    // offsetHeight is the stage's own height before its zoom, so setting zoom
    // does not by itself change what the observer reports.
    const fit = () => {
      if (!wide.matches) {
        box.style.zoom = '';
        return;
      }
      const scale = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
      const room = (window.innerHeight - ROOM) / box.offsetHeight;
      const zoom = Math.min(scale, room);
      box.style.zoom = Math.abs(zoom - 1) < 0.005 ? '' : zoom.toFixed(3);
    };

    fit();
    // A stage changes height as it plays (a card comes in, a list grows).
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    window.addEventListener('resize', fit);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  return (
    <div ref={ref} className="chapter-stage">
      {children}
    </div>
  );
}

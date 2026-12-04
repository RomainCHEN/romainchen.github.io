'use client';

import { useEffect, useRef } from 'react';

/** Vertical room a chapter keeps around its stage, top and bottom together. */
const ROOM = 160;

/**
 * Holds a chapter's stage and keeps it inside the viewport on a wide screen.
 *
 * A stage taller than the viewport less ROOM is zoomed down as a whole to
 * min(1, (viewport - ROOM) / stage height). Zoom, unlike a transform, also
 * shrinks the box the stage takes in the layout, so the chapter around it
 * stays exactly as tall as what it shows. Below the wide layout the stage
 * follows the copy at full width and scrolls with the page, so it is left at
 * its natural size.
 */
export function StageFit({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const wide = window.matchMedia('(min-width: 1024px)');

    // offsetHeight is the stage's own, unzoomed height, so setting zoom does
    // not change what the observer sees and the fit cannot feed itself.
    const fit = () => {
      const natural = box.offsetHeight;
      const room = window.innerHeight - ROOM;
      box.style.zoom = wide.matches && natural > room ? (room / natural).toFixed(4) : '';
    };

    fit();
    // A stage changes height as it plays (a card comes in, a list grows).
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    window.addEventListener('resize', fit);
    wide.addEventListener('change', fit);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', fit);
      wide.removeEventListener('change', fit);
    };
  }, []);

  return (
    <div ref={ref} className="chapter-stage">
      {children}
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';

/**
 * A one-pixel rule under the masthead that fills as the article is read.
 *
 * Uses native CSS scroll-driven animations (`animation-timeline: scroll()`)
 * where supported, falling back to a passive rAF listener that writes directly
 * to the element's transform without triggering React re-renders.
 */
export function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof CSS !== 'undefined' && typeof CSS.supports === 'function') {
      if (CSS.supports('animation-timeline: scroll()')) {
        return;
      }
    }
    const bar = barRef.current;
    if (!bar) return;
    bar.style.transition = 'transform 90ms linear';

    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="sticky at-masthead z-30 h-px w-full bg-transparent">
      <div
        ref={barRef}
        className="reading-progress-bar h-px origin-left bg-accent"
      />
    </div>
  );
}

'use client';

import { Children, useEffect, useRef } from 'react';

/**
 * The home page's pages: the opening screen and the chapters, stacked so each
 * comes up from below and covers the one before (see "Pages" in worlds.css).
 *
 * Each child becomes a `.page`. The stack names one view timeline per page
 * and gives each page the name of its own and of the next, so a page can
 * settle back as the next one covers it. A page taller than the viewport
 * sticks once its foot reaches the bottom of the screen, not its head the
 * top, or its lower part would never be seen; the stack writes that offset
 * as --page-top.
 */
export function PageStack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pages = Children.toArray(children);
  const names = pages.map((_, i) => `--page-${i}`);

  useEffect(() => {
    const stack = ref.current;
    if (!stack) return;
    const items = [...stack.children] as HTMLElement[];
    const place = () => {
      for (const page of items) {
        page.style.setProperty('--page-top', `${Math.min(0, window.innerHeight - page.offsetHeight)}px`);
      }
    };
    place();
    const observer = new ResizeObserver(place);
    items.forEach((page) => observer.observe(page));
    window.addEventListener('resize', place);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', place);
    };
  }, []);

  return (
    <div ref={ref} className="pages" style={{ timelineScope: names.join(', ') } as React.CSSProperties}>
      {pages.map((page, i) => (
        <div
          key={i}
          className="page-slot"
          style={
            {
              '--self': names[i],
              '--next': names[i + 1] ?? 'none',
            } as React.CSSProperties
          }
        >
          {page}
        </div>
      ))}
    </div>
  );
}

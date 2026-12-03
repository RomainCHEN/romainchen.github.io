'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A changed figure, "a → b", whose second number counts from the first when it
 * comes into view, once.
 *
 * The finished value is what the server renders and what a screen reader, a
 * print, a reader without scripting or with reduced motion gets: the count is
 * a decoration over text that is already correct. The number sits in a box as
 * wide as the longer of the two, set in tabular figures, so counting never
 * reflows the line.
 */
export function CountedChange({ from, to }: { from: number; to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 700;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          // The site's flow curve as a function: fast out, slow settle.
          const eased = 1 - (1 - t) ** 3;
          setShown(Math.round(from + (to - from) * eased));
          if (t < 1) frame = requestAnimationFrame(tick);
          else setShown(null);
        };
        setShown(from);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [from, to]);

  const width = Math.max(String(from).length, String(to).length);

  return (
    <span ref={ref} className="whitespace-nowrap">
      {from} →{' '}
      <span className="inline-block text-left tnum" style={{ minWidth: `${width}ch` }}>
        <span aria-hidden={shown !== null}>{shown ?? to}</span>
        {shown !== null ? <span className="sr-only">{to}</span> : null}
      </span>
    </span>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';

const EASE = (t: number) => {
  // cubic-bezier(.2,.8,.2,1), solved numerically for x → y.
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i += 1) {
    const mid = (lo + hi) / 2;
    const x = 3 * (1 - mid) ** 2 * mid * 0.2 + 3 * (1 - mid) * mid ** 2 * 0.2 + mid ** 3;
    if (x < t) lo = mid;
    else hi = mid;
  }
  const s = (lo + hi) / 2;
  return 3 * (1 - s) ** 2 * s * 0.8 + 3 * (1 - s) * s ** 2 + s ** 3;
};

/**
 * A metric value whose numbers roll up from 0 when it first enters the view,
 * over 600ms. Every run of digits in the string rolls; everything else (the
 * slash, the arrow, a decimal point's neighbours) stays as written. The
 * finished value is what the server renders, so print, no-script and reduced
 * motion all get the real figure, and the box is sized by it so nothing
 * reflows while counting.
 */
export function RollingValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 600);
          setProgress(EASE(t));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        setProgress(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const shown =
    progress >= 1
      ? value
      : value.replace(/\d+(?:[.,]\d+)*/g, (run) => {
          const decimals = run.includes('.') ? run.split('.')[1].length : 0;
          const n = Number(run.replace(/,/g, ''));
          const now = n * progress;
          const text = decimals ? now.toFixed(decimals) : String(Math.round(now));
          return run.includes(',') ? Number(text).toLocaleString('en-US') : text;
        });

  return (
    <span ref={ref} className="roll">
      {/* The final value, for assistive technology. */}
      <span className="sr-only">{value}</span>
      {/* The final value holds the box; the rolling copy is laid over it. */}
      <span className="roll-size" aria-hidden="true">
        {value}
      </span>
      <span className="roll-now" aria-hidden="true">
        {shown}
      </span>
    </span>
  );
}

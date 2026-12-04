'use client';

import { useEffect } from 'react';

/**
 * The entrance fallback, for browsers without scroll-driven animations.
 *
 * Where `animation-timeline: view()` works, CSS runs every entrance and this
 * does nothing. Elsewhere, and only when motion is allowed, it marks the
 * document `.w-motion`, which is what makes [data-enter] blocks and chapter
 * stages start hidden, and adds `.in` to each the first time it is seen. So
 * with no script, an unsupported browser and no observer, nothing is hidden.
 */
export function EnterObserver() {
  useEffect(() => {
    if (CSS.supports('animation-timeline: view()')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('w-motion');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    document.querySelectorAll('[data-enter], .chapter-stage').forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      root.classList.remove('w-motion');
    };
  }, []);
  return null;
}

'use client';

import { useEffect } from 'react';

/**
 * The page's one scroll behaviour: each element marked `data-reveal` fades up
 * once as it enters the window, and is left alone afterwards. The stylesheet
 * hides a marked element only on a scripted page, so without scripting, or
 * with reduced motion, everything is already in its final state.
 */
export function Reveal() {
  useEffect(() => {
    const root = document.querySelector('.ec');
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    for (const node of root.querySelectorAll('[data-reveal]')) observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return null;
}

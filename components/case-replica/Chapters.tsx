'use client';

import { useEffect, useState } from 'react';
import type { Chapter } from './types';

/** How far into the window the reading line sits, as a share of its height. */
const LINE = 0.45;

/**
 * The chapter pill: one row of links fixed at the foot of the window. It
 * stays out of the way until the reader is past the hero, and it marks the
 * chapter whose section last crossed the reading line.
 */
export function Chapters({ chapters, label }: { chapters: Chapter[]; label: string }) {
  const [show, setShow] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const hero = document.querySelector<HTMLElement>('.ec-hero');
      setShow(hero !== null && hero.getBoundingClientRect().bottom < window.innerHeight * 0.6);
      const sections = document.querySelectorAll<HTMLElement>('.ec [data-chapter]');
      let active: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= window.innerHeight * LINE) {
          active = section.dataset.chapter ?? null;
        }
      }
      setCurrent(active);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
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
    <nav className="ec-chapters" aria-label={label} data-show={show ? 'true' : 'false'}>
      {chapters.map((chapter) => (
        <a
          key={chapter.id}
          href={`#${chapter.id}`}
          aria-current={chapter.id === current ? 'true' : undefined}
        >
          {chapter.label}
        </a>
      ))}
    </nav>
  );
}

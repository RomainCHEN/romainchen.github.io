'use client';

import { useEffect, useRef, useState } from 'react';
import type { Chapter } from './types';

/** How far into the window the reading line sits, as a share of its height. */
const LINE = 0.45;

/** How long the pill stays up after the reader stops scrolling, in ms. */
const REST = 1800;

/**
 * The chapter pill: one row of links fixed at the foot of the window. It
 * comes up while the reader is scrolling and is past the hero, and it marks
 * the chapter whose section last crossed the reading line. Once the scrolling
 * stops it steps aside, so it never lies over the text being read; it steps
 * aside as well at the foot of the page, where it would sit over the footer's
 * own line.
 */
export function Chapters({ chapters, label }: { chapters: Chapter[]; label: string }) {
  const [show, setShow] = useState(false);
  const [resting, setResting] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    let timer = 0;
    const update = () => {
      frame = 0;
      const hero = document.querySelector<HTMLElement>('.ec-hero');
      const footer = document.querySelector<HTMLElement>('footer');
      const atEnd = footer !== null && footer.getBoundingClientRect().top < window.innerHeight - 32;
      setShow(hero !== null && hero.getBoundingClientRect().bottom < window.innerHeight * 0.6 && !atEnd);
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
      setResting(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setResting(true), REST);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.clearTimeout(timer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Where the row is wider than the window (a phone), the current chapter is
  // brought into view along the row.
  useEffect(() => {
    const row = nav.current;
    const chip = row?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!row || !chip || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: chip.offsetLeft - row.clientWidth / 2 + chip.offsetWidth / 2, behavior: 'smooth' });
  }, [current]);

  return (
    <nav
      ref={nav}
      className="ec-chapters"
      aria-label={label}
      data-show={show ? 'true' : 'false'}
      data-rest={resting ? 'true' : 'false'}
      onFocusCapture={() => setResting(false)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setResting(true);
      }}
    >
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

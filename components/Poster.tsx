'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { GroundedPoster } from './posters/GroundedPoster';
import { IeltsPoster } from './posters/IeltsPoster';
import { PaperCraftPoster } from './posters/PaperCraftPoster';
import { SpokelyPoster } from './posters/SpokelyPoster';
import { TranscreationPoster } from './posters/TranscreationPoster';
import { HAS_POSTER, POSTER_ALT, ladderCases, posterStyle } from '@/lib/poster';
import { path } from '@/content/site';
import type { Locale, Project } from '@/content/types';

/** The artwork for a project, played as one action. */
export function PosterArt({ project, playing }: { project: Project; playing: boolean }) {
  switch (project.slug) {
    case 'papercraft':
      return <PaperCraftPoster playing={playing} />;
    case 'spokely':
      return <SpokelyPoster playing={playing} />;
    case 'grounded-transcreation':
      return <GroundedPoster playing={playing} />;
    case 'transcreation':
      return <TranscreationPoster playing={playing} cases={ladderCases(project)} />;
    case 'ielts-coach':
      return <IeltsPoster playing={playing} />;
    default:
      return null;
  }
}

/**
 * Plays an action once when its frame first comes into view.
 *
 * The observed element is the outer box, never the clipped one. The wipe starts
 * at `clip-path: inset(100% 0 0 0)`, which gives the plate zero visible area,
 * and IntersectionObserver intersects against its ancestors' clip rects.
 * Observing the clipped element therefore deadlocks: it is invisible, so it
 * never reports as intersecting, so it is never uncovered.
 */
export function useFirstView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let timer = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setShown(true);
        // The wipe uncovers the plate first; the artwork's own action follows
        // it in rather than running underneath the mask.
        timer = window.setTimeout(() => setPlaying(true), 240);
        observer.disconnect();
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return { ref, shown, playing, setPlaying };
}

/**
 * A project poster, as it hangs on the wall: plate, name, one line.
 *
 * Still, it is a finished composition, legible without a frame of motion.
 * Scrolled into view it performs its action once; pointed at or focused, it
 * performs it again, and the plate lifts 3px. It never loops. Period, role,
 * discipline and tags belong to the case study's fact bar and appear nowhere
 * here.
 *
 * The artwork is drawn in SVG from the project's own figures rather than being
 * a screenshot. Screenshots stay in the case study as evidence.
 */
export function Poster({
  project,
  locale,
  /** Heading level for the name: h2 where the posters are the page's own list. */
  as: Heading = 'h3',
  /**
   * Uncover the plate with a wipe when it first comes into view. The poster in
   * the opening scene turns this off: its top edge has to show on the first
   * screen, and the scene's own rise is its entrance.
   */
  wipe = true,
  /** Name the shared element, so the poster morphs into the case hero. */
  morph = true,
}: {
  project: Project;
  locale: Locale;
  as?: 'h2' | 'h3';
  wipe?: boolean;
  morph?: boolean;
}) {
  const { ref, shown, playing, setPlaying } = useFirstView<HTMLDivElement>();
  const alt = POSTER_ALT[project.slug];

  // Pointing at a poster replays its action. The flag drops for a frame so
  // every transition restarts from its beginning rather than sitting at its
  // end value and doing nothing.
  const replay = () => {
    if (!playing) return;
    setPlaying(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setPlaying(true)));
  };

  if (!HAS_POSTER.has(project.slug)) return null;

  return (
    <Link
      href={path(locale, 'work', project.slug)}
      className="poster-link group block"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') replay();
      }}
      onFocus={replay}
    >
      <div ref={ref}>
        <div className="poster-lift">
          <div
            className={`poster aspect-16/9 ${wipe ? 'poster-wipe' : ''}`}
            style={{
              ...posterStyle(project.slug),
              ...(morph ? { viewTransitionName: `poster-${project.slug}` } : {}),
            }}
            data-shown={shown || !wipe ? 'true' : 'false'}
          >
            <PosterArt project={project} playing={playing} />
            {alt ? <span className="sr-only">{alt[locale]}</span> : null}
          </div>
        </div>
      </div>
      <div className="mt-5">
        <Heading className="poster-name text-xl sm:text-2xl">
          <span className="link-draw">{project.title}</span>
        </Heading>
        <p className="prose-body measure mt-2 text-base">{project.subtitle[locale]}</p>
      </div>
    </Link>
  );
}

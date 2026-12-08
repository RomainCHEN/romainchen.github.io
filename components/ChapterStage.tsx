'use client';

import { useEffect, useRef } from 'react';
import { IeltsStage } from './worlds/IeltsStage';
import { PaperCraftStage } from './worlds/PaperCraftStage';
import { GroundedStage } from './worlds/grounded-transcreation/GroundedStage';
import { SpokelyStage } from './worlds/spokely/SpokelyStage';
import { TranscreationStage } from './worlds/transcreation/TranscreationStage';
import { UI } from '@/content/site';
import type { Locale, Project } from '@/content/types';

/** The stage for a project's chapter on the home page. */
export function ChapterStage({
  project,
  locale,
  operable = false,
}: {
  project: Project;
  locale: Locale;
  /** The chapter's stage is a recording the reader watches; the shelf's is a thumbnail. */
  operable?: boolean;
}) {
  switch (project.slug) {
    case 'papercraft':
      return <PaperCraftStage label={UI.pcStage[locale]} locale={locale} operable={operable} />;
    case 'ielts-coach':
      return <IeltsStage label={UI.ieStage[locale]} locale={locale} operable={operable} />;
    case 'spokely':
      return <SpokelyStage locale={locale} operable={operable} />;
    case 'grounded-transcreation':
      return <GroundedStage locale={locale} operable={operable} />;
    case 'transcreation':
      return <TranscreationStage project={project} locale={locale} operable={operable} />;
    default:
      throw new Error(`No stage for project "${project.slug}"; see components/worlds/README.md`);
  }
}

/** The most a stage is scaled up from the width of its column. */
const LIMIT = 1.5;
/** The stage's width as a share of the canvas, however wide the screen. */
const SHARE = 0.62;
/** The gap the stage keeps from the right edge of the viewport. */
const EDGE = 40;
/** The least the stage keeps from the copy beside it. */
const CLEARANCE = 48;

/**
 * Scales a chapter's stage up on a wide screen, so the interface inside it
 * can be read without squinting.
 *
 * Zoom, unlike a transform, changes the box the stage takes in the layout and
 * scales the lengths a script measures inside it, so a stage that works out a
 * flight from getBoundingClientRect lands where it should without knowing
 * about any of this.
 *
 * The stage is as wide on screen as one and a half times its column, or 62%
 * of the canvas, whichever is less, as far as the room to its right allows.
 * So it grows with the screen, and the right edge of the viewport stays 40px
 * clear of it. It starts one gap to the left of its column, and never closer
 * than 48px to the copy. StageFit inside still fits the stage to the
 * viewport, so the box is never zoomed past what the chapter's height allows.
 * The box is given the stage's natural width in its own pixels, since a
 * zoomed box's percentage width would still be the column's.
 *
 * Below 1280px the stage is left as it is.
 */
export function StageZoom({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const wide = window.matchMedia('(min-width: 1280px)');

    const fit = () => {
      if (!wide.matches) {
        box.style.width = '';
        box.style.zoom = '';
        box.style.marginLeft = '';
        return;
      }
      const grid = box.parentElement;
      const canvas = grid?.parentElement;
      const chapter = box.closest('.chapter');
      const copy = grid?.querySelector<HTMLElement>('.chapter-copy');
      const stage = box.firstElementChild;
      if (!grid || !canvas || !chapter || !copy || !(stage instanceof HTMLElement)) return;

      // The stage at its natural size. With a width and a zoom of its own on
      // this box, offsetWidth is read in the box's scaled space, so both come
      // off before it is measured.
      box.style.width = '100%';
      box.style.zoom = '';
      const natural = box.offsetWidth;
      const height = box.offsetHeight;
      if (!natural || !height) return;

      // Where the stage starts, from the layout rather than from a rect, which
      // a covering page's scale would distort. It starts one gap to the left
      // of its column, or 48px clear of the copy where the copy is wider than
      // the room that leaves; a zoomed box's own margin scales with it, so the
      // margin is written back divided by the zoom.
      const shift = 2 * parseFloat(getComputedStyle(document.documentElement).fontSize);
      const canvasStyle = getComputedStyle(canvas);
      const gridStyle = getComputedStyle(grid);
      const tracks = gridStyle.gridTemplateColumns.split(' ').map(parseFloat);
      const gap = parseFloat(gridStyle.columnGap) || 0;
      const start = parseInt(getComputedStyle(box).gridColumnStart, 10) || 1;
      const before = tracks.slice(0, start - 1).reduce((sum, track) => sum + track + gap, 0);
      const column = canvas.offsetLeft + parseFloat(canvasStyle.paddingLeft) + before;
      const copyRight = copy.offsetLeft + copy.offsetWidth;
      const left = Math.max(column - shift, copyRight + CLEARANCE);
      const room = document.documentElement.clientWidth - EDGE - left;

      const chapterStyle = getComputedStyle(chapter);
      const heightRoom =
        window.innerHeight - parseFloat(chapterStyle.paddingTop) - parseFloat(chapterStyle.paddingBottom);
      const width = Math.min(LIMIT * natural, SHARE * canvas.offsetWidth, room);
      const zoom = Math.min(width / natural, heightRoom / height);
      box.style.width = `${natural}px`;
      box.style.zoom = zoom.toFixed(4);
      box.style.marginLeft = `${((left - column) / zoom).toFixed(2)}px`;
    };

    fit();
    // A stage changes height as it plays, and StageFit's zoom changes with it.
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    window.addEventListener('resize', fit);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  return (
    <div ref={ref} className="stage-zoom">
      {children}
    </div>
  );
}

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

/** The width a chapter's stage is scaled up to at 1440, and the most it is scaled. */
const WIDTH = 800;
const LIMIT = 1.25;
/** The gap the stage keeps from the right edge of the viewport. */
const EDGE = 40;

/**
 * Scales a chapter's stage up on a wide screen, so the interface inside it
 * can be read without squinting.
 *
 * Zoom, unlike a transform, changes the box the stage takes in the layout and
 * scales the lengths a script measures inside it, so a stage that works out a
 * flight from getBoundingClientRect lands where it should without knowing
 * about any of this.
 *
 * The stage keeps its natural width and is scaled until it is WIDTH wide, as
 * far as the room to its right allows. StageFit inside still fits the stage
 * to the viewport, and this takes its zoom into account so the two together
 * come to one scale: the larger of the two where there is height for it, and
 * never more than the chapter's height allows. The box is given the stage's
 * natural width in its own pixels, since a zoomed box's percentage width
 * would still be the column's.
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
      const stage = box.firstElementChild;
      if (!grid || !canvas || !chapter || !(stage instanceof HTMLElement)) return;

      // The stage at its natural size. With a width and a zoom of its own on
      // this box, offsetWidth is read in the box's scaled space, so both come
      // off before it is measured.
      box.style.width = '100%';
      box.style.zoom = '';
      const natural = box.offsetWidth;
      const fitted = parseFloat(getComputedStyle(stage).zoom) || 1;
      const height = box.offsetHeight / fitted;
      if (!natural || !height) return;

      // Where the stage starts, from the layout rather than from a rect, which
      // a covering page's scale would distort. It starts one gap to the left
      // of its column; a zoomed box's own margin scales with it, so the margin
      // is written back divided by the zoom.
      const shift = 2 * parseFloat(getComputedStyle(document.documentElement).fontSize);
      const canvasStyle = getComputedStyle(canvas);
      const gridStyle = getComputedStyle(grid);
      const tracks = gridStyle.gridTemplateColumns.split(' ').map(parseFloat);
      const gap = parseFloat(gridStyle.columnGap) || 0;
      const start = parseInt(getComputedStyle(box).gridColumnStart, 10) || 1;
      const before = tracks.slice(0, start - 1).reduce((sum, track) => sum + track + gap, 0);
      const left = canvas.offsetLeft + parseFloat(canvasStyle.paddingLeft) + before - shift;
      const room = document.documentElement.clientWidth - EDGE - left;

      const chapterStyle = getComputedStyle(chapter);
      const heightRoom =
        window.innerHeight - parseFloat(chapterStyle.paddingTop) - parseFloat(chapterStyle.paddingBottom);
      const wanted = Math.min(LIMIT, WIDTH / natural, room / natural, Math.max(1, heightRoom / height));
      const scale = Math.min(heightRoom / height, Math.max(fitted, wanted));
      const zoom = scale / fitted;
      box.style.width = `${natural}px`;
      box.style.zoom = zoom.toFixed(4);
      box.style.marginLeft = `${(-shift / zoom).toFixed(2)}px`;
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

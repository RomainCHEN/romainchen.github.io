'use client';

import { useLayoutEffect, useRef } from 'react';
import { IeltsSiteTabs } from './worlds/IeltsSiteTabs';
import { IeltsStage } from './worlds/IeltsStage';
import { PaperCraftStage } from './worlds/PaperCraftStage';
import { GroundedStage } from './worlds/grounded-transcreation/GroundedStage';
import { SpokelyStage } from './worlds/spokely/SpokelyStage';
import { TranscreationStage } from './worlds/transcreation/TranscreationStage';
import { UI } from '@/content/site';
import type { Locale, Project } from '@/content/types';
import './worlds/case-head.css';

/** The most the stage is drawn larger than its natural width. */
const ZOOM = 1.5;

/**
 * The stage of a project's case-study head: the same stage as its chapter on
 * the home page, 1.5 times larger, from the canvas's left edge. It sits inside
 * the case head, which carries the project's world and ground. A world
 * registers its stage here and in ChapterStage.tsx; see
 * components/worlds/README.md.
 *
 * The scale is CSS `zoom`, not a transform: zoom grows the box the stage
 * takes in the layout, so the page around it stays as tall as what it shows.
 * The stage lays out at its natural width and the zoom only scales what is
 * drawn, so a stage that reads a length with getBoundingClientRect reads the
 * zoomed one; case-head.css takes the zoom off the IELTS chips, whose flight
 * is set from those lengths.
 *
 * The zoom is the box the stage is given over that natural width, 1.5 at
 * most. CSS cannot state a ratio of two lengths, so the effect below reads
 * both and sets it: a stage whose natural width is not the head's own gets
 * the zoom that fills the box without drawing it any larger than 1.5.
 */
export function CaseStage({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <div className="case-stage">
      <div className="canvas field">
        <StageZoom>
          <div className="case-stage-inner" data-edge="canvas">
            <Operable project={project} locale={locale} />
          </div>
        </StageZoom>
      </div>
    </div>
  );
}

function StageZoom({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const outer = box.current;
    const inner = stage.current;
    if (!outer || !inner) return;
    const wide = window.matchMedia('(min-width: 1024px)');
    const fit = () => {
      if (!wide.matches) {
        outer.style.removeProperty('--case-zoom');
        return;
      }
      // offsetWidth is in the element's own space, so the stage's width here
      // is its natural one, whatever the zoom.
      const zoom = Math.min(ZOOM, outer.clientWidth / inner.offsetWidth);
      outer.style.setProperty('--case-zoom', zoom.toFixed(4));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <div ref={box} className="case-stage-zoom">
      <div ref={stage} className="case-stage-scale">
        {children}
      </div>
    </div>
  );
}

function Operable({ project, locale }: { project: Project; locale: Locale }) {
  switch (project.slug) {
    case 'papercraft':
      return <PaperCraftStage label={UI.pcStageOperable[locale]} locale={locale} operable />;
    case 'ielts-coach':
      return (
        <>
          <IeltsStage label={UI.ieStageOperable[locale]} locale={locale} />
          <IeltsSiteTabs locale={locale} />
        </>
      );
    case 'spokely':
      return <SpokelyStage locale={locale} operable />;
    case 'grounded-transcreation':
      return <GroundedStage locale={locale} operable />;
    case 'transcreation':
      return <TranscreationStage project={project} locale={locale} operable />;
    default:
      throw new Error(`No stage for project "${project.slug}"; see components/worlds/README.md`);
  }
}

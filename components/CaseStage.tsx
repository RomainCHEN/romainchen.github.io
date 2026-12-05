import { IeltsSiteTabs } from './worlds/IeltsSiteTabs';
import { IeltsStage } from './worlds/IeltsStage';
import { PaperCraftStage } from './worlds/PaperCraftStage';
import { GroundedStage } from './worlds/grounded-transcreation/GroundedStage';
import { SpokelyStage } from './worlds/spokely/SpokelyStage';
import { TranscreationStage } from './worlds/transcreation/TranscreationStage';
import { UI } from '@/content/site';
import type { Locale, Project } from '@/content/types';
import './worlds/case-head.css';

/**
 * The stage of a project's case-study head: the same stage as its chapter on
 * the home page, 1.25 times larger and operable, from the canvas's left edge.
 * It sits inside the case head, which carries the project's world and ground.
 * A world registers its stage here and in ChapterStage.tsx; see
 * components/worlds/README.md.
 *
 * The scale is CSS `zoom`, not a transform: zoom grows the box the stage
 * takes in the layout, so the page around it stays as tall as what it shows.
 * The width is set on the outer box, outside the zoom, so the stage's own
 * viewport units and rem are untouched. A length a stage reads with
 * getBoundingClientRect is the zoomed one; case-head.css takes the zoom off
 * the IELTS chips, whose flight is set from those lengths.
 */
export function CaseStage({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <div className="case-stage">
      <div className="canvas field">
        <div className="case-stage-zoom">
          <div className="case-stage-scale">
            <div className="case-stage-inner" data-edge="canvas">
              <Operable project={project} locale={locale} />
            </div>
          </div>
        </div>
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
          <IeltsStage label={UI.ieStageOperable[locale]} locale={locale} operable />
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

import { IeltsSiteTabs } from './worlds/IeltsSiteTabs';
import { IeltsStage } from './worlds/IeltsStage';
import { PaperCraftStage } from './worlds/PaperCraftStage';
import { GroundedStage } from './worlds/grounded-transcreation/GroundedStage';
import { SpokelyStage } from './worlds/spokely/SpokelyStage';
import { TranscreationStage } from './worlds/transcreation/TranscreationStage';
import { UI } from '@/content/site';
import { inline } from '@/lib/inline';
import { natureOf } from '@/lib/project-meta';
import type { Locale, Project } from '@/content/types';
import './worlds/case-head.css';

/**
 * The foot of a project's case-study head: the one line with the project's
 * nature, role and period, and the same stage as its chapter on the home page, 1.15
 * times larger and operable. It sits inside the case head, which carries the
 * project's world and ground. A world registers its stage here and in
 * ChapterStage.tsx; see components/worlds/README.md.
 */
export function CaseStage({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <>
      <div className="canvas field">
        <p className="col-wide case-meta measure">
          {natureOf(project.slug)[locale]} · {inline(project.role[locale])} · {inline(project.period[locale])}
        </p>
      </div>
      <div className="case-stage">
        <div className="canvas">
          <div className="case-stage-inner">
            <Operable project={project} locale={locale} />
          </div>
        </div>
      </div>
    </>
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

import { CoverStage } from './CoverStage';
import { IeltsSiteTabs } from './worlds/IeltsSiteTabs';
import { IeltsStage } from './worlds/IeltsStage';
import { PaperCraftStage } from './worlds/PaperCraftStage';
import { SpokelyStage } from './worlds/spokely/SpokelyStage';
import { UI } from '@/content/site';
import type { Locale, Project } from '@/content/types';

/** Projects whose world has a stage of its own; the rest show their cover. */
export const OWN_STAGE: ReadonlySet<string> = new Set(['papercraft', 'ielts-coach', 'spokely']);

/**
 * The stage at the head of a project's case study: the same stage as its
 * chapter on the home page, larger and operable. It sits inside the case
 * head, which carries the project's world and ground. A world registers its
 * stage here and in ChapterStage.tsx; see components/worlds/README.md.
 */
export function CaseStage({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <div className="case-stage">
      <div className="canvas">
        <div className="case-stage-inner">
          <Operable project={project} locale={locale} />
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
    default:
      return <CoverStage project={project} locale={locale} />;
  }
}

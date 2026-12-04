import { CaseHero } from './CaseHero';
import { IeltsSiteTabs } from './worlds/IeltsSiteTabs';
import { IeltsStage } from './worlds/IeltsStage';
import { PaperCraftStage } from './worlds/PaperCraftStage';
import { SpokelyStage } from './worlds/spokely/SpokelyStage';
import { UI } from '@/content/site';
import { WORLD_FONTS } from '@/lib/fonts';
import { worldOf } from '@/lib/worlds';
import type { Locale, Project } from '@/content/types';

/**
 * The stage at the head of a project's case study: the same stage as its
 * chapter on the home page, larger and operable, on the project's own ground.
 * A world registers its stage here and in ChapterStage.tsx; see
 * components/worlds/README.md.
 */
export function CaseStage({ project, locale }: { project: Project; locale: Locale }) {
  switch (project.slug) {
    case 'papercraft':
      return (
        <World project={project}>
          <PaperCraftStage label={UI.pcStageOperable[locale]} locale={locale} operable />
        </World>
      );
    case 'ielts-coach':
      return (
        <World project={project}>
          <IeltsStage label={UI.ieStageOperable[locale]} locale={locale} operable />
          <IeltsSiteTabs locale={locale} />
        </World>
      );
    case 'spokely':
      return (
        <World project={project}>
          <SpokelyStage locale={locale} operable />
        </World>
      );
    default:
      return <CaseHero project={project} locale={locale} />;
  }
}

function World({ project, children }: { project: Project; children: React.ReactNode }) {
  return (
    <div
      data-world={worldOf(project.slug)}
      className={`case-stage ${WORLD_FONTS[project.slug] ?? ''}`.trim()}
    >
      <div className="canvas">
        <div className="case-stage-inner">{children}</div>
      </div>
    </div>
  );
}

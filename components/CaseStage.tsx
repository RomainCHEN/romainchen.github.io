import { CaseHero } from './CaseHero';
import { GroundedStage } from './worlds/grounded-transcreation/GroundedStage';
import { SpokelyStage } from './worlds/spokely/SpokelyStage';
import { TranscreationStage } from './worlds/transcreation/TranscreationStage';
import type { Locale, Project } from '@/content/types';

/**
 * The stage at the head of a project's case study: the same stage as its
 * chapter on the home page, larger and operable. A world registers its stage
 * here and in ChapterStage.tsx; see components/worlds/README.md.
 */
export function CaseStage({ project, locale }: { project: Project; locale: Locale }) {
  switch (project.slug) {
    case 'spokely':
      return <SpokelyStage locale={locale} operable />;
    case 'grounded-transcreation':
      return <GroundedStage locale={locale} operable />;
    case 'transcreation':
      return <TranscreationStage project={project} locale={locale} operable />;
    default:
      return <CaseHero project={project} locale={locale} />;
  }
}

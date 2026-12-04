import { CoverStage } from './CoverStage';
import { GroundedStage } from './worlds/grounded-transcreation/GroundedStage';
import { SpokelyStage } from './worlds/spokely/SpokelyStage';
import type { Locale, Project } from '@/content/types';

/** The stage for a project's chapter on the home page. */
export function ChapterStage({ project, locale }: { project: Project; locale: Locale }) {
  switch (project.slug) {
    case 'spokely':
      return <SpokelyStage locale={locale} />;
    case 'grounded-transcreation':
      return <GroundedStage locale={locale} />;
    default:
      return <CoverStage project={project} locale={locale} />;
  }
}

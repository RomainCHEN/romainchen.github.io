import { CoverStage } from './CoverStage';
import type { Locale, Project } from '@/content/types';

/** The stage for a project's chapter on the home page. */
export function ChapterStage({ project, locale }: { project: Project; locale: Locale }) {
  switch (project.slug) {
    default:
      return <CoverStage project={project} locale={locale} />;
  }
}

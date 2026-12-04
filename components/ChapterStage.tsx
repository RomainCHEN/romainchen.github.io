import { CoverStage } from './CoverStage';
import { IeltsStage } from './worlds/IeltsStage';
import { PaperCraftStage } from './worlds/PaperCraftStage';
import { UI } from '@/content/site';
import type { Locale, Project } from '@/content/types';

/** The stage for a project's chapter on the home page. */
export function ChapterStage({ project, locale }: { project: Project; locale: Locale }) {
  switch (project.slug) {
    case 'papercraft':
      return <PaperCraftStage label={UI.pcStage[locale]} locale={locale} />;
    case 'ielts-coach':
      return <IeltsStage label={UI.ieStage[locale]} locale={locale} />;
    default:
      return <CoverStage project={project} locale={locale} />;
  }
}

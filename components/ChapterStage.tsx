import { IeltsStage } from './worlds/IeltsStage';
import { PaperCraftStage } from './worlds/PaperCraftStage';
import { GroundedStage } from './worlds/grounded-transcreation/GroundedStage';
import { SpokelyStage } from './worlds/spokely/SpokelyStage';
import { TranscreationStage } from './worlds/transcreation/TranscreationStage';
import { UI } from '@/content/site';
import type { Locale, Project } from '@/content/types';

/** The stage for a project's chapter on the home page. */
export function ChapterStage({ project, locale }: { project: Project; locale: Locale }) {
  switch (project.slug) {
    case 'papercraft':
      return <PaperCraftStage label={UI.pcStage[locale]} locale={locale} />;
    case 'ielts-coach':
      return <IeltsStage label={UI.ieStage[locale]} locale={locale} />;
    case 'spokely':
      return <SpokelyStage locale={locale} />;
    case 'grounded-transcreation':
      return <GroundedStage locale={locale} />;
    case 'transcreation':
      return <TranscreationStage project={project} locale={locale} />;
    default:
      throw new Error(`No stage for project "${project.slug}"; see components/worlds/README.md`);
  }
}

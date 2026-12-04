import type { L, Locale, Project } from '@/content/types';

/** What kind of project each one is, by slug. */
const NATURE: Record<string, L> = {
  papercraft: { en: 'Final Year Project', zh: '毕业设计' },
  'grounded-transcreation': { en: 'Thesis', zh: '毕业论文' },
  spokely: { en: 'Independent Project', zh: '独立项目' },
  transcreation: { en: 'Group Project', zh: '小组项目' },
  'ielts-coach': { en: 'Independent Project', zh: '独立项目' },
};

export function natureOf(slug: string): L {
  const nature = NATURE[slug];
  if (!nature) throw new Error(`No project nature for slug "${slug}" in lib/project-meta.ts`);
  return nature;
}

/** The line shown on every listing: nature, then role. */
export function natureAndRole(project: Project, locale: Locale): string {
  return `${natureOf(project.slug)[locale]} · ${project.role[locale]}`;
}

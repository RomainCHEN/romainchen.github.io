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

/**
 * The one-line introduction listings show for a project, on the home page
 * and the work index. It is the chapter's own line unless the project's
 * listing copy differs from the case study's opening statement; Spokely's
 * listing names the product as a natural spoken score (标注稿) over plain
 * text, while the case study's opening statement keeps its own line.
 */
const LISTING_LINES: Record<string, L> = {
  spokely: {
    en: 'Turns plain text into a natural spoken score, word for word.',
    zh: '自然口播稿即标注稿；只标韵律，不改一字。',
  },
};

export function listingLine(project: Project, locale: Locale): string {
  return LISTING_LINES[project.slug]?.[locale] ?? project.chapter.line[locale];
}

/**
 * The facts a case study's head keeps, by slug and by their English label:
 * two a page, the ones its body repeats least. `headFacts` fails when a
 * project is missing here or a label names no fact, so the strip never
 * quietly changes.
 */
const HEAD_FACTS: Record<string, string[]> = {
  papercraft: ['Architecture', 'Exam parts'],
  'grounded-transcreation': ['Conditions', 'Status'],
  spokely: ['Notation', 'Invariant'],
  transcreation: ['Framework', 'Status'],
  'ielts-coach': ['Release', 'Rubric'],
};

/** The project's facts in the order the content gives them, minus the rest. */
export function headFacts(project: Project): Project['facts'] {
  const keep = HEAD_FACTS[project.slug];
  if (!keep) throw new Error(`No head facts for slug "${project.slug}" in lib/project-meta.ts`);
  const facts = project.facts.filter((fact) => keep.includes(fact.label.en));
  const missing = keep.filter((label) => !facts.some((fact) => fact.label.en === label));
  if (missing.length > 0) {
    throw new Error(`Project "${project.slug}" has no fact labelled ${missing.join(', ')}`);
  }
  return facts;
}

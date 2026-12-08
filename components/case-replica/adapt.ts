import type { Chapter, Section } from './types';
import { projectNeighbours } from '@/content/projects';
import { UI, path } from '@/content/site';
import { projectTitle } from '@/lib/locale';
import type { L, Locale, Project, Section as ContentSection } from '@/content/types';

type Any = ContentSection;

/** The section of a given kind, by its place among that kind. Fails loudly. */
export function of<K extends Any['kind']>(
  sections: Any[],
  kind: K,
  n = 0,
): Extract<Any, { kind: K }> {
  const found = sections.filter((s): s is Extract<Any, { kind: K }> => s.kind === kind);
  const section = found[n];
  if (!section) throw new Error(`case replica: no ${kind} section at ${n}`);
  return section;
}

/**
 * The section with this English heading. Sections are addressed by heading
 * because that is what the reader sees, and a heading that moves is a mistake
 * worth failing the build over rather than silently reordering.
 */
export function headed<K extends Any['kind']>(
  sections: Any[],
  kind: K,
  en: string,
): Extract<Any, { kind: K }> {
  const section = sections.find((s) => s.kind === kind && 'heading' in s && s.heading?.en === en);
  if (!section) throw new Error(`case replica: missing ${kind} section "${en}"`);
  return section as Extract<Any, { kind: K }>;
}

/**
 * The pill's entries: one per chapter, in reading order, pointing at the
 * first section of that chapter. The adapter gives that section the chapter's
 * own id.
 */
export function chaptersOf(
  sections: Section[],
  labels: Record<string, L>,
  locale: Locale,
): Chapter[] {
  const seen = new Set<string>();
  const chapters: Chapter[] = [];
  for (const section of sections) {
    if (seen.has(section.chapter)) continue;
    seen.add(section.chapter);
    const label = labels[section.chapter];
    if (!label) throw new Error(`case replica: no label for chapter "${section.chapter}"`);
    chapters.push({ id: section.id, label: label[locale] });
  }
  return chapters;
}

/** The next project card at the foot of a page. */
export function nextOf(
  project: Project,
  locale: Locale,
): { href: string; label: string; title: string; cta: string } | undefined {
  const neighbours = projectNeighbours(project.slug);
  if (!neighbours) return undefined;
  return {
    href: path(locale, 'work', neighbours.next.slug),
    label: UI.nextProject[locale],
    title: projectTitle(neighbours.next, locale),
    cta: UI.readCase[locale],
  };
}

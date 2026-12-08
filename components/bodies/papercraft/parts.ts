import { sectionId } from '@/components/SectionRenderer';
import type { Locale, Project, Section } from '@/content/types';

type Any = Section;

/** The section of a given kind, by its place among that kind. Fails loudly. */
export function of<K extends Any['kind']>(sections: Any[], kind: K, n = 0): Extract<Any, { kind: K }> {
  const found = sections.filter((s): s is Extract<Any, { kind: K }> => s.kind === kind);
  const section = found[n];
  if (!section) throw new Error(`papercraft body: no ${kind} section at ${n}`);
  return section;
}

/**
 * The prose section with this heading. Sections are addressed by heading
 * because that is what the reader sees, and a heading that moves is a
 * mistake worth failing the build over rather than silently reordering.
 */
export function prose(sections: Any[], en: string): Extract<Any, { kind: 'prose' }> {
  const i = sections.findIndex((s) => 'heading' in s && s.heading?.en === en);
  const section = sections[i];
  if (!section || section.kind !== 'prose') throw new Error(`papercraft body: missing prose "${en}"`);
  return section;
}

/** The id the capsule navigation links to for a section with a heading. */
export function anchorOf(project: Project, en: string): string {
  const sections = project.sections;
  const i = sections.findIndex((s) => 'heading' in s && s.heading?.en === en);
  if (i === -1) throw new Error(`papercraft body: no section headed "${en}"`);
  return sectionId(sections[i], i) ?? '';
}

/**
 * The system diagram's parts as text, for a narrow screen where the diagram's
 * own labels are too small to read. The sentences are the alt text's: a part
 * starts at the sentence that names it, and where the alt opened that
 * sentence with the name, the name becomes the heading and leaves the
 * sentence. Fails loudly if the alt no longer names every part.
 */
export function partsOf(alt: string, names: string[], locale: Locale): { name: string; body: string }[] {
  const sentences = [...new Intl.Segmenter(locale, { granularity: 'sentence' }).segment(alt)].map((s) => s.segment.trim());
  const parts: { name: string; sentences: string[] }[] = [];
  for (const sentence of sentences) {
    const name = names[parts.length];
    if (name !== undefined && sentence.includes(name)) {
      const rest = sentence.startsWith(name) ? sentence.slice(name.length).replace(/^[时]?[：:,，]\s*/, '') : sentence;
      parts.push({ name, sentences: [rest.charAt(0).toUpperCase() + rest.slice(1)] });
    } else if (parts.length > 0) {
      parts[parts.length - 1].sentences.push(sentence);
    }
  }
  if (parts.length !== names.length) {
    throw new Error(`papercraft body: the diagram's alt text names ${parts.length} of ${names.length} parts`);
  }
  const gap = locale === 'zh' ? '' : ' ';
  return parts.map(({ name, sentences: own }) => ({ name, body: own.join(gap) }));
}

/**
 * The order the body renders its sections in, by the English heading. The
 * capsule navigation lists its sections in this order, because an entry that
 * does not follow the page down marks the wrong section as current.
 */
export const SECTION_ORDER = [
  'Structural checks miss answer bugs, so two guards were added',
  'Code settles fixed specs so the teacher settles teaching',
  'Seven draft checks and what each leaves to the teacher',
  'One edit becomes an active rule in six steps',
  'Online drafting and offline distillation meet only at the teacher',
  'Four numbers from logs and offline tests',
  'Prompt rules lift countable compliance, not per-gap judgement',
  'Paired-topic compliance across all eight accepted rules',
  'Set-level constraints fail in prompts and belong in code checks',
  'Two teachers asked for editing control, not accept or refuse',
  'Tool and offline tests are done; classroom trials come next',
  'Open limits and the planned classroom study',
  'Selected references (8 of 61)',
] as const;

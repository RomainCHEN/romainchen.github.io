import type { Section } from '@/content/types';

/** The section the page's plan leaves to this body, by kind. */
export function findSection<K extends Section['kind']>(
  sections: Section[],
  kind: K,
): Extract<Section, { kind: K }> {
  const section = sections.find((s): s is Extract<Section, { kind: K }> => s.kind === kind);
  if (!section) throw new Error(`transcreation body: no ${kind} section`);
  return section;
}

export function proseWith(sections: Section[], headingEn: string): Extract<Section, { kind: 'prose' }> {
  const section = sections.find((s) => s.kind === 'prose' && s.heading?.en === headingEn);
  if (!section || section.kind !== 'prose') {
    throw new Error(`transcreation body: no prose section headed "${headingEn}"`);
  }
  return section;
}

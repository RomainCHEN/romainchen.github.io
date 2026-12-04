/**
 * Which world each project lives in. The world's tokens, its ground, inks,
 * accent and faces, are CSS custom properties declared under
 * `[data-world="…"]` in app/chapters.css and nowhere else, so they apply
 * inside a chapter, a case-study head or a neighbour link and stop at its edge.
 */
export const WORLD_OF: Record<string, string> = {
  papercraft: 'papercraft',
  'grounded-transcreation': 'grounded',
  spokely: 'spokely',
  transcreation: 'transcreation',
  'ielts-coach': 'ielts',
};

export function worldOf(slug: string): string {
  const world = WORLD_OF[slug];
  if (!world) throw new Error(`No world for project "${slug}"`);
  return world;
}

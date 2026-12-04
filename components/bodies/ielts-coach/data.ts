import { IE_BANK, IE_SECTIONS, type BankTopic } from '@/lib/worlds/ielts';

export type Cell = { key: string; topic: BankTopic; mainland: boolean; group: string };

/** The 100 topics of the Sep–Dec 2026 bank, flattened in section order. */
export const CELLS: Cell[] = IE_BANK.sections.flatMap((section) => {
  const meta = IE_SECTIONS.find((s) => s.key === section.key);
  return section.topics.map((topic) => ({
    key: `${section.key}:${topic.id}`,
    topic,
    mainland: meta?.mainland ?? false,
    group: section.key,
  }));
});

export type FilterKey = 'all' | 'part1' | 'part23' | 'new' | 'retained' | 'mainland';

export function matches(cell: Cell, filter: FilterKey): boolean {
  if (filter === 'all') return true;
  if (filter === 'mainland') return cell.mainland;
  if (filter === 'part1') return cell.group.startsWith('part1');
  if (filter === 'part23') return cell.group.startsWith('part23');
  if (filter === 'new') return cell.group.endsWith('_new');
  return cell.group.includes('retained') || cell.group.includes('essential');
}

/** The generic draft the lede describes, and the sentence the session wrote. */
export const MOMENTS: { key: 'open' | 'discover' | 'answer' | 'revise'; file: string }[] = [
  { key: 'open', file: 'progress.json' },
  { key: 'discover', file: 'topic_form_server.py' },
  { key: 'answer', file: 'ielts_answers.html' },
  { key: 'revise', file: 'ielts_answers.html' },
];

/** The files behind the three architectural choices, in the order the prose states them. */
export const CHOICE_FILES = [
  'references/anti-ai-tells.md',
  'scripts/state_manager.py',
  'scripts/vision_proxy.py',
] as const;


import type { Locale } from '@/content/types';

/**
 * Interface text the IELTS Coach body adds. Prose on the page comes from
 * content/projects/ielts-coach.ts unchanged; only labels for controls live here.
 */
export const S = {
  generic: { en: 'A generic draft', zh: '通用范文' },
  own: { en: 'The learner’s own memory', zh: '学习者本人的经历' },
  interview: { en: 'Interview first', zh: '先访谈' },
  filters: { en: 'Filter the bank', zh: '筛选题库' },
  all: { en: 'All 100', zh: '全部 100' },
  part1: { en: 'Part 1', zh: 'Part 1' },
  part23: { en: 'Part 2 & 3', zh: 'Part 2 & 3' },
  fresh: { en: 'New this season', zh: '本季新题' },
  retained: { en: 'Carried over', zh: '沿用上季' },
  mainland: { en: 'Mainland 88', zh: '内地适用 88' },
  mainlandMark: { en: 'applies to mainland candidates', zh: '适用内地考生' },
  outsideMark: { en: 'outside the mainland', zh: '非内地' },
} as const satisfies Record<string, { en: unknown; zh: unknown }>;

export type FilterKey = 'all' | 'part1' | 'part23' | 'new' | 'retained' | 'mainland';

export const FILTERS: { key: FilterKey; label: Record<Locale, string> }[] = [
  { key: 'all', label: S.all },
  { key: 'part1', label: S.part1 },
  { key: 'part23', label: S.part23 },
  { key: 'new', label: S.fresh },
  { key: 'retained', label: S.retained },
  { key: 'mainland', label: S.mainland },
];

import type { Locale, Section } from '@/content/types';

/**
 * The corpus sheet's nine rows, read off
 * public/work/transcreation/corpus-dataset-full.webp (5200 × 3677), cell for
 * cell, in sheet order. The table's ruling puts its first row at y 430 and
 * its foot at 3098, so its nine rows are of equal height.
 */
export interface LedgerRow {
  n: number;
  year: string;
  source: string;
  released: string;
  deepseek: string;
  gemini: string;
}

export const SHEET_ROWS: LedgerRow[] = [
  { n: 1, year: '1971', source: '侠女', released: 'A Touch of Zen', deepseek: 'The Chivalrous Woman', gemini: 'The Swordswoman' },
  { n: 2, year: '1973', source: '龙争虎斗', released: 'Enter the Dragon', deepseek: 'The Dragon Fights the Tiger', gemini: 'Dragon’s Fight, Tiger’s Struggle' },
  { n: 3, year: '1982', source: '少林寺', released: 'Shaolin Temple', deepseek: 'The Shaolin Temple', gemini: 'Shaolin Temple' },
  { n: 4, year: '1985', source: '警察故事', released: 'Police Story', deepseek: 'Police Story', gemini: 'Police Story' },
  { n: 5, year: '1988', source: '红高粱', released: 'Red Sorghum', deepseek: 'Red Sorghum', gemini: 'Red Sorghum' },
  { n: 6, year: '1989', source: '悲情城市', released: 'A City of Sadness', deepseek: 'The Sorrowful City', gemini: 'City of Sadness' },
  { n: 7, year: '1991', source: '黄飞鸿之壮志凌云', released: 'Once Upon a Time in China', deepseek: 'Wong Fei-hung’s Soaring Ambition', gemini: 'Wong Fei-hung: Soaring Ambition' },
  { n: 8, year: '1991', source: '大红灯笼高高挂', released: 'Raise the Red Lantern', deepseek: 'The Big Red Lanterns Hang High', gemini: 'Raise the Great Red Lantern High' },
  { n: 9, year: '1992', source: '辣手神探', released: 'Hard Boiled', deepseek: 'The Tough Detective', gemini: 'The Ruthless Detective' },
];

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

export function loc(locale: Locale, en: string, zh: string): string {
  return locale === 'zh' ? zh : en;
}

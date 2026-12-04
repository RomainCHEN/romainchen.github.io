import type { L, Locale } from '@/content/types';

/**
 * The corpus study's stage data.
 *
 * The sheet is the study's real Chinese-to-English corpus sheet, page 1
 * (public/work/transcreation/corpus-dataset-full.webp, 5200 × 3677). The rows
 * below are read off that image, cell for cell, so the text the stage sets
 * over a row is the text in it. Titles are the artefact and are not
 * translated.
 */
export const SHEET = { src: '/work/transcreation/corpus-dataset-full.webp', w: 5200, h: 3677 } as const;

/**
 * The table's frame on the sheet, in image pixels: its outer edges, the
 * left edge of the 中文原名 column and the right edge of the 英文官方译名
 * column (measured from the ruling). Its nine rows are of equal height.
 */
export const TABLE = { left: 113, top: 336, right: 5001, bottom: 3098, source: 586, released: 1973 } as const;

/** The header row's foot, where row 1 starts. */
const FIRST = 430;
const ROW_H = (TABLE.bottom - FIRST) / 9;

export interface Row {
  /** 序号 on the sheet. */
  n: number;
  year: string;
  source: string;
  released: string;
  deepseek: string;
  gemini: string;
}

/** The sheet's nine rows, in sheet order. */
export const ROWS: Row[] = [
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

/** The row the chapter stage pushes in on: row 7. */
export const FEATURED = ROWS[6];

export function rowTop(row: Row): number {
  return FIRST + (row.n - 1) * ROW_H;
}

export function rowBottom(row: Row): number {
  return rowTop(row) + ROW_H;
}

/** The span a scan line crosses, top of row 1 to foot of row 9. */
export const SCAN = { from: FIRST, to: TABLE.bottom } as const;

/** The row under a point on the sheet. */
export function rowAt(y: number): Row {
  const i = Math.floor((y - FIRST) / ROW_H);
  return ROWS[Math.min(ROWS.length - 1, Math.max(0, i))];
}

/** A view of the sheet: a rectangle in image pixels, at the table's aspect. */
export interface View {
  x: number;
  y: number;
  w: number;
}

const ASPECT = (TABLE.right - TABLE.left) / (TABLE.bottom - TABLE.top);

/** The whole table. */
export const WHOLE: View = { x: TABLE.left, y: TABLE.top, w: TABLE.right - TABLE.left };

export function viewHeight(view: View): number {
  return view.w / ASPECT;
}

/**
 * Pushed in from the source-title column to the release-title column, with
 * the point `y` at `at` of the view's height, held inside the table. The
 * poster thumbnails on the right stay outside the view, at their own size.
 */
export function pushedIn(y: number, at: number): View {
  const w = TABLE.released - TABLE.source;
  const h = w / ASPECT;
  const top = Math.min(Math.max(y - h * at, TABLE.top), TABLE.bottom - h);
  return { x: TABLE.source, y: top, w };
}

export const COPY = {
  label: {
    en: 'The study’s Chinese-to-English corpus sheet, page 1. The view pushes in on row 7, the 1991 film 黄飞鸿之壮志凌云 with its three renderings set over the row. The official release title is Once Upon a Time in China, DeepSeek R1 gives Wong Fei-hung’s Soaring Ambition, and Gemini 2.5 Pro gives Wong Fei-hung: Soaring Ambition.',
    zh: '这项研究的汉译英语料表第一页。画面推近到第 7 行《黄飞鸿之壮志凌云》（1991），在这一行上叠出三种译法：官方译名 Once Upon a Time in China，DeepSeek R1 的 Wong Fei-hung’s Soaring Ambition，以及 Gemini 2.5 Pro 的 Wong Fei-hung: Soaring Ambition。',
  },
  group: {
    en: 'The corpus sheet, page 1, read row by row as the page scrolls, with each row’s official title and the renderings from DeepSeek R1 and Gemini 2.5 Pro',
    zh: '语料表第一页，随页面滚动逐行扫过，每一行列出官方译名和 DeepSeek R1、Gemini 2.5 Pro 的译法',
  },
  sheet: { en: 'Corpus sheet · Chinese to English · page 1', zh: '语料表 · 汉译英 · 第 1 页' },
  row: { en: 'Row', zh: '第' },
  rowSuffix: { en: '', zh: '行' },
  of: { en: 'of', zh: '/' },
  official: { en: 'Official release', zh: '官方译名' },
  deepseek: { en: 'DeepSeek R1', zh: 'DeepSeek R1' },
  gemini: { en: 'Gemini 2.5 Pro', zh: 'Gemini 2.5 Pro' },
  scroll: { en: 'Scroll to read the sheet row by row', zh: '向下滚动，逐行查看语料表' },
} satisfies Record<string, L>;

export function rowName(row: Row, locale: Locale): string {
  return locale === 'zh' ? `${COPY.row.zh} ${row.n} ${COPY.rowSuffix.zh}` : `${COPY.row.en} ${row.n}`;
}

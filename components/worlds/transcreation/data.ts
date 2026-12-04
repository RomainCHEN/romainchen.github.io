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
 * left edge of the 中文原名 column, the right edge of the 影片类型 column
 * (where the scan stops) and the right edge of the 英文官方译名 column
 * (where the chapter's push-in stops). Measured from the ruling; its nine
 * rows are of equal height.
 */
export const TABLE = { left: 112, top: 335, right: 5003, bottom: 3100, source: 585, genre: 1283, released: 1973 } as const;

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

export interface Market {
  /** The English-to-Chinese sheet's 序号. */
  n: number;
  year: string;
  source: string;
  mainland: string;
  hongKong: string;
  taiwan: string;
  gemini: string;
  deepseek: string;
}

/**
 * The study's other sheet, English to Chinese (Dataset2_E-C, 50 films;
 * columns 序号, 上映年份, 英文原名, 大陆译名, 香港译名, 台湾译名, Gemini 2.5
 * Pro, DeepSeek). Four films whose three market titles diverge, and The Lion
 * King, the same in all three, as the control. Hong Kong and Taiwan titles
 * keep the sheet's traditional characters.
 */
export const MARKETS: Market[] = [
  {
    n: 9, year: '1999', source: 'The Matrix',
    mainland: '黑客帝国', hongKong: '22世紀殺人網絡', taiwan: '駭客任務',
    gemini: '矩阵', deepseek: '黑客帝国',
  },
  {
    n: 19, year: '2010', source: 'Inception',
    mainland: '盗梦空间', hongKong: '潛行兇間', taiwan: '全面啟動',
    gemini: '始源', deepseek: '盗梦空间',
  },
  {
    n: 38, year: '2017', source: 'La La Land',
    mainland: '爱乐之城', hongKong: '星聲夢裡人', taiwan: '樂來越愛你',
    gemini: '幻乐之城', deepseek: '梦幻乐章',
  },
  {
    n: 6, year: '1996', source: 'Mission: Impossible',
    mainland: '碟中谍', hongKong: '職業特工隊', taiwan: '不可能的任務',
    gemini: '不可能的任务', deepseek: '不可能的任务',
  },
  {
    n: 4, year: '1995', source: 'The Lion King',
    mainland: '狮子王', hongKong: '獅子王', taiwan: '獅子王',
    gemini: '狮王', deepseek: '狮子王',
  },
];

export function rowTop(row: Row): number {
  return FIRST + (row.n - 1) * ROW_H;
}

export function rowBottom(row: Row): number {
  return rowTop(row) + ROW_H;
}

/** The span the scan line crosses: top of row 1 to foot of row 9. */
export const SCAN = { from: FIRST, to: TABLE.bottom - 4 } as const;

/** The row under a point on the sheet. */
export function rowAt(y: number): Row {
  const i = Math.floor((y - FIRST) / ROW_H);
  return ROWS[Math.min(ROWS.length - 1, Math.max(0, i))];
}

/**
 * A view of the sheet: a rectangle in image pixels, at the table's aspect,
 * so the frame keeps one height whatever the view is doing.
 */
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
 * Pushed in from the source-title column to the end of the release-title
 * column, with the point `y` at `at` of the view's height, held inside the
 * table. The poster thumbnails on the right stay outside the view, at their
 * own size.
 */
export function pushedIn(y: number, at: number): View {
  const w = TABLE.released - TABLE.source;
  return clampView(TABLE.source, y, w, at);
}

/**
 * The scan's view: the source-title and genre columns, the point `y` at
 * `at` of the frame's height. Along the scan the line stays at `at`; at the
 * table's ends the view holds instead and the line moves within it.
 */
export function scanView(y: number, at: number): View {
  return clampView(TABLE.source, y, TABLE.genre - TABLE.source, at);
}

function clampView(x: number, y: number, w: number, at: number): View {
  const h = w / ASPECT;
  const top = Math.min(Math.max(y - h * at, TABLE.top), TABLE.bottom - h);
  return { x, y: top, w };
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

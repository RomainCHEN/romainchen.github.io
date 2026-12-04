import type { L, Locale, Project } from '@/content/types';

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
 * column (measured from the ruling).
 */
export const TABLE = { left: 113, top: 336, right: 5001, bottom: 3098, source: 586, released: 1973 } as const;

export interface Row {
  /** 序号 on the sheet. */
  n: number;
  year: string;
  source: string;
  released: string;
  deepseek: string;
  gemini: string;
  /** Top and bottom of the row on the sheet, in image pixels. */
  top: number;
  bottom: number;
}

export const ROWS: Row[] = [
  {
    n: 7,
    year: '1991',
    source: '黄飞鸿之壮志凌云',
    released: 'Once Upon a Time in China',
    deepseek: 'Wong Fei-hung’s Soaring Ambition',
    gemini: 'Wong Fei-hung: Soaring Ambition',
    top: 2209,
    bottom: 2505,
  },
  {
    n: 1,
    year: '1971',
    source: '侠女',
    released: 'A Touch of Zen',
    deepseek: 'The Chivalrous Woman',
    gemini: 'The Swordswoman',
    top: 430,
    bottom: 726,
  },
  {
    n: 8,
    year: '1991',
    source: '大红灯笼高高挂',
    released: 'Raise the Red Lantern',
    deepseek: 'The Big Red Lanterns Hang High',
    gemini: 'Raise the Great Red Lantern High',
    top: 2505,
    bottom: 2802,
  },
];

/** A view of the sheet: a rectangle in image pixels, at the table's aspect. */
export interface View {
  x: number;
  y: number;
  w: number;
}

const ASPECT = (TABLE.right - TABLE.left) / (TABLE.bottom - TABLE.top);

/** The whole table. */
export const WHOLE: View = { x: TABLE.left, y: TABLE.top, w: TABLE.right - TABLE.left };

/**
 * Pushed in on a row: from the source-title column to the release-title
 * column, the row in the upper part of the view (the card covers the lower
 * part), held inside the table. The poster thumbnails on the right stay
 * outside the view, at their own size.
 */
export function rowView(row: Row): View {
  const w = TABLE.released - TABLE.source;
  const h = w / ASPECT;
  const mid = (row.top + row.bottom) / 2;
  const y = Math.min(Math.max(mid - h * 0.27, TABLE.top), TABLE.bottom - h);
  return { x: TABLE.source, y, w };
}

export function viewHeight(view: View): number {
  return view.w / ASPECT;
}

/** The four schema operations, from the case study's own `schemas` section, in load order. */
export interface LadderCase {
  operation: L;
  load: 1 | 2 | 3 | 4;
  source: string;
  human: string;
  machine: string;
}

export function ladder(project: Project): LadderCase[] {
  const section = project.sections.find((s) => s.kind === 'schemas');
  if (!section || section.kind !== 'schemas') throw new Error(`${project.slug} has no schemas section`);
  return [...section.cases].sort((a, b) => a.load - b.load);
}

export const COPY = {
  label: {
    en: 'The study’s Chinese-to-English corpus sheet, page 1. The view pushes in on row 7, the 1991 film 黄飞鸿之壮志凌云 with its three renderings set over the row. The official release title is Once Upon a Time in China, DeepSeek R1 gives Wong Fei-hung’s Soaring Ambition, and Gemini 2.5 Pro gives Wong Fei-hung: Soaring Ambition.',
    zh: '这项研究的汉译英语料表第一页。画面推近到第 7 行《黄飞鸿之壮志凌云》（1991），在这一行上叠出三种译法：官方译名 Once Upon a Time in China，DeepSeek R1 的 Wong Fei-hung’s Soaring Ambition，以及 Gemini 2.5 Pro 的 Wong Fei-hung: Soaring Ambition。',
  },
  group: {
    en: 'Rows of the corpus sheet with their three renderings, and the four schema operations by cognitive load',
    zh: '语料表中的几行及其三种译法，以及按认知负荷排列的四种图式操作',
  },
  sheet: { en: 'Corpus sheet · Chinese to English · page 1', zh: '语料表 · 汉译英 · 第 1 页' },
  row: { en: 'Row', zh: '第' },
  rowSuffix: { en: '', zh: '行' },
  chooseRow: { en: 'Choose a row', zh: '选择一行' },
  official: { en: 'Official release', zh: '官方译名' },
  deepseek: { en: 'DeepSeek R1', zh: 'DeepSeek R1' },
  gemini: { en: 'Gemini 2.5 Pro', zh: 'Gemini 2.5 Pro' },
  ladder: { en: 'Four operations on a cultural schema, by cognitive load', zh: '对文化图式的四种操作，按认知负荷排列' },
  chooseOperation: { en: 'Choose an operation', zh: '选择图式操作' },
  load: { en: 'Load', zh: '负荷' },
  literal: { en: 'literal or default rendering', zh: '直译或模型默认输出' },
  struck: { en: 'struck out', zh: '已划掉' },
  same: { en: 'the same either way', zh: '人和模型译法相同' },
} satisfies Record<string, L>;

export function rowName(row: Row, locale: Locale): string {
  return locale === 'zh' ? `${COPY.row.zh} ${row.n} ${COPY.rowSuffix.zh}` : `${COPY.row.en} ${row.n}`;
}

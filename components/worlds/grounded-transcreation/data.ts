import type { L } from '@/content/types';

/**
 * Grounded Transcreation's stage data.
 *
 * The three titles are the ones the case study names (content/projects/
 * grounded-transcreation.ts, the lede): one film, one series, one
 * micro-drama. Only the film has a literal rendering on record, DeepL's.
 * Titles are the artefact, so they are not translated.
 */
export interface Title {
  medium: L;
  source: string;
  /** DeepL's literal rendering, struck through on the stage. */
  literal?: string;
  released: string;
}

export const TITLES: Title[] = [
  {
    medium: { en: 'Film', zh: '电影' },
    source: '白日焰火',
    literal: 'Fireworks in Broad Daylight',
    released: 'Black Coal, Thin Ice',
  },
  { medium: { en: 'Series', zh: '剧集' }, source: '琅琊榜', released: 'Nirvana in Fire' },
  { medium: { en: 'Micro-drama', zh: '微短剧' }, source: '万里江山入我怀', released: 'Ruling Over All I See' },
];

/**
 * Literal overlap between Chinese film titles and their English release
 * titles, as shares of the screened films.
 *
 * Source: GDUFS_FYP/corpus/pilot/literal_overlap.csv (the `overlap` column,
 * English Wikipedia release titles checked word by word against CC-CEDICT).
 * The column is the share of the English release title's content words
 * traceable to the Chinese title's literal gloss: 1,749 rows at 0 (55.0%),
 * 464 at 1.0 (14.6%, every English content word traceable), the rest in
 * between. Only the shares are used here; the stage names no film from the
 * file.
 */
export const OVERLAP = { none: 0.55, some: 0.304, all: 0.146 } as const;

/** The field: one dot per share of a percent, laid out 30 by 10. */
export const COLS = 30;
export const ROWS = 10;

export type Tier = 'none' | 'some' | 'all';

/**
 * Each dot's tier. The order is a fixed permutation (a multiplicative
 * stride coprime to the dot count), so the tiers are scattered evenly and
 * the server and the client draw the same field.
 */
export function field(): Tier[] {
  const total = COLS * ROWS;
  const none = Math.round(total * OVERLAP.none);
  const all = Math.round(total * OVERLAP.all);
  const tiers: Tier[] = new Array(total);
  for (let rank = 0; rank < total; rank += 1) {
    const at = (rank * 113) % total;
    tiers[at] = rank < none ? 'none' : rank < none + all ? 'all' : 'some';
  }
  return tiers;
}

export const COPY = {
  label: {
    en: 'A title card that turns a Chinese title into its English release title. For the film 白日焰火 the literal rendering Fireworks in Broad Daylight is struck out and Black Coal, Thin Ice takes its place. The series 琅琊榜 becomes Nirvana in Fire, and the micro-drama 万里江山入我怀 becomes Ruling Over All I See. Behind it, a field of dots in which 55% light up: the share of Chinese films whose English release title shares no literal word with the original.',
    zh: '一张片名字幕卡，把中文片名换成英文发行译名。《白日焰火》的直译 Fireworks in Broad Daylight 被划掉，换上 Black Coal, Thin Ice；《琅琊榜》换成 Nirvana in Fire，《万里江山入我怀》换成 Ruling Over All I See。背后是一片点阵，其中 55% 亮起，代表英文发行译名与原名没有一个字面重合的电影所占的比例。',
  },
  group: {
    en: 'Three Chinese titles and their English release titles, over the literal-overlap field',
    zh: '三个中文片名及其英文发行译名，背景是字面重合度点阵',
  },
  choose: { en: 'Choose a title', zh: '选择片名' },
  literal: { en: 'DeepL, literal', zh: 'DeepL 直译' },
  struck: { en: 'struck out', zh: '已划掉' },
  released: { en: 'Release title', zh: '官方译名' },
  tiers: {
    none: { en: 'no word shared', zh: '无共同词' },
    some: { en: 'some words shared', zh: '部分共同词' },
    all: { en: 'all words shared', zh: '全部共同词' },
  },
} satisfies Record<string, L | Record<Tier, L>>;

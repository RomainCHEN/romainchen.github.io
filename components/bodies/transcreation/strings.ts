import type { L } from '@/content/types';

/**
 * Interface words the transcreation case body adds. Every sentence of the
 * study itself comes from content/projects/transcreation.ts unchanged; these
 * are only labels and the one provenance line under the market table.
 */
export const STRINGS = {
  /** Overlap: the metric's view of one title. */
  overlapHead: { en: 'Overlap with the literal reference', zh: '与字面参考的重合度' },
  reference: { en: 'Reference', zh: '参考译文' },
  literalOutput: { en: 'Literal output', zh: '直译输出' },
  humanRendering: { en: 'Human rendering', zh: '人工译名' },
  charsShared: { en: 'characters shared', zh: '个字重合' },
  metricKicker: { en: 'What an overlap metric sees', zh: '重叠度指标看到的' },
  humanKicker: { en: 'What the translator heard', zh: '译者听见的' },

  /** The three tiers. */
  tier: { en: 'Tier', zh: '第' },
  tierSuffix: { en: '', zh: '层' },
  strategy: { en: 'Strategy', zh: '策略' },
  cognition: { en: 'Cognitive operation', zh: '认知操作' },
  schema: { en: 'Cultural schema', zh: '文化图式' },

  /** The load ladder. */
  ladder: { en: 'Four schema operations by cognitive load', zh: '四类图式操作，按认知负荷排列' },
  load: { en: 'Load', zh: '负荷' },
  human: { en: 'Human', zh: '人工' },
  literal: { en: 'Literal or model default', zh: '直译或模型默认' },
  same: { en: 'Same either way', zh: '人机译法相同' },

  /** The coding manual, as a deck. */
  previous: { en: 'Previous card', zh: '上一张' },
  next: { en: 'Next card', zh: '下一张' },
  of: { en: 'of', zh: '/' },
  pickCard: { en: 'Choose a card', zh: '选择一张卡片' },

  /** The course poster. */
  openPoster: { en: 'Open the full poster', zh: '查看海报全图' },
  close: { en: 'Close', zh: '关闭' },

  /** One title, three markets. */
  marketsTitle: { en: 'One title, three markets, and what the models do with it', zh: '一部片名，三地译法，模型跟到哪一步' },
  source: { en: 'English title', zh: '英文原名' },
  mainland: { en: 'Mainland', zh: '大陆' },
  hongKong: { en: 'Hong Kong', zh: '香港' },
  taiwan: { en: 'Taiwan', zh: '台湾' },
  marketsCaption: {
    en: 'From the study’s English-to-Chinese corpus sheet: rows 4, 6, 9, 19 and 38 of 50, titles as the sheet gives them.',
    zh: '出自研究的英译汉语料表，共 50 部影片，此处为第 4、6、9、19、38 行，译名照录原表。',
  },
} satisfies Record<string, L>;

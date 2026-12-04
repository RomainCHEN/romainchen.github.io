import type { L } from '@/content/types';

/**
 * Interface words the transcreation case body adds. Every sentence of the
 * study itself comes from content/projects/transcreation.ts unchanged; these
 * are only the labels on the controls.
 */
export const STRINGS = {
  /** The scan: which row the line is on. */
  row: { en: 'Row', zh: '第' },
  rowSuffix: { en: '', zh: '行' },
  official: { en: 'Official release', zh: '官方译名' },
  deepseek: { en: 'DeepSeek R1', zh: 'DeepSeek R1' },
  gemini: { en: 'Gemini 2.5 Pro', zh: 'Gemini 2.5 Pro' },

  /** The overlap panel. */
  metric: { en: 'Overlap score', zh: '重合度评分' },
  low: { en: 'Low', zh: '低' },
  human: { en: 'Human rendering', zh: '人工译名' },
  literal: { en: 'Literal reference', zh: '字面参考' },

  /** The three tiers. */
  tier: { en: 'Tier', zh: '第' },
  tierSuffix: { en: '', zh: '层' },
  openTier: { en: 'Open a tier', zh: '展开一层' },

  /** The load ladder. */
  load: { en: 'Load', zh: '负荷' },
  humanTitle: { en: 'Human', zh: '人工' },
  literalTitle: { en: 'Literal', zh: '直译' },

  /** One title, three markets. */
  source: { en: 'Source title', zh: '原名' },

  /** The coding manual, as a deck. */
  card: { en: 'Card', zh: '第' },
  cardSuffix: { en: '', zh: '张' },
  of: { en: 'of', zh: '/' },
  previous: { en: 'Previous card', zh: '上一张' },
  next: { en: 'Next card', zh: '下一张' },

  /** The course poster. */
  poster: { en: 'Open the poster at full size', zh: '查看海报全图' },
  close: { en: 'Close', zh: '关闭' },
} satisfies Record<string, L>;

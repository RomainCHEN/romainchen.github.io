import type { L } from '@/content/types';

/**
 * Interface text for this page's body: the labels a component needs to be
 * operable. The prose is the project's own text, rendered verbatim.
 */
export const STRINGS = {
  well: {
    aria: {
      en: 'The title 白日焰火 is pulled toward the literal rendering Fireworks in Broad Daylight, then released to the official title Black Coal, Thin Ice.',
      zh: '片名《白日焰火》先被拉向直译 Fireworks in Broad Daylight，随后回到官方译名 Black Coal, Thin Ice。',
    },
    literal: { en: 'Literal default', zh: '字面默认译名' },
    released: { en: 'Official title', zh: '官方译名' },
  },
  field: {
    aria: {
      en: 'Three fields of dots, one each for films, series and micro-dramas, coloured by how much literal wording the English title keeps: 55.0 percent none, 30.4 percent some, 14.6 percent every word.',
      zh: '三块点阵，分别对应电影、剧集与微短剧，按英文译名保留多少字面着色：55.0% 零重合、30.4% 部分重合、14.6% 完全重合。',
    },
    none: { en: 'No word in common', zh: '零重合' },
    some: { en: 'Some words', zh: '部分重合' },
    all: { en: 'Every word', zh: '完全重合' },
  },
  probe: {
    films: { en: 'Famous films', zh: '知名电影' },
    releases: { en: '2025 releases', zh: '2025 新作' },
    micros: { en: 'Micro-dramas', zh: '微短剧' },
    recalled: { en: 'recalled', zh: '召回' },
  },
  harness: {
    aria: {
      en: 'The four modules of the harness. Open one to see which step of the study loses its basis.',
      zh: '框架的四个模块。展开一个，看研究的哪一步失去依据。',
    },
    lost: { en: 'Without it', zh: '拆掉之后' },
  },
  timeline: {
    aria: {
      en: 'From the proposal in October 2026 to the defence in April 2027.',
      zh: '从 2026 年 10 月开题到 2027 年 4 月答辩。',
    },
  },
} satisfies Record<string, Record<string, L>>;

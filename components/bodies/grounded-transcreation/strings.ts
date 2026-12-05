import type { L } from '@/content/types';

/**
 * Interface text for this page's body: labels a component needs to be read
 * or operated. The prose is the project's own text, rendered verbatim.
 */
export const STRINGS = {
  well: {
    aria: {
      en: 'The title 白日焰火 falls toward the literal rendering Fireworks in Broad Daylight, monitoring flags the mismatch, and it climbs out to the release title Black Coal, Thin Ice.',
      zh: '片名《白日焰火》先落向直译 Fireworks in Broad Daylight，监控发觉不对，它再爬出来，落到官方译名 Black Coal, Thin Ice。',
    },
    literal: { en: 'DeepL, literal', zh: 'DeepL 直译' },
  },
  field: {
    aria: {
      en: 'Literal overlap between Chinese titles and their English Wikipedia titles: the share of the English release title’s content words traceable to the Chinese title’s literal gloss, one dot per half percent. Films: 55.0% no word shared, 30.4% some words shared, 14.6% all words shared. Series: 55.5%, 32.2%, 12.3%. Micro-dramas: not yet screened.',
      zh: '中文片名与英文维基译名的字面重合度：英文发行名中可追溯到中文片名直译释义的实词比例，每个点代表 0.5%。电影无共同词 55.0%，部分共同词 30.4%，全部共同词 14.6%；剧集依次为 55.5%、32.2%、12.3%；微短剧尚未初筛。',
    },
    films: { en: 'Films', zh: '电影' },
    series: { en: 'Series', zh: '剧集' },
    micro: { en: 'Micro-dramas', zh: '微短剧' },
    none: { en: 'No word shared', zh: '无共同词' },
    some: { en: 'Some words shared', zh: '部分共同词' },
    all: { en: 'All words shared', zh: '全部共同词' },
    unscreened: { en: 'Not yet screened', zh: '尚未初筛' },
  },
  probe: {
    films: { en: 'Famous films', zh: '知名电影' },
    releases: { en: '2025 releases', zh: '2025 新作' },
    micros: { en: 'Micro-dramas', zh: '微短剧' },
    recalled: { en: 'recalled', zh: '召回' },
  },
  harness: {
    input: { en: 'Text-free poster · synopsis', zh: '去字海报 · 简介' },
    output: { en: 'Candidate title', zh: '候选译名' },
    full: { en: 'Full harness', zh: '完整框架' },
    hint: { en: 'Remove a module to see which habit goes with it.', zh: '拆掉一个模块，看看候选译名少了哪项依据。' },
    remove: { en: 'Remove', zh: '拆掉' },
    restore: { en: 'Put back', zh: '装回' },
    kept: { en: 'Always kept', zh: '始终保留' },
    lost: { en: 'Basis lost', zh: '失去的依据' },
  },
  timeline: {
    aria: {
      en: 'From October 2026 to the defence in April 2027.',
      zh: '从 2026 年 10 月到 2027 年 4 月答辩。',
    },
    approved: { en: 'Proposal approved', zh: '开题通过' },
    defence: { en: 'Defence', zh: '答辩' },
    months: {
      en: 'Oct Nov Dec Jan Feb Mar Apr',
      zh: '10 月 11 月 12 月 1 月 2 月 3 月 4 月',
    },
  },
} satisfies Record<string, Record<string, L | Record<string, L>>>;

/** Month labels, October 2026 to April 2027. */
export function months(locale: 'en' | 'zh'): string[] {
  const raw = STRINGS.timeline.months[locale];
  return locale === 'zh' ? raw.match(/\d+ 月/g) ?? [] : raw.split(' ');
}

import type { Project } from '../types';

/**
 * The GDUFS B.A. thesis proposal in Translation Studies (2026–2027).
 *
 * Official English title: Grounded Transcreation of Chinese Audiovisual
 * Titles: Corpus Evidence, Multimodal Co-text and an LLM Harness.
 *
 * Evidence discipline: approved proposal stage (November 2026). Only the
 * preliminary corpus screening and LLM memorisation probes have run; coding,
 * harness ablations, reader evaluation and web prototype are planned.
 */
export const groundedTranscreation: Project = {
  slug: 'grounded-transcreation',
  index: '02',
  title: 'Grounded Transcreation of Chinese Audiovisual Titles',
  subtitle: {
    en: 'Corpus Evidence, Multimodal Co-text and an LLM Harness',
    zh: '有据可依的影视剧片名译创：基于官方译名语料与多模态伴随文本的大模型约束框架研究',
  },
  blurb: {
    en: 'My GDUFS B.A. thesis proposal on Chinese-to-English title transcreation across films, series and micro-dramas. It tests whether precedent retrieval, corpus rules and a synopsis self-check improve an unchanged LLM on works it cannot recall.',
    zh: '我在广外的翻译学本科毕设开题方案，研究电影、剧集与微短剧的中译英片名。保持底层模型不变，检验先例检索与简介自检等约束模块能否帮它在未知新作上做好译创。',
  },
  period: {
    en: 'Oct 2026 to Apr 2027 · Thesis proposal',
    zh: '2026 年 10 月至 2027 年 4 月 · 毕设开题',
  },
  role: {
    en: 'Sole author, B.A. thesis in Translation Studies at GDUFS (supervised by Prof. Chen Lang)',
    zh: '独立作者，广东外语外贸大学翻译学本科毕业论文（指导教师为陈朗教授）',
  },
  discipline: {
    en: 'Multimodal translation · Cognitive translation studies · LLM harness',
    zh: '多模态翻译 · 认知翻译学 · 大模型约束框架',
  },
  tags: [
    { en: 'B.A. thesis proposal', zh: '本科毕设开题' },
    { en: 'Multimodal co-text', zh: '多模态伴随文本' },
    { en: 'LLM harness', zh: '大模型约束框架' },
    { en: 'Monitor model', zh: '监控模型' },
    { en: 'Best–Worst Scaling', zh: '最佳与最差量表' },
  ],
  hero: {
    src: '/work/grounded-transcreation/cover.webp',
    w: 2400,
    h: 920,
    after: 'Zero-recall micro-dramas separate real translation from training memory',
    thumb: { src: '/work/grounded-transcreation/cover-thumb.webp', w: 1248, h: 936 },
    alt: {
      en: 'Architecture of the Grounded Transcreation thesis across three linked studies: a three-layer released title corpus (3,240 films, 1,464 series, and micro-dramas with 0 of 30 recalled in memorisation probes), a four-step ablatable LLM harness with an explicit synopsis self-check, and a Best–Worst Scaling reader evaluation.',
      zh: 'Grounded Transcreation 毕业论文三项递进研究架构图：左侧三层已发行片名语料（含 3,240 部电影、1,464 部剧集与 30 部零召回微短剧），中间四步可消融大模型 harness，右侧受众盲评与创作者原型。',
    },
  },
  links: [],
  chapter: {
    figure: '~55%',
    fact: {
      en: 'of 3,240 films and 1,464 series on English Wikipedia share zero literal content words with their Chinese title',
      zh: '的英文维基中译英片名与原名零实词重合（初筛 3,240 部电影与 1,464 部剧集）',
    },
  },
  facts: [
    {
      label: { en: 'Three-layer corpus', zh: '三层语料规模' },
      value: {
        en: '3,240 films, 1,464 series (~55% zero literal overlap), plus DramaBox micro-dramas',
        zh: '3,240 部电影、1,464 部剧集（约 55% 零字面重合）及 DramaBox 微短剧',
      },
    },
    {
      label: { en: 'Memorisation control', zh: '模型记忆控制' },
      value: {
        en: '8 / 8 famous films & 5 / 12 2025 releases recalled; 0 / 30 micro-dramas',
        zh: '8 / 8 知名电影、5 / 12 2025 新作被背出；30 部微短剧零召回',
      },
    },
    {
      label: { en: 'Harness comparison', zh: '框架评测维度' },
      value: {
        en: 'DeepL, 3 direct-prompt co-text levels, full harness, single-step and no-poster ablations',
        zh: '对比 DeepL、三档直接提示，以及完整框架、单模块与去海报消融',
      },
    },
    {
      label: { en: 'Status', zh: '当前阶段' },
      value: {
        en: 'Proposal approved Nov 2026; stratified coding and experiments next',
        zh: '开题报告 2026 年 11 月获审定，接下来推进编码与实验',
      },
    },
  ],
  featured: true,
  sections: [
    {
      kind: 'lede',
      body: {
        en: [
          'Official English titles routinely leave literal wording behind. The film 白日焰火 became *Black Coal, Thin Ice*, the series 琅琊榜 became *Nirvana in Fire*, and the micro-drama 万里江山入我怀 became *Ruling Over All I See*.',
          'DeepL clings to literal defaults (*Fireworks in Broad Daylight*), while frontier LLMs recite famous titles from memory. This thesis wraps an unchanged model in an ablatable harness.',
        ],
        zh: [
          '官方英文片名常跳出字面：《白日焰火》译作 *Black Coal, Thin Ice*，《琅琊榜》译作 *Nirvana in Fire*。',
          'DeepL 容易困在直译，前沿模型碰到知名片又直接背答案。这篇毕设把规律做成可消融的模型约束框架（harness）。',
        ],
      },
    },
    {
      kind: 'prose',
      heading: {
        en: 'Zero-recall micro-dramas separate real translation from training memory',
        zh: '零召回微短剧把真翻译和背答案分开',
      },
      body: {
        en: [
          'Moving from our 2025 schema study and PaperCraft’s harness design to title intervention required blocking memorisation first.',
          'In two-level title and plot probes, `deepseek-flash` recalled 8 of 8 famous films and 5 of 12 2025 releases. Neither `deepseek-flash` nor `claude-opus-5.5` recognised any of 30 randomly sampled micro-dramas, making unseen works a clean test bed.',
        ],
        zh: [
          '这项选题承接了 2025 年的三人图式研究和 PaperCraft 的框架思路。要检验干预效果，先得排除模型背出旧答案。',
          '两级探测中，`deepseek-flash` 背出了全部 8 部知名电影和 12 部 2025 新作中的 5 部，但两个模型对随机抽出的 30 部微短剧均为零召回，适合作为干净测试集。',
        ],
      },
    },
    {
      kind: 'prose',
      heading: {
        en: 'Three release layers ground rules across films, series and micro-dramas',
        zh: '三层已发行语料覆盖电影、剧集与微短剧',
      },
      body: {
        en: [
          'Real titles travel with posters and synopses (Adami & Ramos Pinto, 2020) and weigh title functions differently by medium (Genette, 1997; Kaindl, 2020).',
          'After screening 3,240 films and 1,464 series on English Wikipedia (~55% zero literal overlap via CC-CEDICT), Study 1 builds a Wikidata, IMDb and micro-drama corpus (platform practice reported separately), validates stratified coding with blind Cohen’s κ, and freezes precedents and rules.',
        ],
        zh: [
          '真实片名总伴随海报与简介出现，不同媒介对标题功能的侧重也不同（Adami & Ramos Pinto, 2020；Kaindl, 2020）。',
          '初筛 3,240 部电影与 1,464 部剧集（约 55% 零实词重合）后，研究一整合三层语料，经盲编测 Cohen’s κ 复核后冻结先例与规则。',
        ],
      },
    },
    {
      kind: 'prose',
      heading: {
        en: 'A four-step monitor harness turns translation theory into ablations',
        zh: '四步监控框架把翻译理论变成可消融实验',
      },
      body: {
        en: [
          'Under gravitational pull (Halverson, 2017) and the monitor model (Tirkkonen-Condit, 2005), translators start from a literal default until monitoring flags a mismatch. Study 2 operationalises that monitor as four ablatable steps on unseen works with text-free posters and synopses.',
          'Cross-family judge `mimo-v2.6-pro` pre-scores candidates in reversed order before manual checks; Study 3 runs blind Best–Worst Scaling with L1 English and Chinese readers beside a web prototype.',
        ],
        zh: [
          '按引力假说和监控模型，译者先想到字面译法，察觉不对才改写。研究二将其写成四步框架，在零记忆新作上配去字海报和简介做消融对比。',
          '结果由异厂模型 `mimo-v2.6-pro` 换序预评并人工抽检；研究三用最佳与最差量表请双语读者盲评，并用同套代码搭出网页原型。',
        ],
      },
    },
    {
      kind: 'table',
      collapsed: false,
      heading: {
        en: 'Each harness step maps to a translation habit and one ablation',
        zh: '四步框架分别对应译者习惯与单项消融',
      },
      head: [
        { en: 'Harness module', zh: 'Harness 模块' },
        { en: 'Translation counterpart', zh: '对应翻译实践' },
        { en: 'Role in Study 2', zh: '研究二实验角色' },
      ],
      rows: [
        [
          { en: '1. Coded precedent retrieval', zh: '1. 检索已编码先例' },
          { en: 'Consulting parallel texts', zh: '查阅平行文本与先例' },
          { en: 'Removed in Ablation 1', zh: '消融 1 中移除' },
        ],
        [
          { en: '2. Three-tier corpus rules', zh: '2. 语料三级规则（可接受 / 需校准 / 禁用）' },
          { en: 'Norms and style guides', zh: '翻译规范与风格指南' },
          { en: 'Removed in Ablation 2', zh: '消融 2 中移除' },
        ],
        [
          { en: '3. Literal-default self-check', zh: '3. 对照简介与类型显式自检' },
          { en: 'Cognitive monitoring (Tirkkonen-Condit, 2005)', zh: '认知监控（Tirkkonen-Condit, 2005）' },
          { en: 'Removed in Ablation 3', zh: '消融 3 中移除' },
        ],
        [
          { en: '4. Structured justification', zh: '4. 可核查的候选理据说明' },
          { en: 'Translator’s note', zh: '译者注' },
          { en: 'Retained; checked against synopsis', zh: '全程保留，对照简介核查' },
        ],
      ],
      caption: {
        en: 'Tested against DeepL, three direct-prompt co-text levels and a no-poster ablation on the same zero-recall works.',
        zh: '在同一批零记忆作品上，同步对照 DeepL、三档直接提示与去海报消融条件。',
      },
    },
    {
      kind: 'evidence',
      heading: { en: 'Proposal approved; coding and experiments start next', zh: '开题已通过，编码与实验即将展开' },
      intro: {
        en: ['Approved in November 2026 for an April 2027 defence; screening and memorisation probes are done, while coding and experiments remain planned.'],
        zh: ['开题于 2026 年 11 月通过，计划 2027 年 4 月答辩；初筛与记忆探测已完成，正式编码与实验待开展。'],
      },
      items: [
        {
          label: {
            en: 'Preliminary corpus screening and LLM memorisation probes',
            zh: '前期语料初筛与大模型记忆探测',
          },
          state: 'piloted',
          detail: {
            en: 'Screened 3,240 films and 1,464 series (~55% zero literal overlap) and confirmed 0 / 30 recall on micro-dramas across `deepseek-flash` and `claude-opus-5.5`.',
            zh: '完成 3,240 部电影与 1,464 部剧集初筛（约 55% 零实词重合），并确认两模型对 30 部微短剧零召回。',
          },
        },
        {
          label: {
            en: 'Thesis proposal, coding scheme and three-study protocol',
            zh: '开题报告、编码方案与三项实验设计',
          },
          state: 'designed',
          detail: {
            en: '51-reference proposal approved by Prof. Chen Lang in November 2026, locking the four-step ablation matrix and Best–Worst Scaling protocol.',
            zh: '含 51 篇文献的开题报告于 2026 年 11 月获陈朗教授审定，锁定消融矩阵与盲评方案。',
          },
        },
        {
          label: {
            en: 'Stratified corpus coding, harness ablations, reader study and prototype',
            zh: '分层语料编码、框架消融、受众盲评与原型',
          },
          state: 'planned',
          detail: {
            en: 'Scheduled for Dec 2026 to Jan 2027: blind Cohen’s κ check, frozen rules, Study 2 ablations, L1 EN/ZH blind evaluation and web prototype.',
            zh: '计划 2026 年 12 月至 2027 年 1 月推进盲编信度检验、冻结规则、消融实验、双语盲评与网页原型。',
          },
        },
      ],
    },
    {
      kind: 'refs',
      heading: { en: 'Selected references (8 of 51)', zh: '核心参考文献（节选 8 / 51）' },
      items: [
        {
          text: 'Adami, E., & Ramos Pinto, S. (2020). Meaning-(re)making in a world of untranslated signs: Towards a research agenda on multimodality, culture, and translation. In M. Boria et al. (Eds.), Translation and multimodality: Beyond words (pp. 71–93). Routledge.',
          href: 'https://doi.org/10.4324/9780429341557-4',
        },
        {
          text: 'Genette, G. (1997). Paratexts: Thresholds of interpretation (J. E. Lewin, Trans.). Cambridge University Press.',
        },
        {
          text: 'Halverson, S. L. (2017). Gravitational pull in translation: Testing a revised model. In G. De Sutter, M.-A. Lefer, & I. Delaere (Eds.), Empirical translation studies (pp. 9–46). De Gruyter Mouton.',
          href: 'https://doi.org/10.1515/9783110459586-002',
        },
        {
          text: 'Kaindl, K. (2020). A theoretical framework for a multimodal conception of translation. In M. Boria et al. (Eds.), Translation and multimodality: Beyond words (pp. 49–70). Routledge.',
          href: 'https://doi.org/10.4324/9780429341557-3',
        },
        {
          text: 'Kiritchenko, S., & Mohammad, S. M. (2017). Best–worst scaling more reliable than rating scales: A case study on sentiment intensity annotation. Proceedings of ACL 2017 (Volume 2: Short Papers), 465–470.',
        },
        {
          text: 'Panickssery, A., Bowman, S. R., & Feng, S. (2024). LLM evaluators recognize and favor their own generations. Advances in Neural Information Processing Systems, 37 (NeurIPS 2024).',
        },
        {
          text: 'Tirkkonen-Condit, S. (2005). The monitor model revisited: Evidence from process research. Meta, 50(2), 405–414.',
          href: 'https://doi.org/10.7202/010990ar',
        },
        {
          text: '胡开宝、李晓倩（2023）. 大语言模型背景下翻译研究的发展：问题与前景.《中国翻译》，44(6)，64–73.',
        },
      ],
      note: {
        en: 'Selected from the 51 references (35 English, 16 Chinese) in the approved GDUFS B.A. thesis proposal *Grounded Transcreation of Chinese Audiovisual Titles: Corpus Evidence, Multimodal Co-text and an LLM Harness* (November 2026).',
        zh: '节选自经导师审定的广外本科毕业论文开题报告（2026 年 11 月，共 51 篇中英文参考文献）。',
      },
    },
  ],
};

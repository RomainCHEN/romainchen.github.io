import type { Project } from '../types';

/**
 * The GDUFS B.A. thesis proposal in Translation Studies (2026–2027).
 *
 * Official English title: Grounded Transcreation of Chinese Audiovisual
 * Titles: Corpus Evidence, Multimodal Co-text and an LLM Harness.
 *
 * Official Chinese title: 有据可依的影视剧片名译创：基于官方译名语料与多模态伴随文本的大模型约束框架研究
 *
 * Evidence discipline: approved proposal stage (November 2026). Only the
 * preliminary corpus screening and LLM memorisation probes have run; coding,
 * harness ablations, reader evaluation and web prototype are planned.
 */
export const groundedTranscreation: Project = {
  slug: 'grounded-transcreation',
  index: '02',
  title: 'Grounded Transcreation of Chinese Audiovisual Titles',
  titleZh: '有据可依的影视剧片名译创：基于官方译名语料与多模态伴随文本的大模型约束框架研究',
  subtitle: {
    en: 'Corpus Evidence, Multimodal Co-text and an LLM Harness',
    zh: '广外翻译学本科毕业论文（2026 年 11 月已开题）：三层片名语料、四步消融实验与双语受众盲评',
  },
  blurb: {
    en: 'My GDUFS B.A. thesis on Chinese-to-English title transcreation across films, series and micro-dramas. Keeping the base model fixed, it tests whether precedent retrieval, corpus rules and a synopsis self-check help on unseen works.',
    zh: '广外翻译学本科毕业论文（2026 年 11 月已开题），面向电影、剧集与微短剧的中译英片名。保持底层模型不变，检验先例检索、三级语料规则、简介自检等约束模块能否在零记忆新作上做出好译名。',
  },
  period: {
    en: 'Oct 2026 to Apr 2027 · Proposal approved',
    zh: '2026 年 10 月至 2027 年 4 月 · 已开题',
  },
  role: {
    en: 'Sole author',
    zh: '独立作者',
  },
  did: {
    en: [
      'Narrowed the study design on supervisor feedback and ran two AI mock reviews.',
      'Compiled a 175-entry project bibliography with 162 local full texts.',
      'Planned to blind-code a random subsample and report Cohen’s κ.',
    ],
    zh: [
      '采纳导师反馈收窄设计，用 AI 做了两轮模拟审稿。',
      '整理 175 条书目，162 条备有本地全文。',
      '计划先盲编随机子样本并报告 Cohen’s κ。',
    ],
  },
  discipline: {
    en: 'Multimodal translation · Cognitive translation studies · LLM harness',
    zh: '多模态翻译 · 认知翻译学 · 大模型约束框架',
  },
  tags: [
    { en: 'B.A. thesis', zh: '本科毕业论文' },
    { en: 'Multimodal co-text', zh: '多模态伴随文本' },
    { en: 'LLM harness', zh: '大模型约束框架' },
    { en: 'Monitor model', zh: '监控模型' },
    { en: 'Best–Worst Scaling', zh: '最佳-最差标度法' },
  ],
  hero: {
    src: '/work/grounded-transcreation/cover.webp',
    w: 2400,
    h: 920,
    after: '0 of 30 micro-dramas recalled',
    thumb: { src: '/work/grounded-transcreation/cover-thumb.webp', w: 1248, h: 936 },
    alt: {
      en: 'Architecture of the Grounded Transcreation thesis across three linked studies: a three-layer released title corpus (3,240 films, 1,464 series, and micro-dramas with 0 of 30 recalled in memorisation probes), a four-step ablatable LLM harness with an explicit synopsis self-check, and a Best–Worst Scaling reader evaluation.',
      zh: '毕业论文三项递进研究架构图：左侧为三层已发行片名语料（3,240 部电影、1,464 部剧集与 30 部零召回微短剧），中间为四步可消融大模型约束框架，右侧为双语受众盲评与网页原型。',
    },
  },
  links: [],
  chapter: {
    line: {
      en: 'The base model stays fixed. Official precedents and co-text constrain drafts; readers judge them.',
      zh: '不换模型，靠官方先例与伴随文本约束，由受众盲评把关。',
    },
    figure: '~55%',
    stat: {
      en: 'of titles share zero content words',
      zh: '片名零实词重合',
    },
    fact: {
      en: 'of 3,240 films and 1,464 series on English Wikipedia share zero literal content words with their Chinese title',
      zh: '英文维基已发行译名与中文原名零实词重合（初筛 3,240 部电影与 1,464 部剧集）',
    },
  },
  facts: [
    {
      label: { en: 'Corpus', zh: '三层语料' },
      value: {
        en: '3,240 films, 1,464 series (~55% zero literal overlap), DramaBox micro-dramas',
        zh: '3,240 部电影、1,464 部剧集（约 55% 零实词重合）及 DramaBox 微短剧',
      },
    },
    {
      label: { en: 'Recall probe', zh: '记忆探测' },
      value: {
        en: '8 / 8 films, 5 / 12 2025 releases, 0 / 30 micro-dramas',
        zh: '电影 8 / 8、2025 新作 5 / 12、微短剧 0 / 30',
      },
    },
    {
      label: { en: 'Conditions', zh: '实验条件' },
      value: {
        en: 'DeepL, 3 prompt levels, full harness, 4 ablations (three module removals and no poster)',
        zh: 'DeepL、3 档直接提示、完整框架与 4 组消融（移除三个模块与不给海报）',
      },
    },
    {
      label: { en: 'Status', zh: '当前阶段' },
      value: {
        en: 'Proposal approved Nov 2026',
        zh: '2026 年 11 月通过开题',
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
          'DeepL clings to literal defaults (*Fireworks in Broad Daylight*), while frontier models recite famous titles from memory. This thesis wraps an unchanged model in an ablatable harness.',
        ],
        zh: [
          '官方英文片名常跳出字面。电影《白日焰火》译作 *Black Coal, Thin Ice*，剧集《琅琊榜》译作 *Nirvana in Fire*；微短剧《万里江山入我怀》则译作 *Ruling Over All I See*。',
          'DeepL 容易困在直译，前沿模型碰到知名片又直接背答案。这篇论文不换底层模型，把规律写成可消融的约束框架（harness）。',
        ],
      },
    },
    {
      kind: 'prose',
      heading: {
        en: '0 of 30 micro-dramas recalled',
        zh: '30 部微短剧的零召回验证',
      },
      body: {
        en: [
          'Moving from our 2025 schema study and PaperCraft’s harness design to title intervention required blocking memorisation first.',
          'In two-level title and plot probes, `deepseek-flash` recalled 8 of 8 famous films and 5 of 12 2025 releases. Neither `deepseek-flash` nor `claude-opus-5.5` recognised any of 30 randomly sampled micro-dramas, leaving unseen works as a clean test bed.',
        ],
        zh: [
          '这项选题接着 2025 年的三人图式研究和 PaperCraft 的框架思路往下做。想看清干预有没有用，先得排除模型背出旧译名。',
          '两级探测里，`deepseek-flash` 背出了全部 8 部知名电影和 12 部 2025 新作里的 5 部。`deepseek-flash` 与 `claude-opus-5.5` 对随机抽出的 30 部微短剧全是零召回，正好用作干净测试集。',
        ],
      },
    },
    {
      kind: 'prose',
      heading: {
        en: 'Three release layers across films, series and micro-dramas',
        zh: '电影、剧集与微短剧的三层语料',
      },
      body: {
        en: [
          'Audiovisual titles travel with posters and synopses (Adami & Ramos Pinto, 2020) and shift function across media (Genette, 1997; Kaindl, 2020).',
          'After screening 3,240 films and 1,464 series on English Wikipedia (~55% zero literal overlap via CC-CEDICT), Study 1 builds a Wikidata, IMDb and micro-drama corpus (platform practice reported separately), validates stratified coding via blind Cohen’s κ, and freezes precedents and rules.',
        ],
        zh: [
          '片名从来不是孤零零出现的，它跟着海报与简介一起面向观众，不同媒介看重的标题功能也不同（Adami & Ramos Pinto, 2020；Genette, 1997；Kaindl, 2020）。',
          '初筛 3,240 部电影和 1,464 部剧集（约 55% 零实词重合）后，研究一整合三层已发行语料，盲编检验 Cohen’s κ 复核后冻结先例与规则。',
        ],
      },
    },
    {
      kind: 'prose',
      heading: {
        en: 'A four-step monitor harness turns translation theory into ablations',
        zh: '四步监控框架把翻译理论拆成可消融实验',
      },
      body: {
        en: [
          'Under gravitational pull (Halverson, 2017) and the monitor model (Tirkkonen-Condit, 2005), translators start from a literal default until monitoring flags a mismatch. Study 2 writes that monitor as four ablatable steps on unseen works with text-free posters and synopses; the fourth comparison keeps the harness but withholds the poster.',
          'Cross-family judge `mimo-v2.6-pro` pre-scores candidates in reversed order before manual checks; Study 3 runs blind Best–Worst Scaling with L1 English and Chinese readers beside a web prototype.',
        ],
        zh: [
          '按引力假说和监控模型，译者常先起草直译，发觉不对才改写。研究二把这套监控写成四步框架，在零记忆新作上配去字海报和简介做消融对比。第四组对比保持完整框架，只是不给海报。',
          '结果先由异厂模型 `mimo-v2.6-pro` 换序预评并人工抽检。研究三用最佳-最差标度法请中英母语读者盲评，并基于同套代码搭出网页原型。',
        ],
      },
    },
    {
      kind: 'table',
      collapsed: false,
      heading: {
        en: 'What does each ablation remove?',
        zh: '每组消融分别拆掉什么？',
      },
      head: [
        { en: 'Module or input', zh: '模块或输入' },
        { en: 'Translation counterpart', zh: '对应译者习惯' },
        { en: 'Role in Study 2', zh: '研究二角色' },
      ],
      rows: [
        [
          { en: '1. Coded precedent retrieval', zh: '1. 检索已编码先例' },
          { en: 'Consulting parallel texts', zh: '查阅平行文本与先例' },
          { en: 'Removed in Ablation 1', zh: '消融 1 移除' },
        ],
        [
          { en: '2. Three-tier corpus rules', zh: '2. 语料三级规则（可接受 / 需校准 / 禁用）' },
          { en: 'Norms and style guides', zh: '翻译规范与风格指南' },
          { en: 'Removed in Ablation 2', zh: '消融 2 移除' },
        ],
        [
          { en: '3. Literal-default self-check', zh: '3. 对照简介与类型显式自检' },
          { en: 'Cognitive monitoring (Tirkkonen-Condit, 2005)', zh: '认知监控（Tirkkonen-Condit, 2005）' },
          { en: 'Removed in Ablation 3', zh: '消融 3 移除' },
        ],
        [
          { en: '4. Structured justification', zh: '4. 可核查的候选理据' },
          { en: 'Translator’s note', zh: '译者注' },
          { en: 'Retained; checked against synopsis', zh: '保留并对照简介核查' },
        ],
        [
          { en: 'Text-free poster', zh: '去字海报' },
          { en: 'Reading the poster beside the title', zh: '结合海报理解片名意图' },
          { en: 'Withheld in Ablation 4 (no poster)', zh: '消融 4 不给海报' },
        ],
      ],
    },
    {
      kind: 'evidence',
      heading: { en: 'Approved proposal and next milestones', zh: '开题进度与后续节点' },
      intro: {
        en: ['Approved in November 2026 for an April 2027 defence; screening and recall probes are complete, while coding and experiments remain planned.'],
        zh: ['开题已于 2026 年 11 月通过，计划 2027 年 4 月答辩。初筛与记忆探测已完成，正式编码与实验待开展。'],
      },
      items: [
        {
          label: {
            en: 'Preliminary corpus screening and LLM memorisation probes',
            zh: '前期语料初筛与大模型记忆探测',
          },
          state: 'piloted',
          detail: {
            en: 'Screened 3,240 films and 1,464 series (~55% zero literal overlap); confirmed 0 / 30 micro-drama recall across deepseek-flash and claude-opus-5.5.',
            zh: '完成 3,240 部电影与 1,464 部剧集初筛（约 55% 零实词重合），两模型对 30 部微短剧全部零召回。',
          },
        },
        {
          label: {
            en: 'Thesis proposal, coding scheme and three-study protocol',
            zh: '开题报告、编码方案与三项实验设计',
          },
          state: 'designed',
          detail: {
            en: '51-reference proposal approved by Prof. Chen Lang in November 2026, locking the ablation matrix and Best–Worst Scaling protocol.',
            zh: '含 51 篇文献的开题报告已于 2026 年 11 月获陈朗教授审定，锁定消融矩阵与盲评方案。',
          },
        },
        {
          label: {
            en: 'Stratified corpus coding, harness ablations, reader study and prototype',
            zh: '分层语料编码、框架消融、受众盲评与原型',
          },
          state: 'planned',
          detail: {
            en: 'Scheduled Dec 2026 to Jan 2027: blind Cohen’s κ check, frozen rules, Study 2 ablations, L1 EN/ZH blind evaluation and web prototype.',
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
        en: 'From 51 references (35 EN, 16 ZH) in the approved GDUFS B.A. thesis proposal (Nov 2026).',
        zh: '节选自经陈朗教授审定的广外本科毕设开题报告（2026 年 11 月，共 51 篇文献）。',
      },
    },
  ],
};

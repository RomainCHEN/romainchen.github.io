import type { Project } from '../types';

/**
 * The GDUFS B.A. thesis proposal in Translation Studies (2026–2027).
 *
 * Distinct from the 2025 three-person English–Chinese film-title study
 * (`transcreation.ts`): this is an individual undergraduate thesis supervised
 * by Prof. Chen Lang that turns Chinese-to-English audiovisual title
 * transcreation across films, television series and micro-dramas into an
 * ablatable LLM harness.
 *
 * Evidence discipline: proposal stage (approved Nov 2026). Only the
 * preliminary corpus screening and LLM memorisation probes have run; corpus
 * coding, harness ablations, reader evaluation and the creator prototype are
 * planned and labelled accordingly.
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
    en: 'My B.A. thesis proposal at GDUFS. It studies Chinese-to-English title transcreation across films, series and micro-dramas, and wraps an unchanged LLM in an ablatable harness with precedent retrieval, corpus rules and a synopsis self-check.',
    zh: '我在广外的翻译学本科毕业论文开题方案。研究电影、剧集和微短剧的中译英片名规律，底层模型保持不变，在外层搭起带先例检索和简介自检的可消融约束框架（harness）。',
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
    after: 'Research design and lineage',
    thumb: { src: '/work/grounded-transcreation/cover-thumb.webp', w: 1248, h: 936 },
    alt: {
      en: 'Architecture of the Grounded Transcreation thesis across three linked studies: a three-layer released title corpus (3,240 films, 1,464 series, and micro-dramas with 0 of 30 recalled in memorisation probes), a four-step ablatable LLM harness with an explicit synopsis self-check, and a Best–Worst Scaling reader evaluation.',
      zh: 'Grounded Transcreation 毕业论文的三项递进研究架构图。左侧为三层已发行片名语料，含 3,240 部电影、1,464 部剧集及 30 部零记忆召回微短剧。中间为四步可消融大模型 harness，右侧为最佳与最差受众盲评及创作者原型。',
    },
  },
  links: [],
  chapter: {
    figure: '~55%',
    fact: {
      en: 'of screened films and series share no literal word with their English title',
      zh: '的初筛电影和剧集，英文片名与原名零字面重合',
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
        en: 'Two-level title and plot probes (8 / 8 famous films & 5 / 12 2025 releases recalled; 0 / 30 micro-dramas)',
        zh: '片名与剧情两级探测（8 部知名电影全背出、2025 新作召回 5 / 12；30 部微短剧零召回）',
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
        zh: '开题报告于 2026 年 11 月获导师审定，接下来开展编码与实验',
      },
    },
  ],
  featured: true,
  sections: [
    {
      kind: 'lede',
      body: {
        en: [
          'For English-speaking audiences, the English title is often the first contact with a Chinese film, series or micro-drama, and official release titles routinely leave the literal wording behind. The film 白日焰火 became *Black Coal, Thin Ice*, the series 琅琊榜 became *Nirvana in Fire*, and the micro-drama 万里江山入我怀 became *Ruling Over All I See*.',
          'Machine translation clings to the literal default (DeepL renders 白日焰火 as *Fireworks in Broad Daylight*), while a frontier LLM prompted with a famous work often recalls the release title from training memory instead of translating. This thesis asks whether corpus-grounded title transcreation can be built as an explicit, ablatable harness around an unchanged model.',
        ],
        zh: [
          '面向英语观众时，英文片名往往是接触中国电影、剧集和微短剧的第一道门槛。官方发行译名常常大幅跳出字面，比如《白日焰火》译为 *Black Coal, Thin Ice*，《琅琊榜》译为 *Nirvana in Fire*。微短剧《万里江山入我怀》则译为 *Ruling Over All I See*。',
          '机器翻译容易困在字面直译里，比如 DeepL 会将《白日焰火》直译为 *Fireworks in Broad Daylight*。前沿大模型碰到知名作品，又常直接背出训练数据里的现成译名。这篇本科毕业论文想检验的是，能不能从三类媒介的官方译名里整理出译创规律，再写成套在模型外层、能逐项拆解的约束框架（harness）。',
        ],
      },
    },
    {
      kind: 'prose',
      heading: {
        en: 'Research design and lineage',
        zh: '研究思路与实验设计',
      },
      body: {
        en: [
          'This thesis bridges two earlier projects. Our 2025 team study mapped how human translators and frontier models diverge on cultural schemas, while PaperCraft showed how an auditable harness separates model generation from checkable constraints. Moving from description to intervention meant removing test-set memorisation first: in two-level probes, `deepseek-flash` recalled 8 of 8 famous films and 5 of 12 2025 releases, whereas neither `deepseek-flash` nor `claude-opus-5.5` recognised any of 30 randomly drawn micro-dramas.',
          'Real titles also travel with posters and synopses (Adami & Ramos Pinto, 2020) and weight title functions differently across media (Genette, 1997; Kaindl, 2020). After screening 3,240 films and 1,464 series with English Wikipedia entries (~55% zero literal overlap with CC-CEDICT), Study 1 builds a three-layer corpus from Wikidata, IMDb and platform micro-dramas (reported separately as platform practice), coding a stratified sample with blind Cohen’s κ validation before freezing precedents and rules.',
          'Under gravitational pull (Halverson, 2017) and the monitor model (Tirkkonen-Condit, 2005), translation begins from a literal default until a monitor catches a mismatch. Study 2 turns that monitor into a four-step harness tested on unknown works with text-free posters and synopses against DeepL, direct prompts, single-step ablations and a no-poster condition. Cross-family judge `mimo-v2.6-pro` pre-scores candidates in reversed order before manual checks, while Study 3 runs blind Best–Worst Scaling with L1 English and L1 Chinese readers alongside a web prototype.',
        ],
        zh: [
          '这项选题承接了前面的两项工作。2025 年的三人课题梳理了人工译者和大模型在片名文化图式上的差异，PaperCraft 则验证了怎样把约束和自检写进模型外层的 harness。要从描述走向干预，先得排除测试集泄题。两级探测中，`deepseek-flash` 背出了全部 8 部知名电影和 12 部 2025 新作中的 5 部，但两个模型对随机抽出的 30 部微短剧均为零召回。',
          '现实中，片名总和海报、简介一起出现（Adami & Ramos Pinto, 2020）。不同媒介对标题功能的侧重也不一样（Genette, 1997; Kaindl, 2020）。初筛 3,240 部电影和 1,464 部剧集的英文维基译名后（约 55% 零字面重合），研究一整合 Wikidata、IMDb 与微短剧平台译名（作为平台实践单独分析）。分层编码并经盲编测 Cohen’s κ 复核后，冻结先例库和规则。',
          '按引力假说（Halverson, 2017）和监控模型（Tirkkonen-Condit, 2005），译者往往先想到字面译法，发现不对才触发改写。研究二把这套监控写成四步 harness，在零记忆新作上配去字海报和简介，对比 DeepL、直接提示、单模块与去海报消融。生成结果先由第三方模型 `mimo-v2.6-pro` 正反换序预评，再做人工抽检。研究三用最佳与最差量表请双语读者盲评，并用同一套代码做出网页原型。',
        ],
      },
    },
    {
      kind: 'table',
      // A proposal: this design is the argument of the page, and nothing else
      // on it summarises the modules, so it stays open.
      collapsed: false,
      heading: {
        en: 'Harness modules and ablations',
        zh: 'Harness 模块与消融设计',
      },
      head: [
        { en: 'Harness module', zh: 'Harness 模块' },
        { en: 'Translation-practice counterpart', zh: '对应的翻译实践环节' },
        { en: 'Experimental role in Study 2', zh: '在研究二中的实验角色' },
      ],
      rows: [
        [
          { en: '1. Retrieval of coded precedents', zh: '1. 检索已编码先例' },
          { en: 'Consulting parallel texts', zh: '查阅平行文本与先例译名' },
          { en: 'Removed in Ablation 1', zh: '消融条件 1 中移除' },
        ],
        [
          {
            en: '2. Corpus-derived three-tier rules (acceptable / needs-calibration / prohibited)',
            zh: '2. 语料归纳的三级规则（可接受 / 需校准 / 禁用）',
          },
          { en: 'Translation norms and style guides', zh: '遵循翻译规范与风格指南' },
          { en: 'Removed in Ablation 2', zh: '消融条件 2 中移除' },
        ],
        [
          {
            en: '3. Explicit self-check of the literal default against synopsis and genre cues',
            zh: '3. 对照剧情简介与类型线索显式自检字面译法',
          },
          { en: 'Cognitive monitoring (Tirkkonen-Condit, 2005)', zh: '认知监控机制（Tirkkonen-Condit, 2005）' },
          { en: 'Removed in Ablation 3', zh: '消融条件 3 中移除' },
        ],
        [
          {
            en: '4. Structured justification for each candidate title',
            zh: '4. 为每个候选译名生成可核查的理据说明',
          },
          { en: 'Translator’s note', zh: '译者注与改写说明' },
          {
            en: 'Retained across harness runs; accuracy scored against synopsis',
            zh: '各框架条件均保留，对照简介检验理据准确度',
          },
        ],
      ],
      caption: {
        en: 'Because the four steps inside the harness are fixed, each of the first three can be removed in turn on the same unknown works to isolate its contribution.',
        zh: '框架内部步骤固定，前三个模块可以在同一批零记忆作品上逐一拆掉，单独检验每一步的实际作用。',
      },
    },
    {
      kind: 'evidence',
      heading: { en: 'Current stage', zh: '当前进展' },
      intro: {
        en: [
          'This thesis is at the approved proposal stage, scheduled for defence in April 2027. Preliminary screening and memorisation checks are done; coding and controlled experiments have not yet run.',
        ],
        zh: [
          '这篇毕业论文目前处于开题通过阶段，计划 2027 年 4 月答辩。前期语料初筛和模型记忆探测已完成，正式编码和受控实验尚未开展。',
        ],
      },
      items: [
        {
          label: {
            en: 'Preliminary corpus screening and LLM memorisation probes',
            zh: '前期三层语料初筛与大模型记忆探测',
          },
          state: 'piloted',
          detail: {
            en: 'Completed English Wikipedia literal-overlap screening across films and series (~55% zero overlap) and ran two-level recognition probes on deepseek-flash and claude-opus-5.5, confirming zero recall on the micro-drama set.',
            zh: '已完成电影与剧集英文维基片名的字面重合度初筛，零实词重合率均约 55%。另外在 deepseek-flash 与 claude-opus-5.5 上跑完两级记忆探测，确认微短剧测试集零召回。',
          },
        },
        {
          label: {
            en: 'Thesis proposal, coding scheme and three-study protocol',
            zh: '开题报告、编码方案与三项实验设计',
          },
          state: 'designed',
          detail: {
            en: 'Proposal (51 bilingual references) approved by supervisor Prof. Chen Lang in November 2026, fixing the four-step harness ablation matrix and the Best–Worst Scaling reader protocol.',
            zh: '开题报告（含 51 篇中英文文献）已于 2026 年 11 月获导师陈朗教授审定，确定四步框架消融矩阵和受众最佳与最差盲评方案。',
          },
        },
        {
          label: {
            en: 'Stratified corpus coding, harness ablations, reader study and prototype',
            zh: '分层语料编码、框架消融实验、受众盲评与网页原型',
          },
          state: 'planned',
          detail: {
            en: 'Scheduled for December 2026 to January 2027: blind subsample validation (Cohen’s κ), freezing precedents and three-tier rules, running Study 2 ablations, collecting L1 EN/ZH Best–Worst Scaling judgements, and shipping the demonstration web agent.',
            zh: '计划 2026 年 12 月至 2027 年 1 月陆续推进：完成盲编信度检验后冻结先例库和三级规则，跑完研究二消融对照、收集双语受众盲评，并搭建调用同一套 harness 代码的创作者演示原型。',
          },
        },
      ],
    },
    {
      kind: 'refs',
      heading: { en: 'Selected references', zh: '核心参考文献' },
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
        en: 'Selected from the 51 references (35 English, 16 Chinese) in the approved GDUFS B.A. thesis proposal (November 2026).',
        zh: '节选自经导师审定的广外本科毕业论文开题报告（2026 年 11 月，共 51 篇中英文参考文献）。',
      },
    },
  ],
};

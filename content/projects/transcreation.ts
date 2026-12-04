import type { Project } from '../types';

/**
 * The film title transcreation study.
 *
 * Evidence discipline: a paper in preparation by a three-person team under
 * faculty supervision. Framework, corpus and literature are settled; full
 * coding and human–machine distribution comparison are not finished.
 */
export const transcreation: Project = {
  slug: 'transcreation',
  index: '04',
  title: 'Transcreation in the Age of Generative AI',
  subtitle: {
    en: 'Evaluating generative AI on film title transcreation, and where its ability ends',
    zh: '评估生成式 AI 在电影片名译创中的表现与能力边界',
  },
  blurb: {
    en: 'A three-person corpus study of 100 bidirectional English–Chinese film titles. A three-tier cognitive framework sorts translator decisions into four cultural-schema operations and compares release titles against DeepSeek R1 and Gemini 2.5 Pro.',
    zh: '三人小组合作的中英双向 100 对电影片名语料研究。我们用三层认知框架把译法归为四类文化图式操作，再对照官方译名和 DeepSeek R1、Gemini 2.5 Pro 的输出。',
  },
  period: { en: 'Oct 2025 to present', zh: '2025 年 10 月至今' },
  role: {
    en: 'Co-author in a three-person, faculty-advised team (three-tier framework, coding manual, literature synthesis)',
    zh: '合著者，三人小组导师指导，负责三层认知分析框架、编码手册与文献综述',
  },
  discipline: {
    en: 'Translation studies · Cognitive linguistics · LLM evaluation',
    zh: '翻译研究 · 认知语言学 · 大模型评估',
  },
  tags: [
    { en: 'Cultural schema theory', zh: '文化图式理论' },
    { en: 'Transcreation', zh: '译创' },
    { en: 'Corpus study', zh: '语料研究' },
    { en: 'LLM evaluation', zh: '大模型评估' },
    { en: 'Conceptual blending', zh: '概念整合' },
  ],
  hero: {
    src: '/work/transcreation/corpus-dataset.webp',
    w: 1800,
    h: 1018,
    after: 'Overlap metrics penalise the divergence that makes a title work',
    full: '/work/transcreation/corpus-dataset-full.webp',
    alt: {
      en: 'The first page of the Chinese-to-English corpus sheet: nine films, each with its source title, year, genre, official English release title, the renderings from DeepSeek R1 and Gemini 2.5 Pro, a selection rationale, and poster art for both markets.',
      zh: '汉译英语料表首页，含九部影片，依次列出原片名、年份、类型、官方英文译名、DeepSeek R1 与 Gemini 2.5 Pro 译法、入选理由及两地海报。',
    },
  },
  links: [],
  chapter: {
    figure: '100',
    fact: {
      en: 'bidirectional English–Chinese film-title pairs set beside DeepSeek R1 and Gemini 2.5 Pro renderings',
      zh: '对中英双向电影片名，逐一对照 DeepSeek R1 与 Gemini 2.5 Pro 译法',
    },
  },
  facts: [
    {
      label: { en: 'Corpus', zh: '语料规模' },
      value: { en: '100 title pairs, both directions', zh: '100 对片名，涵盖汉译英与英译汉' },
    },
    {
      label: { en: 'Systems compared', zh: '对比对象' },
      value: {
        en: 'Official release titles vs DeepSeek R1 & Gemini 2.5 Pro',
        zh: '官方人工译名对照 DeepSeek R1 与 Gemini 2.5 Pro',
      },
    },
    {
      label: { en: 'Analytical model', zh: '分析模型' },
      value: { en: 'Three tiers: strategy, cognition, schema', zh: '三层：策略、认知操作、文化图式' },
    },
    {
      label: { en: 'Status', zh: '当前状态' },
      value: { en: 'Corpus and LLM outputs ready; coding in progress', zh: '语料与模型输出已收齐，编码进行中' },
    },
  ],
  featured: true,
  sections: [
    {
      kind: 'lede',
      body: {
        en: [
          'A film title packs three competing jobs into a few words: signal the story, land in another culture and sell tickets.',
          'That tension turns titles into a sharp test of whether abandoning literal wording is expertise, and whether a model that never lived inside a culture can match it.',
        ],
        zh: [
          '电影片名只有寥寥数语，却要同时交代故事、打动另一种文化的观众并拉动票房。',
          '这种拉扯让片名成了极好的检验场：译者跳出字面算不算专业判断？从未生活在该文化里的模型又能做到哪一步？',
        ],
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Overlap metrics penalise the divergence that makes a title work', zh: '重合度指标惩罚的，恰恰是好片名需要的改写' },
      body: {
        en: [
          'BLEU and ROUGE score surface overlap, so they punish the exact leap that makes a title land. *Ghost* became 人鬼情未了 in Chinese: awful against any literal reference, yet completely right for the market.',
          'Instead of word overlap, this study classifies the **operation** a rendering performs and asks whether it fits the cultural gap in front of it.',
        ],
        zh: [
          'BLEU 和 ROUGE 只看译文与参考文本的字面重合，反而惩罚好片名必需的改写。《Ghost》译作《人鬼情未了》，拿任何直译参考打分都很低，在市场里却站得很稳。',
          '因此这项研究不再量字面重合，而是给译法背后的**操作**分类，看它是否对得上眼前的文化落差。',
        ],
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Strategy only works as a means to handle a cultural schema', zh: '策略只是手段，真正决定成败的是文化图式' },
      body: {
        en: [
          'Our model links three directed tiers. Tier 1 records surface strategy (literal, domestication, transcreation); Tier 2 traces cognitive operations such as metaphor mapping and conceptual blending; Tier 3 identifies the cultural schema that decides whether a blend survives.',
          'Most studies stop at Tier 1 and catalogue surfaces. Reading Tier 1 as a *means* for Tier 2 aimed at Tier 3 explains why one rendering works and another collapses.',
        ],
        zh: [
          '我们搭起有方向的三层框架。第一层记表面策略（直译、归化、译创），第二层看隐喻映射与概念整合等认知操作，第三层落到决定译法能否成立的文化图式。',
          '多数研究止步于第一层，只停在表面贴标签。把策略看成服务于认知操作、最终处理文化图式的手段，才能讲清为何有的译名立得住、有的会垮掉。',
        ],
      },
    },
    {
      kind: 'schemas',
      heading: { en: 'Four schema operations separate easy matches from cultural invention', zh: '四类图式操作拉开常规映射与文化再造的差距' },
      intro: {
        en: ['Select any operation below to compare the source title, human release title, default machine output and cognitive load.'],
        zh: ['点选下方任意操作，对照原片名、官方人工译名、模型默认输出以及所需的认知负荷。'],
      },
      cases: [
        {
          operation: { en: 'Schema match', zh: '图式匹配' },
          load: 1,
          source: 'The Lion King',
          human: '狮子王',
          machine: '狮子王',
          reading: {
            en: 'Both cultures treat the lion as sovereign, so direct mapping suffices. Human and model agree, which is why benchmarks built on matched schemas overstate model skill.',
            zh: '两种文化都把狮子视作王权象征，直接映射即可。人机在此趋同，只测这类样本会高估模型能力。',
          },
        },
        {
          operation: { en: 'Schema adaptation', zh: '图式调适' },
          load: 2,
          source: 'Ghost',
          human: '人鬼情未了',
          machine: '鬼',
          reading: {
            en: 'English evokes a tender revenant while Chinese 鬼 cues horror. The human suppressed horror and blended human, ghost and unfinished love; literal output mislabels the genre.',
            zh: '英文指向深情亡灵，中文「鬼」却偏恐怖。译者压下恐怖联想，整合出人、鬼与未了情；直译连类型都标错了。',
          },
        },
        {
          operation: { en: 'Schema creation', zh: '图式创建' },
          load: 4,
          source: '江湖儿女',
          human: 'Ash Is Purest White',
          machine: 'Rivers and Lakes',
          reading: {
            en: 'English has no 江湖 code of loyalty and violence. The translator abandoned literal words to invent a thematic image, whereas *Rivers and Lakes* empties the sign. Pilot coding shows the widest human–model gap here.',
            zh: '英语没有「江湖」对应的义气与暴力法则。译者跳出字面另造主题意象，直译则退成地理名词。试编码中人机差距在此最明显。',
          },
        },
        {
          operation: { en: 'Schema reconstruction', zh: '图式重构' },
          load: 3,
          source: 'Lolita',
          human: '一树梨花压海棠',
          machine: '洛丽塔',
          reading: {
            en: 'Borrowing classical Chinese poetry carries a taboo subject with the indirection target norms demand. Acting as a cultural gatekeeper is hardest for an ungrounded model.',
            zh: '借用中国古诗含蓄承载禁忌题材，译者在这里充当文化守门人。脱离规范语境的模型最难胜任这一步。',
          },
        },
      ],
    },
    {
      kind: 'table',
      heading: { en: 'Coding manual: strategy codes anchored to cultural schemas', zh: '编码手册：锚定文化图式的策略代码表' },
      head: [
        { en: 'Schema operation (Tier 3)', zh: '图式操作（第三层）' },
        { en: 'Cognitive demand', zh: '认知需求' },
        { en: 'Strategy codes (Tier 1)', zh: '策略代码（第一层）' },
      ],
      rows: [
        [
          { en: 'I. Matching', zh: 'I. 图式匹配' },
          {
            en: 'Lowest. Shared source and target schemas allow formal equivalence.',
            zh: '最低。源语与目标语图式一致，只需形式对应。',
          },
          {
            en: '`LT` literal · `T` transliteration · `BOR` borrowing',
            zh: '`LT` 直译 · `T` 音译 · `BOR` 借用保留',
          },
        ],
        [
          { en: 'II. Adjustment', zh: 'II. 图式调适' },
          {
            en: 'Moderate. Partial overlap requires suppressing a conflicting reading.',
            zh: '中等。图式部分重叠，须压下冲突联想、强化目标读法。',
          },
          {
            en: '`T/S` transliteration + sense · `DYN` dynamic-static shift · `PUN` pun reconstruction · `E/PARA` explicitation',
            zh: '`T/S` 音意结合 · `DYN` 动静态转换 · `PUN` 双关重构 · `E/PARA` 显化释义',
          },
        ],
        [
          { en: 'III. Creation', zh: 'III. 图式创建' },
          {
            en: 'Highest. No target schema exists, so a new thematic image must be built.',
            zh: '最高。目标文化无对应图式，必须另造新意象承载主题。',
          },
          {
            en: '`TR` transcreation · `IDIO` idiomatic adaptation · `EMO` affective reconstruction · `P/NAR` poetic-to-narrative',
            zh: '`TR` 译创 · `IDIO` 成语化改编 · `EMO` 情感重构 · `P/NAR` 诗意转叙事',
          },
        ],
        [
          { en: 'IV. Reconstruction or avoidance', zh: 'IV. 图式重构或规避' },
          {
            en: 'High. Source schema clashes with target norms, requiring frame replacement.',
            zh: '高。源语图式与目标规范冲突，须整体更换框架。',
          },
          {
            en: '`MRK` market reshaping · `ADD` added context · `Cultural Substitution` · `Domestication`',
            zh: '`MRK` 市场化重塑 · `ADD` 增补语境 · `Cultural Substitution` 文化替代 · `Domestication` 归化',
          },
        ],
      ],
      caption: {
        en: 'Anchoring each code to schema relation keeps coding consistent across coders and both translation directions.',
        zh: '所有代码按图式关系定义，换编码者或换翻译方向后口径依然一致。',
      },
    },
    {
      kind: 'figure',
      src: '/work/transcreation/course-poster.webp',
      w: 1200,
      h: 1697,
      full: '/work/transcreation/course-poster-full.webp',
      alt: {
        en: 'The original course poster on Chinese-English film title translation, laid out as a scrapbook: ten numbered strategy categories, each with its strategy, theoretical basis, examples, and a comparison with machine translation.',
        zh: '最初那张课程海报《电影标题的中英翻译》，以剪贴簿版式列出十类策略、理论依据、示例及机器翻译对照。',
      },
      caption: {
        en: 'Origin: a class poster sorting titles into ten case-by-case categories beside MT outputs. Turning those ten labels into a predictive mechanism became the three-tier model.',
        zh: '研究起点：课程海报按十类案例对照机器翻译，但缺统一机制。将其整理成可解释模型，就是后来的三层框架。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Transcreation replaces the black box of free translation', zh: '用译创机制拆开「意译」黑箱' },
      body: {
        en: [
          'Traditional *free translation* bundles light paraphrase with total reinvention, explaining nothing about what happened inside.',
          '**Transcreation** breaks the work into three checkable steps: diagnose how the source builds meaning, test whether that schema survives crossing, and recompose it. Unguided models typically skip the diagnostic step and apply a default mapping.',
        ],
        zh: [
          '传统说法把轻度改写到彻底再造统统塞进意译，成了一个说不清过程的黑箱。',
          '改用译创概念后，这一过程可拆成三步可检动作：诊断原名如何建构意义、判断原图式能否跨文化成立，再重新组合。未经引导的模型常跳过诊断，直接套默认映射。',
        ],
      },
    },
    {
      kind: 'evidence',
      heading: { en: 'Corpus and model outputs are complete; full coding is underway', zh: '语料与模型输出已收齐，全量编码进行中' },
      intro: {
        en: ['Three-person manuscript in preparation: framework, literature, 100-pair corpus and outputs from both models are ready; full coding and distribution comparison come next.'],
        zh: ['三人合作论文推进中：框架、文献、100 对语料及两模型输出已就绪，正开展全量编码与分布对比。'],
      },
      items: [
        {
          label: { en: 'Theoretical framework and research questions', zh: '理论框架与研究问题' },
          state: 'shipped',
          detail: {
            en: 'Three-tier model, four schema operations and transcreation construct are settled.',
            zh: '三层模型、四类图式操作与译创核心概念均已定稿。',
          },
        },
        {
          label: { en: 'Literature synthesis', zh: '文献综述' },
          state: 'shipped',
          detail: {
            en: 'Covers functionalist title translation, Greater China regional norms, LLM translation shifts and documented cultural bias.',
            zh: '涵盖功能主义片名翻译、两岸三地规范差异、大模型翻译转向与文化偏见研究。',
          },
        },
        {
          label: { en: 'Corpus construction', zh: '语料构建' },
          state: 'shipped',
          detail: {
            en: '100 bidirectional title pairs sampled across all four schema operations with year, genre, release title and dual-market posters.',
            zh: '双向 100 对片名覆盖全部四类操作，附年份、类型、官方译名与两地海报。',
          },
        },
        {
          label: { en: 'LLM output collection', zh: '模型输出采集' },
          state: 'shipped',
          detail: {
            en: 'DeepSeek R1 and Gemini 2.5 Pro ran across all 100 pairs side by side with human release titles.',
            zh: 'DeepSeek R1 与 Gemini 2.5 Pro 已跑完全部 100 对，与人工译名同表并列。',
          },
        },
        {
          label: { en: 'Coding manual and reliability check', zh: '编码手册与信度检验' },
          state: 'instrumented',
          detail: {
            en: 'Named strategy codes are written and stress-tested on hard cases; full inter-coder reliability check is pending.',
            zh: '具名策略代码已完成并在难例上试编，完整编码者间信度检验待完成。',
          },
        },
        {
          label: { en: 'Human-machine comparison and findings', zh: '人机对比与结论' },
          state: 'planned',
          detail: {
            en: 'Full-corpus coding and statistical comparison of human vs model operation distributions follow next.',
            zh: '下一步完成全量编码，统计并对比人工与模型在四类操作上的分布。',
          },
        },
      ],
    },
    {
      kind: 'prose',
      heading: { en: 'This descriptive framework led directly to my 2026 thesis harness', zh: '这套描述框架直接长成了 2026 年的毕设约束系统' },
      body: {
        en: [
          'PaperCraft measures irreplaceable teacher judgement through edit logs; this team study measures irreplaceable cultural judgement through schema operations. Both put human judgement on the dependent-variable side instead of asserting it.',
          'Building this descriptive lens in 2025 led directly to my individual 2026 thesis (*Grounded Transcreation*), turning the schema rules into an ablatable LLM harness for unseen works.',
        ],
        zh: [
          'PaperCraft 用批改日志测教师不可替代的判断，这项研究用图式操作测译者的文化判断，两者都把人的判断放进可观测的因变量一侧。',
          '2025 年搭起的描述框架，直接延伸成了我 2026 年的本科毕设（*Grounded Transcreation*）。我把图式规律写成可消融的 harness，在未知新作上逐项检验。',
        ],
      },
    },
    {
      kind: 'refs',
      heading: { en: 'Selected references', zh: '核心参考文献' },
      items: [
        {
          text: 'Sperber, D., & Wilson, D. (1995). Relevance: Communication and cognition (2nd ed.). Blackwell.',
        },
        {
          text: 'Fauconnier, G., & Turner, M. (2002). The way we think: Conceptual blending and the mind’s hidden complexities. Basic Books.',
        },
        {
          text: 'Sharifian, F. (2011). Cultural conceptualisations and language: Theoretical framework and applications. John Benjamins.',
          href: 'https://doi.org/10.1075/clscc.1',
        },
        {
          text: 'Nord, C. (1997). Translating as a purposeful activity: Functionalist approaches explained. St. Jerome Publishing.',
        },
        {
          text: 'Díaz-Millón, M., & Olvera-Lobo, M. D. (2023). Towards a definition of transcreation: A systematic literature review. Perspectives, 31(2), 347–364.',
          href: 'https://doi.org/10.1080/0907676X.2021.2004177',
        },
        {
          text: 'Katan, D. (2016). Translation at the cross-roads: Time for the transcreational turn? Perspectives, 24(3), 365–381.',
          href: 'https://doi.org/10.1080/0907676X.2015.1016049',
        },
        {
          text: '贺莺（2001）. 电影片名翻译的美学和商业价值标准.《外语教学》，22(1)，56–60.',
        },
        {
          text: '刘明东（2003）. 图式翻译浅探.《中国科技翻译》，16(3)，30–32.',
        },
      ],
      note: {
        en: 'Core theoretical and empirical references from our three-person manuscript on English–Chinese film title transcreation (GDUFS, 2025–2026).',
        zh: '三人课题组中英电影片名译创研究论文稿（广东外语外贸大学，2025–2026）的核心理论与实证文献。',
      },
    },
  ],
};

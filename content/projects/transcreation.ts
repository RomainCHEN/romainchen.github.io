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
  titleZh: '生成式 AI 时代的片名译创：人工译者与大语言模型对比',
  subtitle: {
    en: 'Human translators versus large language models in film-title translation',
    zh: '人工译者与大语言模型在电影片名翻译中的对比',
  },
  blurb: {
    en: 'A three-person study of 100 bidirectional English–Chinese film titles. A three-tier cognitive framework sorts each rendering into four cultural-schema operations beside DeepSeek R1 and Gemini 2.5 Pro.',
    zh: '三人课题组合作的中英双向 100 对电影片名研究。我们用三层认知框架把译法归入四类文化图式操作，对照官方译名和 DeepSeek R1、Gemini 2.5 Pro 的输出。',
  },
  period: { en: 'Oct 2025 to present', zh: '2025 年 10 月至今' },
  role: {
    en: 'Co-author (three-person team), framework and coding',
    zh: '合著者（三人课题组，负责框架与编码）',
  },
  did: {
    en: [
      'Drafted the selection criteria, cultural-schema strategy table, and integrated discussion draft.',
      'Compiled two 50-row bidirectional datasets covering 100 English–Chinese film-title pairs.',
      'Revised the V1 framework discussion draft.',
    ],
    zh: [
      '起草选片标准、文化图式层级分类表及讨论与融合稿。',
      '整理中英双向各 50 行数据表，共 100 对片名。',
      '修订了项目的框架讨论稿 V1。',
    ],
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
      zh: '汉译英语料表第一页，共九部影片，依次列出原片名、年份、类型、官方英文译名、DeepSeek R1 与 Gemini 2.5 Pro 译法、入选理由和两地海报。',
    },
  },
  links: [],
  chapter: {
    line: {
      en: 'Set beside model outputs, three-tier coding makes the translator’s cultural judgement observable.',
      zh: '与模型同题对照，三层编码让译者的文化判断变得可观察。',
    },
    figure: '100',
    stat: {
      en: 'bidirectional film-title pairs',
      zh: '中英双向片名对',
    },
    fact: {
      en: 'bidirectional English–Chinese film-title pairs set beside DeepSeek R1 and Gemini 2.5 Pro renderings',
      zh: '对中英双向电影片名，逐一对照 DeepSeek R1 与 Gemini 2.5 Pro 译法',
    },
  },
  facts: [
    {
      label: { en: 'Corpus', zh: '语料规模' },
      value: { en: '100 bidirectional EN–ZH title pairs', zh: '100 对中英双向片名' },
    },
    {
      label: { en: 'Compared', zh: '对比对象' },
      value: {
        en: 'Release titles vs DeepSeek R1 & Gemini 2.5 Pro',
        zh: '官方译名对照 DeepSeek R1 与 Gemini 2.5 Pro',
      },
    },
    {
      label: { en: 'Framework', zh: '分析框架' },
      value: { en: '3 tiers: strategy, cognition, schema', zh: '三层：策略、认知操作、文化图式' },
    },
    {
      label: { en: 'Status', zh: '当前进度' },
      value: { en: 'Manuscript in preparation; coding in progress', zh: '合著论文撰写中，编码进行中' },
    },
  ],
  featured: true,
  sections: [
    {
      kind: 'lede',
      body: {
        en: [
          'A film title packs three competing jobs into a handful of words: hint at the story, land in another culture and sell tickets.',
          'That pull turns titles into a clean test of whether leaving literal wording behind is expertise, and how far a model that never lived inside a culture can follow.',
        ],
        zh: [
          '电影片名只有寥寥几个字，却要同时交代故事、打动另一种文化的观众并拉动票房。',
          '这种拉扯让片名成了现成的试金石：跳出字面算不算专业判断？从未在那种文化里生活过的模型，又能跟到哪一步？',
        ],
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Overlap metrics penalise the divergence that makes a title work', zh: '字面重合指标惩罚的，恰恰是好片名需要的改写' },
      body: {
        en: [
          'BLEU and ROUGE reward surface overlap, so they punish the very leap that makes a title work. *Ghost* became 人鬼情未了 in Chinese: awful against a literal reference, yet right for the audience.',
          'Instead of counting shared words, this study classifies the **operation** each rendering performs and asks whether it fits the cultural gap in front of it.',
        ],
        zh: [
          'BLEU 和 ROUGE 只看译文和参考句重合了几个词，反而惩罚好片名必需的改写。《Ghost》译作《人鬼情未了》，按字面参考打分极低，在市场里却立得很稳。',
          '因此我们不再数词面重合，而是给每条译法背后的**操作**分类，看它有没有接住眼前的文化落差。',
        ],
      },
    },
    {
      kind: 'prose',
      heading: { en: 'A three-tier cultural-schema framework', zh: '策略、认知与文化图式的三层模型' },
      body: {
        en: [
          'Our model connects three directed tiers. **Tier 1** logs surface strategy (literal, domestication, transcreation); **Tier 2** traces cognitive moves such as metaphor mapping and conceptual blending; **Tier 3** names the cultural schema that decides whether the blend holds.',
          'Most papers stop at **Tier 1** and catalogue surfaces. Reading **Tier 1** as a *means* for **Tier 2** aimed at **Tier 3** explains why one title lands and another collapses.',
        ],
        zh: [
          '我们搭起有方向的三层模型。**第一层**记表面策略，如直译、归化和译创；**第二层**看隐喻映射与概念整合等认知动作；**第三层**落到决定译法能否成立的文化图式。',
          '多数研究停在**第一层**贴标签。把**第一层**看成服务于**第二层**、最终处理**第三层**的手段，才讲得清为何有的译名立得住、有的会垮掉。',
        ],
      },
    },
    {
      kind: 'schemas',
      heading: { en: '4 schema operations by cognitive load', zh: '4 类图式操作与认知负荷梯度' },
      intro: {
        en: ['Select an operation to compare source title, human release title, machine default and cognitive load.'],
        zh: ['点选任意操作，对照原片名、官方译名、模型默认输出与认知负荷。'],
      },
      cases: [
        {
          operation: { en: 'Schema match', zh: '图式匹配' },
          load: 1,
          source: 'The Lion King',
          human: '狮子王',
          machine: '狮子王',
          reading: {
            en: 'Both cultures treat the lion as sovereign, so direct mapping holds. Human and model agree here, which is why benchmarks heavy on matched schemas overstate model skill.',
            zh: '两种文化都把狮子看作王权象征，直接对应即可。人机在此一致，偏重这类样本的评测容易高估模型。',
          },
        },
        {
          operation: { en: 'Schema adjustment', zh: '图式调适' },
          load: 2,
          source: 'Ghost',
          human: '人鬼情未了',
          machine: '鬼',
          reading: {
            en: 'English evokes a tender revenant while Chinese 鬼 cues horror. The human suppressed horror and blended love, loss and spirit; literal output gets the genre wrong.',
            zh: '英文指向深情亡灵，中文「鬼」却偏恐怖。译者压住恐怖感，揉出人、鬼与未了情；直译连片种都标错了。',
          },
        },
        {
          operation: { en: 'Schema creation', zh: '图式创建' },
          load: 4,
          source: '江湖儿女',
          human: 'Ash Is Purest White',
          machine: 'Rivers and Lakes',
          reading: {
            en: 'English has no 江湖 code of loyalty and violence. The translator left literal words behind to forge a thematic image, while *Rivers and Lakes* empties the sign. Pilot coding shows the widest gap here.',
            zh: '英语没有「江湖」承载的义气与暴力法则。译者舍弃字面另造主题意象，直译则退成地理名词。试编码里，人机差距在此最明显。',
          },
        },
        {
          operation: { en: 'Schema reconstruction', zh: '图式重构' },
          load: 3,
          source: 'Lolita',
          human: '一树梨花压海棠',
          machine: '洛丽塔',
          reading: {
            en: 'Borrowing classical poetry carries a taboo subject with the indirection target norms expect. Acting as a cultural gatekeeper is where ungrounded models struggle most.',
            zh: '借用古诗含蓄承载禁忌题材，译者在这里充当文化守门人。脱离规范语境的模型最难跨过这一步。',
          },
        },
      ],
    },
    {
      kind: 'table',
      heading: { en: 'Coding manual by schema operation', zh: '按图式操作归类的编码手册' },
      head: [
        { en: 'Schema operation (Tier 3)', zh: '图式操作（第三层）' },
        { en: 'Cognitive demand', zh: '认知负荷' },
        { en: 'Strategy codes (Tier 1)', zh: '策略代码（第一层）' },
      ],
      rows: [
        [
          { en: 'I. Matching', zh: 'I. 图式匹配' },
          {
            en: 'Lowest. Shared source and target schemas allow formal equivalence.',
            zh: '最低。源语与目标语图式一致，形式对应即可。',
          },
          {
            en: '`LT` literal · `T` transliteration · `BOR` borrowing',
            zh: '`LT` 直译 · `T` 音译 · `BOR` 借用保留',
          },
        ],
        [
          { en: 'II. Adjustment', zh: 'II. 图式调适' },
          {
            en: 'Moderate. Partial overlap requires muting a conflicting reading.',
            zh: '中等。图式部分重叠，须压低冲突联想、突出目标读法。',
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
            zh: '最高。目标文化缺对应图式，须另建意象承载主题。',
          },
          {
            en: '`TR` transcreation · `IDIO` idiomatic adaptation · `EMO` affective reconstruction · `P/NAR` poetic-to-narrative',
            zh: '`TR` 译创 · `IDIO` 成语化改编 · `EMO` 情感重构 · `P/NAR` 诗意转叙事',
          },
        ],
        [
          { en: 'IV. Reconstruction or avoidance', zh: 'IV. 图式重构或规避' },
          {
            en: 'High. Source schema clashes with target norms, requiring a new frame.',
            zh: '高。源语图式与目标规范冲突，须整套更换框架。',
          },
          {
            en: '`MRK` market reshaping · `ADD` added context · `Cultural Substitution` · `Domestication`',
            zh: '`MRK` 市场化重塑 · `ADD` 增补语境 · `Cultural Substitution` 文化替代 · `Domestication` 归化',
          },
        ],
      ],
    },
    {
      kind: 'figure',
      src: '/work/transcreation/course-poster-1500.webp',
      w: 1500,
      h: 2121,
      full: '/work/transcreation/course-poster-full.webp',
      alt: {
        en: 'The original course poster on Chinese-English film title translation, laid out as a scrapbook: ten numbered strategy categories, each with its strategy, theoretical basis, examples, and a comparison with machine translation.',
        zh: '最初那张课程海报《电影标题的中英翻译》，以剪贴簿版式列出十类策略、理论依据、片例与机器翻译对照。',
      },
      title: { en: 'Original course poster', zh: '早期课程海报' },
      caption: {
        en: 'Ten title categories beside MT outputs.',
        zh: '按十类标签对照机器翻译。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'What sits inside “free translation”?', zh: '「意译」背后究竟发生了什么？' },
      body: {
        en: [
          'Traditional *free translation* lumps light paraphrase and total reinvention together without explaining what changed.',
          '**Transcreation** splits the move into three checkable steps: diagnose how the source builds meaning, test whether that schema survives crossing, and recompose it. Unguided models routinely skip diagnosis and apply a default map.',
        ],
        zh: [
          '传统分类把轻度改写到彻底另起炉灶全都塞进意译，中间发生了什么一概看不清。',
          '换用译创视角后，这一步拆成三个可核查动作：诊断原名如何立意、判断原图式能否跨文化成立，再重新组合。没有引导的模型常跳过诊断，直接套默认映射。',
        ],
      },
    },
    {
      kind: 'evidence',
      heading: { en: '100 title pairs collected, coding in progress', zh: '100 对片名已收齐，编码进行中' },
      intro: {
        en: ['Three-person manuscript in preparation: framework, literature, 100-pair corpus and both models’ outputs are ready; full coding and distribution tests are under way.'],
        zh: ['三人合著论文撰写中，框架、文献、100 对语料和两款模型输出已齐备，正开展全量编码与分布对比。'],
      },
      items: [
        {
          label: { en: 'Theoretical framework and research questions', zh: '理论框架与研究问题' },
          state: 'completed',
          detail: {
            en: 'Three-tier model, four schema operations and transcreation construct settled.',
            zh: '三层模型、四类图式操作和译创定义均已定稿。',
          },
        },
        {
          label: { en: 'Literature synthesis', zh: '文献综述' },
          state: 'completed',
          detail: {
            en: 'Covers functionalist title translation, Greater China norms, LLM shifts and cultural bias.',
            zh: '涵盖功能主义片名翻译、两岸三地规范差异、大模型转向与文化偏见。',
          },
        },
        {
          label: { en: 'Corpus construction', zh: '语料构建' },
          state: 'completed',
          detail: {
            en: '100 bidirectional pairs across all four operations, with year, genre, release title and posters.',
            zh: '双向 100 对片名覆盖四类操作，附年份、类型、官方译名与两地海报。',
          },
        },
        {
          label: { en: 'LLM output collection', zh: '模型输出采集' },
          state: 'completed',
          detail: {
            en: 'DeepSeek R1 and Gemini 2.5 Pro run across all 100 pairs beside release titles.',
            zh: 'DeepSeek R1 与 Gemini 2.5 Pro 已跑完全部 100 对，与人工译名同表并列。',
          },
        },
        {
          label: { en: 'Coding manual and reliability check', zh: '编码手册与信度检验' },
          state: 'instrumented',
          detail: {
            en: 'Strategy codes written and stress-tested on hard cases; full inter-coder check pending.',
            zh: '策略代码已定稿并在难例上试编，完整编码者间信度检验待完成。',
          },
        },
        {
          label: { en: 'Human-machine comparison and findings', zh: '人机对比与结论' },
          state: 'planned',
          detail: {
            en: 'Full-corpus coding is under way; the statistical comparison of human vs model distributions follows.',
            zh: '全量编码推进中，下一步对比人工与模型在四类操作上的分布差异。',
          },
        },
      ],
    },
    {
      kind: 'prose',
      heading: {
        en: 'From a 2025 descriptive lens to a 2026–2027 thesis harness',
        zh: '从 2025 年描述框架走向 2026–2027 学年毕设约束系统',
      },
      body: {
        en: [
          'PaperCraft measures irreplaceable teacher judgement in edit logs; this study measures irreplaceable cultural judgement in schema operations. Both put human judgement on the dependent-variable side instead of taking it on faith.',
          'Building this descriptive lens in 2025 led straight into my 2026–2027 B.A. thesis (*Grounded Transcreation*, proposal approved November 2026), turning schema rules into an ablatable harness on unseen works.',
        ],
        zh: [
          'PaperCraft 用批改日志记录教师难以替代的教学判断，这项研究用图式操作记录译者的文化判断，两者都把人的判断做成可观测的因变量。',
          '2025 年搭起的描述框架，直接长成了我 2026–2027 学年的本科毕业论文《有据可依的影视剧片名译创》（2026 年 11 月开题通过）。我把图式规律写成可消融的约束框架，放到零记忆新作上逐项检验。',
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
        en: 'From our co-authored manuscript *Transcreation in the Age of Generative AI: Human Translators versus Large Language Models in Film-Title Translation* (GDUFS, 2025–2026).',
        zh: '节选自三人课题组合著论文稿《生成式 AI 时代的片名译创：人工译者与大语言模型对比》（广外，2025–2026）。',
      },
    },
  ],
};

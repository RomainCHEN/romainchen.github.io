import type { Project } from '../types';

/**
 * PaperCraft. The spine of the portfolio.
 *
 * Evidence discipline: finished in November 2026 with a final report
 * (submitted 8 November) and a manuscript in preparation for IEEE
 * Transactions on Learning Technologies (IEEE TLT).
 * The teacher pilot ran with two teachers in three unmoderated sessions,
 * reported descriptively without questionnaire scores. First-pass rate
 * 360 / 373 covers 14 text-based item types as of 16 October.
 */
export const papercraft: Project = {
  slug: 'papercraft',
  index: '01',
  title: 'PaperCraft',
  titleZh: 'PaperCraft：面向剑桥 KET / PET 的教师在环大模型出题',
  subtitle: {
    en: 'Teacher-in-the-loop LLM exercise authoring for Cambridge KET and PET',
    zh: '程序核查官方规格，教师反复做出的修改经确认后沉淀为规则',
  },
  blurb: {
    en: 'An authoring workspace for Cambridge KET and PET. Code checks enforce handbook specs before review, and recurring teacher edits distil into rules activated only on consent.',
    zh: '剑桥 KET / PET 出题工作台。初稿交付审阅前先过纯代码校验，教师反复做出的修改会提炼成规则，但只经本人同意才生效。',
  },
  period: { en: 'May to November 2026', zh: '2026 年 5 月至 11 月' },
  role: {
    en: 'Sole developer and research design',
    zh: '独立开发与研究设计',
  },
  did: {
    en: [
      'Designed the architecture, transcribed Cambridge specs, wrote prompt rules, and ran regression checks.',
      'Designed metrics, wrote run and stats scripts, and verified counts against saved outputs.',
      'Wrote the final report, design trade-offs, and submission manuscript as sole author.',
    ],
    zh: [
      '设计架构，转写剑桥规格与出题规则，跑回归脚本核验。',
      '设计指标，编写运行与统计脚本，对照留存输出核对计数。',
      '撰写结题报告、设计取舍与结果解读，并执笔投稿手稿。',
    ],
  },
  discipline: {
    en: 'Learning engineering · Human–AI interaction · Language assessment',
    zh: '学习工程 · 人机交互 · 语言测评',
  },
  tags: [
    'Next.js',
    'TypeScript',
    'Supabase',
    { en: 'LLM pipeline', zh: '大模型管线' },
    { en: 'Human-in-the-loop', zh: '教师在环' },
    'CEFR',
  ],
  hero: {
    src: '/work/papercraft/system-loop.webp',
    w: 2400,
    h: 1152,
    after: 'Online drafting and offline distillation meet only at the teacher',
    thumb: { src: '/work/papercraft/workspace-generate.webp', w: 2880, h: 1800 },
    alt: {
      en: 'PaperCraft in three parts. Online authoring: the teacher selects exam, part, topic and grammar; prompt assembly adds accepted rules and a recent-work summary; the model drafts a candidate; deterministic checks verify schema, handbook counts, vocabulary, answer-key spread and passage alignment, plus a blind model checks cloze gaps, retrying up to three times; the teacher approves, edits or rejects with a reason. Classroom: approved exercises flow to the bank, papers, exports and class results. Offline distillation: the edit log counts the same change across three or more drafts; one model drafts a rule and a second vendor votes three times; refused rules stay logged with reasons; only teacher-accepted rules enter future prompts.',
      zh: 'PaperCraft 系统分为三块。在线出题时，教师选定考试、题型、话题与语法点，prompt 载入已采纳规则和近期摘要。初稿生成后先过五道程序检查与完形盲读，失败最多重试三次，最后由教师修改、通过或退回。课堂端承接题库、组卷导出与成绩分析。离线蒸馏定期扫描批改日志，同类改动满三份后拟定规则，经异厂模型投票审计再交给教师决定。',
    },
  },
  film: {
    src: '/work/papercraft/promo-web.mp4',
    poster: '/work/papercraft/promo-poster.webp',
    title: { en: 'PaperCraft, a 42-second film', zh: 'PaperCraft 42 秒短片' },
  },
  links: [
    { label: { en: 'Live system', zh: '在线系统' }, href: 'https://fyp.z-chen.dev/', primary: true },
    {
      label: { en: 'Final presentation', zh: '结题答辩演示' },
      href: '/work/papercraft/final/presentation.html',
    },
    { label: { en: 'Poster (PDF)', zh: '结题海报（PDF）' }, href: '/work/papercraft/final/poster.pdf' },
    { label: { en: 'Design narrative', zh: '设计阐述' }, href: 'https://fyp.z-chen.dev/research' },
  ],
  chapter: {
    line: {
      en: 'The model drafts the exercise. The teacher decides which edits become rules.',
      zh: '模型出初稿，教师决定哪些修改成为规则。',
    },
    figure: '360 / 373',
    stat: {
      en: 'drafts passed checks first time',
      zh: '初稿首次通过校验',
    },
    fact: {
      en: 'drafts passed specification checks first time (as of 16 October, across 14 text-based item types)',
      zh: '份初稿首次通过规格检查（截至 10 月 16 日，统计 14 种文本题型）',
    },
  },
  facts: [
    {
      label: { en: 'Exam parts', zh: '覆盖题型' },
      value: { en: '15 (KET 7 · PET 8)', zh: '15 种（KET 7 · PET 8）' },
    },
    {
      label: { en: 'Architecture', zh: '系统架构' },
      value: { en: '7-stage harness, 1 human gate', zh: '7 阶段框架，1 道教师裁决' },
    },
    {
      label: { en: 'Draft checks', zh: '初稿校验' },
      value: { en: '7 checks (5 pure code)', zh: '7 道校验（5 道纯程序）' },
    },
    {
      label: { en: 'Teacher pilot', zh: '教师试点' },
      value: { en: '2 teachers, 3 sessions, Oct 2026', zh: '2 位教师，3 轮，2026 年 10 月' },
    },
  ],
  featured: true,
  sections: [
    {
      kind: 'lede',
      body: {
        en: [
          'Teaching two KET classes showed me speed solves the wrong problem: an LLM drafts worksheets in seconds, yet I still fixed the same handbook slips weekly.',
          'PaperCraft drafts all 15 A2 Key and B1 Preliminary parts, checks specs in code, and distils recurring edits into consent-gated rules.',
        ],
        zh: [
          '带两个 KET 班时，出题慢并不是卡点。大模型几秒就能出完练习，我每周却在反复修同样的规格错漏和难度跑偏。',
          'PaperCraft 覆盖 A2 Key 与 B1 Preliminary 读写全部 15 种题型，用程序拦下规格错漏，并把教师反复改过的地方提炼成需经确认才生效的规则。',
        ],
      },
    },
    {
      kind: 'metrics',
      heading: { en: 'Four numbers from logs and offline tests', zh: '日志与离线评测的四组数据' },
      items: [
        {
          value: '360 / 373',
          label: {
            en: 'first-pass rate, 14 text-based item types (as of 16 Oct)',
            zh: '首次通过规格检查（截至 10 月 16 日，14 种文本题型）',
          },
          note: { en: '11 more on retry', zh: '另有 11 份重试通过' },
        },
        {
          value: '7 → 36',
          unit: { en: 'of 40', zh: '/ 40' },
          label: { en: 'Drafts following Teacher A’s word-class rule', zh: '遵循教师 A 词类规则的初稿' },
          note: { en: 'Holm; POS tagger agrees', zh: 'Holm 校正；词性标注器复核' },
        },
        {
          value: '30 → 0',
          unit: { en: 'of 32', zh: '/ 32' },
          label: { en: 'simulated edits on a countable rule (refused vs accepted)', zh: '份模拟教师需改初稿（可计数规则，拒 → 采）' },
        },
        {
          value: '31 → 17',
          unit: { en: 'of 84', zh: '/ 84' },
          label: { en: 'length-cued items, prompt vs code check', zh: '道带长度线索的题（prompt → 程序阻断）' },
          note: { en: '2.81 vs 1.06 calls / draft', zh: '2.81 vs 1.06 次 / 份' },
        },
      ],
    },
    {
      kind: 'figure',
      src: '/work/papercraft/workspace-review.webp',
      w: 2880,
      h: 1800,
      alt: {
        en: 'The review step on the Generate page, final build: the draft with its answer key, the expanded “How this was made” list of checks, the rules in force for this draft, a note field, the CEFR vocabulary bar, and the Approve, Reject and Regenerate buttons.',
        zh: '最终版生成页的审阅界面：初稿与答案、展开后的校验清单、本稿生效规则、备注栏、CEFR 词汇占比条，以及通过、退回和重新生成按钮。',
      },
      caption: {
        en: 'Review workspace, final build (23 Oct 2026).',
        zh: '最终版审阅工作台（2026 年 10 月 23 日）。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Code settles fixed specs so the teacher settles teaching', zh: '固定规格交给程序，教学判断留给教师' },
      body: {
        en: [
          'Models draft items and word candidate rules; deterministic code enforces checkable specs; the teacher makes every pedagogical call.',
          'Five of seven checks call no LLM, verifying schema, counts, CEFR wordlists, key spread and passage alignment. Handing decidable checks to a model invites fluent mistakes.',
        ],
        zh: [
          '模型起草初稿并拟定候选规则，程序把守所有可算清的规格，教学取舍全部留给教师。',
          '七道初稿校验里有五道不调大模型，直接核对结构、题量、CEFR 词表、答案分布和原文一致性。能写进代码的规则交给模型去判，只会多出说得头头是道的错漏。',
        ],
      },
    },
    {
      kind: 'loops',
      heading: { en: 'Online drafting and offline distillation meet only at the teacher', zh: '在线出题与离线蒸馏，只在教师那里交汇' },
      intro: {
        en: ['Drafting runs left to right; offline edits distil into rules that re-enter prompts only after approval.'],
        zh: ['上行生成初稿，下行离线回收批改，候选规则须经教师采纳才回到 prompt。'],
      },
      alt: {
        en: 'Two bands. Online, per request: task specification, prompt assembly, generation, deterministic checks, then the teacher’s decision. Offline, right to left: the edit log feeds distillation, then an audit, then the teacher’s decision, returning accepted rules to prompt assembly.',
        zh: '上下两条闭环。在线路径依次为任务规格、prompt 组装、生成、程序校验与教师裁决。离线路径从右往左，由批改日志进入蒸馏与审计，最后交给教师决定是否采纳。',
      },
      online: [
        {
          title: { en: 'Task spec', zh: '任务规格' },
          detail: { en: 'exam · part · topic', zh: '考试 · 题型 · 话题' },
        },
        {
          title: { en: 'Prompt assembly', zh: 'prompt 组装' },
          detail: { en: 'teacher’s rules', zh: '已采纳规则' },
        },
        {
          title: { en: 'Generation', zh: '生成' },
          detail: { en: 'retry · pictures', zh: '重试 · 配图' },
        },
        {
          title: { en: 'Checks', zh: '程序校验' },
          detail: { en: 'schema · specs · lexis', zh: '结构 · 规格 · 词表' },
          tone: 'check',
        },
        {
          title: { en: 'Teacher decides', zh: '教师裁决' },
          detail: { en: 'approve · edit · reject', zh: '通过 · 修改 · 退回' },
          tone: 'teacher',
        },
      ],
      offline: [
        {
          title: { en: 'Edit log', zh: '批改日志' },
          detail: { en: 'append-only', zh: '只追加' },
        },
        {
          title: { en: 'Distil', zh: '蒸馏' },
          detail: { en: '3+ drafts', zh: '满 3 份初稿' },
        },
        {
          title: { en: 'Audit', zh: '审计' },
          detail: { en: 'other vendor votes', zh: '异厂模型投票' },
          tone: 'check',
        },
        {
          title: { en: 'Teacher accepts', zh: '教师拍板' },
          detail: { en: 'per teacher', zh: '按教师隔离' },
          tone: 'teacher',
        },
      ],
      bandLabels: {
        online: { en: 'Online · per request', zh: '在线 · 每次出题' },
        offline: { en: 'Offline · scheduled or on demand', zh: '离线 · 定时或手动' },
      },
      edgeLabels: {
        corrections: { en: 'every edit', zh: '每次修改' },
        rules: { en: 'accepted rules', zh: '已采纳规则' },
        repair: { en: 'retry, up to 3 calls', zh: '重试，最多 3 次' },
      },
      caption: {
        en: 'Offline distillation never writes items; online drafting never enables unapproved rules.',
        zh: '离线环不写题，在线环不擅自启用规则。',
      },
    },
    {
      kind: 'walkthrough',
      heading: { en: 'One edit becomes an active rule in six steps', zh: '一次改题走完六步，变成生效规则' },
      intro: {
        en: ['One A2 Key Reading Part 4 item stays beside each step.'],
        zh: ['右侧固定同一道 A2 Key 阅读第 4 部分题目，逐步走到规则生效。'],
      },
      steps: [
        {
          tag: { en: 'Model', zh: '模型' },
          tone: 'model',
          view: 'prompt',
          title: { en: 'Draft', zh: '按规格起草' },
          body: {
            en: 'Loads A2 Part 4 specs and accepted rules.',
            zh: '载入该题型规格与已采纳规则。',
          },
        },
        {
          tag: { en: 'Code', zh: '程序' },
          tone: 'program',
          view: 'checks',
          title: { en: 'Check', zh: '先过校验' },
          body: {
            en: 'Checks counts, lexis and key spread; up to 3 retries.',
            zh: '核查题量、词表与答案分布，最多重试三次。',
          },
        },
        {
          tag: { en: 'Teacher', zh: '教师' },
          tone: 'teacher',
          view: 'edit',
          title: { en: 'Edit', zh: '手改干扰项' },
          body: {
            en: 'Replaces “visit” with “drive”; log saves the diff.',
            zh: '将 “visit” 改为 “drive”，日志记下差异。',
          },
        },
        {
          tag: { en: 'Offline', zh: '离线' },
          tone: 'offline',
          view: 'distil',
          title: { en: 'Distil', zh: '蒸馏审计' },
          body: {
            en: 'Three edits draft a rule; another vendor votes thrice.',
            zh: '同类改动满三份拟定规则，异厂模型连投三票。',
          },
        },
        {
          tag: { en: 'Teacher', zh: '教师' },
          tone: 'teacher',
          view: 'decide',
          title: { en: 'Decide', zh: '教师确认' },
          body: {
            en: 'Teacher inspects source edits to accept, reword, rank or refuse.',
            zh: '回看原始改动，决定采纳、改写、排序或拒绝。',
          },
        },
        {
          tag: { en: 'Next draft', zh: '下份初稿' },
          tone: 'next',
          view: 'next',
          title: { en: 'Apply', zh: '作用新稿' },
          body: {
            en: 'Across 40 paired topics, compliance rose 27 → 39 and 7 → 36.',
            zh: '40 组配对话题中，词类遵循率从 27 升至 39（B）和 7 升至 36（A）。',
          },
        },
      ],
    },
    {
      kind: 'table',
      heading: { en: 'Seven draft checks and what each leaves to the teacher', zh: '七道初稿校验与留给教师的边界' },
      head: [
        { en: 'Check', zh: '校验项' },
        { en: 'Automated verdict', zh: '自动判定' },
        { en: 'Left to teacher judgement', zh: '留给教师判断' },
      ],
      rows: [
        [
          { en: 'JSON schema', zh: '结构校验' },
          { en: 'Output matches the expected data shape', zh: '输出是否符合指定数据结构' },
          { en: 'Whether the item fits the exam task', zh: '题目是否贴合考试任务' },
        ],
        [
          { en: 'Handbook specs', zh: '手册规格' },
          { en: 'Counts and options match the handbook', zh: '题量与选项是否符合官方手册' },
          { en: 'Whether the answer key is sound', zh: '参考答案是否正确' },
        ],
        [
          { en: 'CEFR vocabulary', zh: 'CEFR 词汇' },
          { en: 'At least 90% of content words sit on the level list', zh: '实义词是否至少 90% 在该级词表内' },
          { en: 'Syntactic complexity', zh: '句法复杂度' },
        ],
        [
          { en: 'Vision inspection', zh: '配图核查' },
          { en: 'Generated picture is usable exam material', zh: '配图是否可用作考题材料' },
          { en: 'Anything about the text', zh: '所有文字内容' },
        ],
        [
          { en: 'Answer-key balance', zh: '答案分布' },
          { en: 'Permutes options if answers cluster on one letter', zh: '答案扎堆时重排选项并更新答案字母' },
          { en: 'Whether each keyed answer holds', zh: '单题答案本身是否成立' },
        ],
        [
          { en: 'Passage alignment', zh: '答案对文' },
          { en: 'Each gap’s key matches the completed passage', zh: '空格答案是否与完整参考文一致' },
          { en: 'Whether that word is uniquely right', zh: '该词是否唯一合理' },
        ],
        [
          { en: 'Answer uniqueness (cloze)', zh: '完形唯一性' },
          { en: 'Blind reader picks the key and no rival option', zh: '盲读模型能否只选出标准答案' },
          { en: 'Whether its reading matches a teacher’s', zh: '模型读法是否与教师一致' },
        ],
      ],
    },
    {
      kind: 'prose',
      heading: { en: 'Structural checks miss answer bugs, so two guards were added', zh: '结构校验抓不住答案漏洞，因此补了两道防护' },
      body: {
        en: [
          'A blind solver and challenger screened 77 banked items and caught two rival-answer bugs, one indisputable: a 4 pm swim notice keyed to “bring your swimsuit” where “in the afternoon” also holds.',
          'On 11 September, 13 of 33 A2 Part 4 drafts keyed every gap A; prompting left 41 of 72 on A. Option permutation balanced the next 20 drafts.',
        ],
        zh: [
          '盲做与对抗复核双模型检查 77 道题库原题，查出 2 道多解题，其中 1 道仅看原文就成立：4 点游泳通知里，「带泳衣」和「下午集合」都对。',
          '9 月 11 日的 33 份 A2 Part 4 有 13 份全选 A，靠 prompt 仍有 41 / 72 是 A。改成程序重排选项后，后续 20 份全部均衡。',
        ],
      },
    },
    {
      kind: 'figure',
      src: '/work/papercraft/draft-key-spread.webp',
      w: 1600,
      h: 878,
      alt: {
        en: 'The head of a generated A2 Reading Part 4 draft: a warning that every answer is A, so a candidate who always picks A would score full marks, above the draft header confirming the item matches the exam task and the completed reference passage.',
        zh: '一份 A2 Reading Part 4 初稿顶部的全 A 告警条，提醒考生全蒙 A 就能拿满分，下方是规格核查抬头与参考全文。',
      },
      caption: {
        en: 'All-A warning captured before option permutation shipped.',
        zh: '选项重排上线前的全 A 告警截图。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Prompt rules lift countable compliance, not per-gap judgement', zh: 'prompt 规则对可计数标准有效，对逐空判断无效' },
      body: {
        en: [
          'On 40 paired topics per part, both word-class rules shifted drafts (POS tagger agrees); per-gap judgement rules failed to replicate under a second judge.',
          'Across all eight rules on shared verdicts, countable standards rose 63% to 89%, while judgement rules stayed 25% to 27% (p < .001).',
        ],
        zh: [
          '每个题型跑 40 组开关规则配对话题。两位教师的词类规则均切实改变初稿（词性标注器复核一致），逐空判断规则换第二评判模型后未复现。',
          '汇总全部八条规则的双模型一致裁定，可计数标准从 63% 升到 89%，逐空判断类仅 25% 到 27%（p < .001）。',
        ],
      },
    },
    {
      kind: 'table',
      heading: { en: 'Paired-topic compliance across all eight accepted rules', zh: '八条已采纳规则的配对话题遵循数据' },
      head: [
        { en: 'Teacher', zh: '教师' },
        { en: 'Accepted rule', zh: '已采纳规则' },
        { en: 'Off', zh: '关闭' },
        { en: 'On', zh: '开启' },
        { en: 'p, Holm', zh: 'p（Holm）' },
      ],
      rows: [
        [{ en: 'A', zh: 'A' }, { en: 'Spread the gaps over word classes', zh: '各空分散到不同词类' }, { en: '7 / 40', zh: '7 / 40' }, { en: '36 / 40', zh: '36 / 40' }, { en: '< .001', zh: '< .001' }],
        [{ en: 'B', zh: 'B' }, { en: 'Vary the word classes tested', zh: '考查的词类要有变化' }, { en: '27 / 40', zh: '27 / 40' }, { en: '39 / 40', zh: '39 / 40' }, { en: '.003', zh: '.003' }],
        [{ en: 'A', zh: 'A' }, { en: 'Every distractor ruled out', zh: '每个干扰项都能排除' }, { en: '2 / 39', zh: '2 / 39' }, { en: '16 / 39', zh: '16 / 39' }, { en: '.003', zh: '.003' }],
        [{ en: 'B', zh: 'B' }, { en: 'Re-insert each option and check', zh: '把各选项代回原文核对' }, { en: '1 / 39', zh: '1 / 39' }, { en: '10 / 39', zh: '10 / 39' }, { en: '.059', zh: '.059' }],
        [{ en: 'A', zh: 'A' }, { en: 'Distractors plausible, same class', zh: '干扰项合理且同词类' }, { en: '31 / 40', zh: '31 / 40' }, { en: '33 / 40', zh: '33 / 40' }, { en: '1.00', zh: '1.00' }],
        [{ en: 'A', zh: 'A' }, { en: 'No option word repeated', zh: '选项词不重复' }, { en: '30 / 38', zh: '30 / 38' }, { en: '30 / 38', zh: '30 / 38' }, { en: '1.00', zh: '1.00' }],
        [{ en: 'B', zh: 'B' }, { en: 'Every distractor objectively wrong', zh: '每个干扰项客观错误' }, { en: '6 / 40', zh: '6 / 40' }, { en: '9 / 40', zh: '9 / 40' }, { en: '1.00', zh: '1.00' }],
        [{ en: 'B', zh: 'B' }, { en: 'Options within A2 vocabulary', zh: '选项控制在 A2 词汇内' }, { en: '35 / 39', zh: '35 / 39' }, { en: '38 / 39', zh: '38 / 39' }, { en: '1.00', zh: '1.00' }],
      ],
      caption: {
        en: 'Exact McNemar (Holm), judge 1; word-class rules hold on judge 2 (row 3: 1 / 16).',
        zh: '精确 McNemar（Holm 校正），第一模型打分；词类规则经第二模型复核成立，第 3 行仅 1 / 16 一致。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Set-level constraints fail in prompts and belong in code checks', zh: '跨选项约束写进 prompt 不起效，须改由代码拦住' },
      body: {
        en: [
          'With simulated teachers, a drafting-time rule (two+ function-word keys) cut edited drafts from 30 / 31 to 0 / 32.',
          'A set-level rule (key never longest) failed in prompts. As a code check it cut cues 31 → 17 of 84 (2.81 vs 1.06 calls) and halved edits (3.0 → 1.5), though 25 / 32 drafts still needed fixes.',
        ],
        zh: [
          '模拟教师测试里，起草时可数清的标准（两道以上功能词答案）让需改初稿从 30 / 31 降到 0 / 32。',
          '「答案不能最长」写进 prompt 没用。改成程序阻断后，84 题里的长度线索题从 31 降到 17 道（调用 2.81 vs 1.06 次），平均改题减半（3.0 → 1.5），仍有 25 / 32 份要改。',
        ],
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Two teachers asked for editing control, not accept or refuse', zh: '两位试点教师要的是规则掌控权，而不止点头或拒绝' },
      body: {
        en: [
          'In October 2026, two teachers each edited four drafts, distilled rules and generated two more. Most edits fixed distractors; both accepted all four rules, two from written notes.',
          'Teacher A asked for control beyond accept or refuse. Teachers can now reword, rank and toggle rules, and three pilot edge cases now have checks.',
        ],
        zh: [
          '2026 年 10 月，两位一线教师各自改四份初稿、蒸馏一次、再生成两份。多数改动针对干扰项，四条候选规则全获采纳，两条来自书面备注。',
          '教师 A 指出，只给采纳或拒绝还不够。现在教师可直接改写、排序和开关规则，试点暴露的三类漏检也已补齐校验。',
        ],
      },
    },
    {
      kind: 'evidence',
      heading: { en: 'Tool and offline tests are done; classroom trials come next', zh: '平台与离线评测已完成，多轮课堂实验待开展' },
      intro: {
        en: ['Completed Nov 2026 with live workspace, pilot and offline tests; classroom trials next.'],
        zh: ['2026 年 11 月结题，线上工作台、试点与离线评测已完成，下一步进课堂。'],
      },
      items: [
        {
          label: { en: 'Authoring and practice, 15 item types, exports', zh: '出题与练习、15 种题型与导出' },
          state: 'shipped',
          detail: {
            en: 'Word, PDF and slide export; 360 / 373 first-pass across 14 text-based item types (as of 16 Oct); 54 regression scripts.',
            zh: '支持多格式导出；截至 10 月 16 日，14 种文本题型首次通过率 360 / 373，含 54 个回归脚本。',
          },
        },
        {
          label: { en: 'Teacher pilot', zh: '教师试点' },
          state: 'piloted',
          detail: {
            en: '2 teachers, 3 sessions; 3 edge cases surfaced and guarded.',
            zh: '2 位教师 3 轮试用，3 类漏检边界已补齐。',
          },
        },
        {
          label: { en: 'Answer-correctness checks', zh: '答案正确性检查' },
          state: 'piloted',
          detail: {
            en: 'Caught dual-key and all-A drafts; calibrated on 104 blind labels.',
            zh: '查出多解题与全 A 初稿；已用 104 道盲标题校准。',
          },
        },
        {
          label: { en: 'Effect of accepted rules on generation', zh: '已采纳规则对生成的影响' },
          state: 'piloted',
          detail: {
            en: 'Word-class rules held over 40 paired topics (Holm, POS tagger); per-gap rules did not.',
            zh: '词类规则在 40 组配对话题经 Holm 与词性标注器复核成立，逐空规则未复现。',
          },
        },
        {
          label: { en: 'Prompt rule versus code check', zh: 'prompt 规则对照程序校验' },
          state: 'piloted',
          detail: {
            en: 'Prompt rules closed countable loops (30 → 0 / 32); set cues needed code (31 → 17 / 84).',
            zh: 'prompt 规则闭环计数标准（30 → 0 / 32），跨选项线索须交代码（31 → 17 / 84）。',
          },
        },
        {
          label: { en: 'Teacher intervention metric', zh: '教师干预度量' },
          state: 'instrumented',
          detail: {
            en: 'Edit logs, frozen drafts and withdrawal toggle built for classroom trials.',
            zh: '日志、冻结初稿与随机撤回开关已就绪，待课堂实验收数。',
          },
        },
        {
          label: { en: 'Classical item analysis', zh: '经典项目分析' },
          state: 'instrumented',
          detail: {
            en: 'Difficulty, discrimination and distractor tables built; no class data yet.',
            zh: '难度、区分度与干扰项表已建成，暂无班级数据。',
          },
        },
      ],
    },
    {
      kind: 'table',
      heading: { en: 'Open limits and the planned classroom study', zh: '已知边界与下一步课堂对照实验' },
      head: [
        { en: 'Limit or next step', zh: '边界或下一步' },
        { en: 'Current safeguard and plan', zh: '当前措施与计划' },
      ],
      rows: [
        [
          { en: 'Syntactic complexity', zh: '句法复杂度' },
          {
            en: 'Vocabulary checks inspect wordlists only; a sentence-length warning flags drafts longer than Cambridge references as an advisory cue.',
            zh: '词汇核查只看词表不管句法；现已补上句长提醒，长于剑桥范文时仅作提示。',
          },
        ],
        [
          { en: 'Judge calibration', zh: '评判模型校准' },
          {
            en: 'Calibrated on 104 items I labelled blind; next step is validation against an independent teacher panel.',
            zh: '目前对照我盲标的 104 道题校准，下一步交由独立教师评审组复核。',
          },
        ],
        [
          { en: 'Multi-session workload study', zh: '多轮减负对照实验' },
          {
            en: 'Randomised withdrawal withholds accepted rules on one third of drafts; 8 teachers × 4 sessions × 6 drafts gives 0.83 power for a 20% edit-rate drop.',
            zh: '随机撤回在三分之一初稿上关闭规则；8 位教师 × 4 轮 × 6 份初稿对 20% 修改率降幅具 0.83 检验效能。',
          },
        ],
      ],
    },
    {
      kind: 'refs',
      heading: { en: 'Selected references (8 of 61)', zh: '核心参考文献（节选 8 / 61）' },
      items: [
        {
          text: 'Mislevy, R. J., Steinberg, L. S., & Almond, R. G. (2003). Focus article: On the structure of educational assessments. Measurement: Interdisciplinary Research and Perspectives, 1(1), 3–62.',
          href: 'https://doi.org/10.1207/S15366359MEAS0101_02',
        },
        {
          text: 'Haladyna, T. M., Downing, S. M., & Rodriguez, M. C. (2002). A review of multiple-choice item-writing guidelines for classroom assessment. Applied Measurement in Education, 15(3), 309–333.',
          href: 'https://doi.org/10.1207/S15324818AME1503_5',
        },
        {
          text: 'Holstein, K., McLaren, B. M., & Aleven, V. (2019). Co-designing a real-time classroom orchestration tool to support teacher–AI complementarity. Journal of Learning Analytics, 6(2), 27–52.',
          href: 'https://doi.org/10.18608/jla.2019.62.3',
        },
        {
          text: 'Shinn, N., Cassano, F., Gopinath, A., Narasimhan, K., & Yao, S. (2023). Reflexion: Language agents with verbal reinforcement learning. Advances in Neural Information Processing Systems, 36 (NeurIPS 2023).',
        },
        {
          text: 'Madaan, A., Tandon, N., Gupta, P., Hallinan, S., Gao, L., Wiegreffe, S., Alon, U., Dziri, N., Prabhumoye, S., Yang, Y., Gupta, S., Majumder, B. P., Hermann, K., Welleck, S., Yazdanbakhsh, A., & Clark, P. (2023). Self-Refine: Iterative refinement with self-feedback. Advances in Neural Information Processing Systems, 36 (NeurIPS 2023).',
        },
        {
          text: 'Zheng, L., Chiang, W.-L., Sheng, Y., Zhuang, S., Wu, Z., Zhuang, Y., Lin, Z., Li, Z., Li, D., Xing, E. P., Zhang, H., Gonzalez, J. E., & Stoica, I. (2023). Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena. Advances in Neural Information Processing Systems, 36 (NeurIPS 2023).',
        },
        {
          text: 'Panickssery, A., Bowman, S. R., & Feng, S. (2024). LLM evaluators recognize and favor their own generations. Advances in Neural Information Processing Systems, 37 (NeurIPS 2024).',
        },
        {
          text: 'Cambridge University Press & Assessment (2023). Cambridge English Qualifications: A2 Key and B1 Preliminary Handbooks for Teachers.',
        },
      ],
      note: {
        en: 'From 61 references in the B.S. final report and manuscript *Teacher-in-the-Loop LLM Exercise Authoring for Cambridge KET and PET* (MPU, Nov 2026).',
        zh: '节选自澳门理工大学毕设结题报告（61 篇）与在撰手稿《面向剑桥 KET 与 PET 考试的教师在环大模型出题》（拟投 *IEEE TLT*）。',
      },
    },
  ],
};

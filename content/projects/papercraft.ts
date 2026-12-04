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
  subtitle: {
    en: 'A teacher-in-the-loop LLM agent for Cambridge exam-item authoring',
    zh: '面向剑桥 KET / PET 考试的教师在环出题 Agent',
  },
  blurb: {
    en: 'An authoring workspace for Cambridge KET and PET exercises. Deterministic checks enforce handbook rules, and recurring teacher edits distil into rules that take effect only with the teacher’s consent.',
    zh: '面向剑桥 KET / PET 的出题工作台。确定性程序把守手册规格，教师反复做出的修改会被提炼成规则，但只有经教师同意才会生效。',
  },
  period: { en: 'May to November 2026', zh: '2026 年 5 月至 11 月' },
  role: {
    en: 'Sole developer and research design',
    zh: '独立开发与研究设计',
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
    { en: 'Human-in-the-loop', zh: '人工在环' },
    'CEFR',
  ],
  hero: {
    src: '/work/papercraft/system-loop.webp',
    w: 2400,
    h: 1152,
    after: 'Online drafting and offline distillation meet only at the teacher',
    thumb: { src: '/work/papercraft/workspace-generate.webp', w: 2880, h: 1800 },
    alt: {
      en: 'PaperCraft in three parts. Authoring, while the teacher works: the teacher chooses exam, part, topic and grammar; prompt assembly adds accepted rules and a recent-work summary; the model drafts one candidate; program checks test schema, handbook counts, vocabulary, answer-key spread and the key against the passage, and a model reads cloze gaps with the key withheld; a failure is described back, up to three tries; the teacher edits, approves or rejects with a reason. Classroom: approved exercises go to the bank, papers and exports, and class results. Distillation, offline and on a schedule: the edit log feeds a program that counts the same change in three or more drafts; one model words a rule and a second votes three times; refused rules are kept with their reason; the teacher accepts, rewords or rejects, and only accepted rules reach a prompt.',
      zh: 'PaperCraft 分三部分。在线出题时，教师选定考试、题型、话题和语法点，prompt 加入已采纳规则和近期摘要。模型写完初稿后过五道程序检查与盲做完形，失败最多重试三次，最后由教师修改、通过或退回。课堂端承接题库、组卷导出与成绩分析。离线蒸馏定时扫描批改日志，统计三次以上的同类修改，经模型拟定与异厂投票审计后交由教师决定是否采纳。',
    },
  },
  film: {
    src: '/work/papercraft/promo-web.mp4',
    poster: '/work/papercraft/promo-poster.webp',
    title: { en: 'PaperCraft, a 42-second film', zh: 'PaperCraft 宣传片，42 秒' },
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
    figure: '360 / 373',
    fact: {
      en: 'drafts across 14 text-based item types passed specification checks first time (as of 16 October)',
      zh: '份初稿首次通过规格检查（14 种文本题型，截至 10 月 16 日）',
    },
  },
  facts: [
    {
      label: { en: 'Exam parts encoded', zh: '涵盖题型' },
      value: { en: '15 item types (KET 7 · PET 8)', zh: '15 种题型（KET 7 种 · PET 8 种）' },
    },
    {
      label: { en: 'Architecture', zh: '系统架构' },
      value: { en: 'Model inside a 7-stage harness, with one stage human', zh: '七阶段受控框架（harness），教师把守最终裁决' },
    },
    {
      label: { en: 'Draft checks', zh: '质量检查' },
      value: { en: '7 checks per draft, 5 deterministic with no LLM call', zh: '每份初稿过 7 道检查，其中 5 道纯程序校验' },
    },
    {
      label: { en: 'Teacher pilot', zh: '教师试点' },
      value: { en: '2 practising teachers, 3 sessions, October 2026', zh: '2 位一线教师，3 轮试点，2026 年 10 月' },
    },
  ],
  featured: true,
  sections: [
    {
      kind: 'lede',
      body: {
        en: [
          'Teaching two Cambridge KET classes left me fixing the same LLM faults every week. Speed was not the issue; handbook accuracy, level and fresh topics were.',
          'PaperCraft drafts all 15 A2 Key and B1 Preliminary parts, checks each draft with code, and distils recurring edits into rules activated only on consent.',
        ],
        zh: [
          '带两个剑桥 KET 小班时，大模型几秒就能出完练习，但我每周晚上都在反复修同样的毛病。问题不在快慢，而在规格跑偏、难度难控和话题陈旧。',
          'PaperCraft 覆盖 A2 Key 与 B1 Preliminary 读写全部 15 种题型，用程序核对官方规格，并把教师反复做的修改提炼成规则，只经本人同意才生效。',
        ],
      },
    },
    {
      kind: 'metrics',
      heading: { en: 'Four measured numbers from logs and offline tests', zh: '日志与离线评测的四组核心数据' },
      items: [
        {
          value: '360 / 373',
          label: { en: 'first-pass rate, 14 text item types (as of 16 Oct)', zh: '14 种文本题型首次通过（截至 10 月 16 日）' },
          note: { en: '11 more passed on retry', zh: '另有 11 份重试通过' },
        },
        {
          value: '7 → 36',
          unit: { en: 'of 40', zh: '/ 40' },
          label: { en: 'drafts following Teacher A’s word-class rule', zh: '份遵循教师 A 词类规则（关 → 开）' },
          note: { en: 'Holm-corrected; tagger agrees', zh: 'Holm 校正；词性标注器复核' },
        },
        {
          value: '30 → 0',
          unit: { en: 'of 32', zh: '/ 32' },
          label: { en: 'simulated teacher edits, rule refused vs accepted', zh: '份模拟教师仍需修改（拒 → 采）' },
          note: { en: 'countable drafting rule', zh: '写作时可满足的计数标准' },
        },
        {
          value: '31 → 17',
          unit: { en: 'of 84', zh: '/ 84' },
          label: { en: 'length-cued items, prompt rule vs code check', zh: '道长度线索题（prompt → 程序阻断）' },
          note: { en: '2.81 vs 1.06 calls per draft', zh: '调用 2.81 vs 1.06 次 / 份' },
        },
      ],
    },
    {
      kind: 'figure',
      src: '/work/papercraft/workspace-review.webp',
      w: 2880,
      h: 1800,
      alt: {
        en: 'The review step on the Generate page, final build: the draft with its answer key, the expanded "How this was made" list of checks, the rules in force for this draft, a note field, the CEFR vocabulary bar, and the Approve, Reject and Regenerate buttons.',
        zh: '最终版本生成页上的审阅环节：初稿及答案、展开的检查清单、生效规则、备注框、CEFR 词汇条，以及通过、退回和重新生成按钮。',
      },
      caption: {
        en: 'The review workspace (final build, 23 October 2026). Every check, active rule and field edit stays visible before approval.',
        zh: '教师审阅工作台（2026 年 10 月 23 日最终版）。决定通过前，检查结果、生效规则与任意字段修改全都当面可见。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Code settles fixed rules so the teacher settles teaching', zh: '固定规格交给程序，教学判断留给教师' },
      body: {
        en: [
          'The model drafts items and words candidate rules, deterministic code enforces checkable specs, and the teacher settles every pedagogical call.',
          'Five of the seven draft checks call no LLM, checking schema, counts, CEFR wordlists, key spread and passage alignment. Handing decidable checks to a model only adds fluent errors.',
        ],
        zh: [
          '闭环里三方各司其职：模型负责起草初稿和拟定候选规则，确定性代码把守所有可判定的规格，教学取舍全部留给教师。',
          '每份初稿要过七道检查，其中五道不调用大模型，直接校验结构、题量、CEFR 词表、答案分布和原文一致性。把能算清的事交给模型，只会多出说得头头是道的错判。',
        ],
      },
    },
    {
      kind: 'loops',
      heading: { en: 'Online drafting and offline distillation meet only at the teacher', zh: '在线出题与离线蒸馏，只在教师那里汇合' },
      intro: {
        en: [
          'Drafting runs left to right; teacher edits return offline, and only accepted rules re-enter prompt assembly.',
        ],
        zh: [
          '上行从左往右生成初稿，下行离线回收教师改动，只有已采纳规则会重新回到 prompt 组装。',
        ],
      },
      alt: {
        en: 'Two bands. Online, per request: task specification, prompt assembly, generation, deterministic checks, then the teacher\'s decision. Offline, drawn right to left: the edit log feeds distillation, then the audit, then the teacher\'s decision, which returns to prompt assembly as accepted rules.',
        zh: '上下两条带。在线部分依次是任务规格定义、prompt 组装、生成、确定性检查和教师裁决。离线部分从右往左：批改日志进入蒸馏，再经审计交给教师决定，已采纳规则回到 prompt 组装。',
      },
      online: [
        {
          title: { en: 'Task specification', zh: '任务规格' },
          detail: { en: 'exam · part · topic', zh: '考试 · 题型 · 话题' },
        },
        {
          title: { en: 'Prompt assembly', zh: 'prompt 组装' },
          detail: { en: 'this teacher’s rules', zh: '该教师的规则' },
        },
        {
          title: { en: 'Generation', zh: '生成' },
          detail: { en: 'retry · pictures', zh: '自动重试 · 配图' },
        },
        {
          title: { en: 'Checks', zh: '确定性检查' },
          detail: { en: 'schema · handbook · lexis', zh: '结构 · 手册 · 词表' },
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
          detail: { en: 'append-only', zh: '只追加不覆写' },
        },
        {
          title: { en: 'Distil', zh: '蒸馏' },
          detail: { en: '3+ drafts', zh: '至少 3 份初稿' },
        },
        {
          title: { en: 'Audit', zh: '审计' },
          detail: { en: 'other vendor refutes', zh: '异厂模型挑错' },
          tone: 'check',
        },
        {
          title: { en: 'Teacher accepts', zh: '教师决定' },
          detail: { en: 'per teacher', zh: '按教师隔离' },
          tone: 'teacher',
        },
      ],
      bandLabels: {
        online: { en: 'Online · per request', zh: '在线 · 每次请求' },
        offline: { en: 'Offline · scheduled or on demand', zh: '离线 · 定时或手动触发' },
      },
      edgeLabels: {
        corrections: { en: 'every correction', zh: '每次批改' },
        rules: { en: 'accepted rules', zh: '已采纳规则' },
        repair: { en: 'retry, up to 3 calls', zh: '重试，最多 3 次' },
      },
      caption: {
        en: 'The offline band never writes an exercise, and the online band never activates a rule without consent.',
        zh: '离线环不写题，在线环不擅自启用规则，两条路径在教师这一关交汇。',
      },
    },
    {
      kind: 'walkthrough',
      heading: { en: 'One edit turns into a rule across six concrete steps', zh: '一道题的六步闭环：从单次修改到生效规则' },
      intro: {
        en: ['The same A2 Key Reading Part 4 item moves beside each step below.'],
        zh: ['右侧始终是同一道 A2 Key 阅读第 4 部分题目，一步步走到规则生效。'],
      },
      steps: [
        {
          tag: { en: 'Model', zh: '模型' },
          tone: 'model',
          view: 'prompt',
          title: { en: 'Draft', zh: '按规格起草' },
          body: {
            en: 'Prompt carries only A2 Part 4 specs and accepted rules.',
            zh: 'prompt 只带该题型官方规格和这位教师已采纳的规则。',
          },
        },
        {
          tag: { en: 'Program', zh: '程序' },
          tone: 'program',
          view: 'checks',
          title: { en: 'Check', zh: '先跑程序检查' },
          body: {
            en: 'Code checks counts, lexis and key spread; up to three retries.',
            zh: '程序核查题量、词表与答案分布，失败最多重试三次。',
          },
        },
        {
          tag: { en: 'Teacher', zh: '教师' },
          tone: 'teacher',
          view: 'edit',
          title: { en: 'Edit', zh: '改一处干扰项' },
          body: {
            en: 'Teacher replaces “visit” with “drive”; log keeps the diff.',
            zh: '教师把 “visit” 改成 “drive”，日志记下改前改后。',
          },
        },
        {
          tag: { en: 'Offline', zh: '离线' },
          tone: 'offline',
          view: 'distil',
          title: { en: 'Distil', zh: '蒸馏并审计' },
          body: {
            en: 'Three matching edits draft a rule; another vendor votes three times.',
            zh: '同类改动满三份后拟定规则，异厂模型连投三票检验。',
          },
        },
        {
          tag: { en: 'Teacher', zh: '教师' },
          tone: 'teacher',
          view: 'decide',
          title: { en: 'Decide', zh: '教师决定启用' },
          body: {
            en: 'Teacher inspects source edits to accept, reword, rank or refuse.',
            zh: '教师对照改动选择采纳、改写、排序或拒绝。',
          },
        },
        {
          tag: { en: 'Next draft', zh: '下份初稿' },
          tone: 'next',
          view: 'next',
          title: { en: 'Apply', zh: '影响后续出题' },
          body: {
            en: 'Paired tests (40 topics) lifted word-class compliance 27 → 39 and 7 → 36.',
            zh: '40 话题配对测试中，词类遵循率从 27 升至 39（B）与 7 升至 36（A）。',
          },
        },
      ],
    },
    {
      kind: 'table',
      heading: { en: 'Seven draft checks and what each leaves to the teacher', zh: '七道初稿检查与留给教师的判断边界' },
      head: [
        { en: 'Check', zh: '检查项' },
        { en: 'Automated verdict', zh: '自动判定内容' },
        { en: 'Left to teacher judgement', zh: '留给教师判断' },
      ],
      rows: [
        [
          { en: 'JSON schema', zh: '结构校验' },
          { en: 'Whether the output matches the required data shape', zh: '输出是否符合指定数据结构' },
          { en: 'Whether the exercise fits the exam task', zh: '题目是否符合真实考试任务' },
        ],
        [
          { en: 'Handbook specification', zh: '手册规格核查' },
          { en: 'Whether counts and options match the published handbook', zh: '题量与选项是否符合官方手册' },
          { en: 'Whether the answer key is correct', zh: '参考答案是否正确' },
        ],
        [
          { en: 'CEFR vocabulary', zh: 'CEFR 词汇审计' },
          { en: 'Whether at least 90% of content words sit on the level wordlist', zh: '实义词是否至少 90% 在该级别词表内' },
          { en: 'Syntactic complexity', zh: '句法复杂度' },
        ],
        [
          { en: 'Vision inspection', zh: '视觉质量检查' },
          { en: 'Whether a generated picture is usable exam material', zh: '配图是否可用作考试材料' },
          { en: 'Anything about the text', zh: '所有文字内容判断' },
        ],
        [
          { en: 'Answer-key balance', zh: '答案字母分布' },
          { en: 'Permutes option order if answers cluster on one letter', zh: '答案扎堆时重排选项顺序并更新答案字母' },
          { en: 'Whether any single answer is right', zh: '单题答案本身是否成立' },
        ],
        [
          { en: 'Answer against passage', zh: '答案与原文核对' },
          { en: 'Whether each gap’s key matches the completed reference passage', zh: '空格答案是否与完整参考文一致' },
          { en: 'Whether that word is uniquely defensible', zh: '该词是否为唯一说得通的答案' },
        ],
        [
          { en: 'Answer uniqueness (cloze)', zh: '答案唯一性（完形）' },
          { en: 'Whether a blind reader reaches the key and only the key', zh: '盲读模型能否填出且只填出标准答案' },
          { en: 'Whether its reading matches a teacher’s', zh: '模型读法是否与教师一致' },
        ],
      ],
      caption: {
        en: 'Five checks are deterministic code; vision inspection and the post-pilot cloze reader call a model.',
        zh: '五道为纯程序校验；视觉检查与试点后新增的完形盲读检查调用模型。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Structural checks miss answer bugs, so two dedicated guards were added', zh: '结构检查抓不住答案漏洞，因此补了两道专用防护' },
      body: {
        en: [
          'A blind solver and challenger screened 77 banked items and flagged two rival-answer bugs; one held from the text alone (a 4 pm swim notice keyed to “bring your swimsuit” where “in the afternoon” is also true).',
          'On 11 September, 13 of 33 A2 Part 4 drafts keyed all six items A, and prompting left 41 of 72 on A. Deterministic option permutation cleared the next 20 drafts.',
        ],
        zh: [
          '盲做与挑刺双模型筛查 77 道题库题，标出 2 道多解题，其中 1 道看原文即坐实：4 点游泳通知里，「带泳衣」和「下午集合」都对。',
          '9 月 11 日 33 份 A2 Part 4 有 13 份全选 A，靠 prompt 仍有 41 / 72 是 A。改成程序重排选项后，后续 20 份全部均衡。',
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
        zh: '一份 A2 Reading Part 4 初稿顶部的告警条，提示所有答案均为 A，下方是合规抬头与参考全文。',
      },
      caption: {
        en: 'The all-A warning before the permutation fix; skewed keys now rebalance before review.',
        zh: '修复前的全 A 告警；现在选项重排会在教师审阅前自动完成。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Prompt rules lift countable compliance, not per-gap judgement', zh: 'prompt 规则对可计数标准见效，对逐空判断无效' },
      body: {
        en: [
          'Across 40 paired topics per part (rules on vs off), both teachers’ word-class rules changed drafts, confirmed by an independent POS tagger. Per-gap judgement rules did not replicate under a second judge.',
          'Pooled across all eight rules on shared judge verdicts, countable standards rose from 63% to 89%, while judgement rules stayed at 25% to 27% (p < .001 for the split).',
        ],
        zh: [
          '每个题型跑 40 组开关规则配对话题，两位教师的词类规则均带来显著变化，并经纯程序词性标注器复核；需要逐空判断的规则换第二个评判模型后未能复现。',
          '汇总全部八条规则的双模型一致裁定，可计数标准遵循率从 63% 升至 89%，逐空判断类仅从 25% 到 27%（差异 p < .001）。',
        ],
      },
    },
    {
      kind: 'table',
      heading: { en: 'Paired-topic compliance across all eight accepted rules', zh: '八条已采纳规则在配对话题上的遵循数据' },
      head: [
        { en: 'Teacher', zh: '教师' },
        { en: 'Accepted rule', zh: '已采纳规则' },
        { en: 'Off', zh: '关闭' },
        { en: 'On', zh: '开启' },
        { en: 'p, Holm', zh: 'p（Holm）' },
      ],
      rows: [
        [{ en: 'A', zh: 'A' }, { en: 'Spread the gaps over word classes', zh: '各空覆盖不同词类' }, { en: '7 / 40', zh: '7 / 40' }, { en: '36 / 40', zh: '36 / 40' }, { en: '< .001', zh: '< .001' }],
        [{ en: 'B', zh: 'B' }, { en: 'Vary the word classes tested', zh: '考查的词类要有变化' }, { en: '27 / 40', zh: '27 / 40' }, { en: '39 / 40', zh: '39 / 40' }, { en: '.003', zh: '.003' }],
        [{ en: 'A', zh: 'A' }, { en: 'Every distractor ruled out', zh: '每个干扰项都可排除' }, { en: '2 / 39', zh: '2 / 39' }, { en: '16 / 39', zh: '16 / 39' }, { en: '.003', zh: '.003' }],
        [{ en: 'B', zh: 'B' }, { en: 'Re-insert each option and check', zh: '把每个选项代回原文核对' }, { en: '1 / 39', zh: '1 / 39' }, { en: '10 / 39', zh: '10 / 39' }, { en: '.059', zh: '.059' }],
        [{ en: 'A', zh: 'A' }, { en: 'Distractors plausible, same class', zh: '干扰项合理且词类一致' }, { en: '31 / 40', zh: '31 / 40' }, { en: '33 / 40', zh: '33 / 40' }, { en: '1.00', zh: '1.00' }],
        [{ en: 'A', zh: 'A' }, { en: 'No option word repeated', zh: '选项词不重复' }, { en: '30 / 38', zh: '30 / 38' }, { en: '30 / 38', zh: '30 / 38' }, { en: '1.00', zh: '1.00' }],
        [{ en: 'B', zh: 'B' }, { en: 'Every distractor objectively wrong', zh: '每个干扰项都客观错误' }, { en: '6 / 40', zh: '6 / 40' }, { en: '9 / 40', zh: '9 / 40' }, { en: '1.00', zh: '1.00' }],
        [{ en: 'B', zh: 'B' }, { en: 'Options within A2 vocabulary', zh: '选项限于 A2 词汇' }, { en: '35 / 39', zh: '35 / 39' }, { en: '38 / 39', zh: '38 / 39' }, { en: '1.00', zh: '1.00' }],
      ],
      caption: {
        en: 'Exact McNemar tests (Holm-adjusted) scored by judge 1. Both word-class rules hold on judge-2 agreement; row 3 does not (1 of 16 agreed). Denominators below 40 omit unscored pairs.',
        zh: '精确 McNemar 检验（Holm 校正），由第一评判模型打分。两条词类规则经第二模型复核仍成立，第三行 16 组变化仅 1 组一致。分母不足 40 为剔除未打分配对。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Set-level constraints fail in prompts and belong in code checks', zh: '跨选项约束写进 prompt 无效，必须改成程序检查' },
      body: {
        en: [
          'With simulated teachers, a drafting-time rule (two+ function-word keys) dropped edits from 30 / 31 drafts to 0 / 32.',
          'A set-level rule (key never longest) failed in prompts. As a blocking check it cut cues 31 → 17 of 84 (2.81 vs 1.06 calls) and halved edits (3.0 → 1.5), though 25 / 32 drafts still needed fixes.',
        ],
        zh: [
          '模拟教师测试中，写作时可满足的标准（两道以上功能词答案）让需修改初稿从 30 / 31 降至 0 / 32。',
          '「答案不能最长」写进 prompt 无效。改成程序阻断后，线索从 31 降至 17 / 84（2.81 vs 1.06 次），改题减半，仍有 25 / 32 份要改。',
        ],
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Two teachers asked for editing control, not just accept or refuse', zh: '两位试点教师要的是规则控制权，而不止采纳或拒绝' },
      body: {
        en: [
          'In October 2026, two teachers each corrected four drafts, distilled rules and generated two more. Most edits fixed distractors, and both accepted all four rules offered, two distilled from written notes rather than edits.',
          'Teacher A pointed out that accept-or-refuse alone gives no control over wording or conflict priority. Teachers can now reword, rank and toggle rules, and three edge cases found in the pilot now have checks.',
        ],
        zh: [
          '2026 年 10 月，两位一线教师独立完成四改、一蒸馏、两生成。多数修改针对干扰项，系统各提四条规则均获采纳，其中两条来自书面备注而非直接改题。',
          '教师 A 指出，面对成稿规则只能采纳或拒绝，插不上措辞和冲突优先级。现在教师可直接改写、排序和按需开关规则，试点暴露的三类漏检也有了对应检查。',
        ],
      },
    },
    {
      kind: 'evidence',
      heading: { en: 'Tool and offline tests are done; classroom trials come next', zh: '平台与离线评测已完成，多轮课堂实验待开展' },
      intro: {
        en: ['Closed November 2026 with a live platform, pilot and offline tests; classroom trials come next.'],
        zh: ['2026 年 11 月结题，已完成线上平台、试点与离线评测，下一步进课堂。'],
      },
      items: [
        {
          label: { en: 'Authoring and practice, 15 item types, exports', zh: '出题与练习、15 种题型与导出' },
          state: 'shipped',
          detail: {
            en: 'Live with Word, PDF and slide export; 360 / 373 first-pass across 14 text types (16 Oct); 54 regression scripts.',
            zh: '已上线并支持多格式导出。截至 10 月 16 日，14 种文本题型首次通过率 360 / 373；54 个回归脚本护航。',
          },
        },
        {
          label: { en: 'Teacher pilot', zh: '教师试点' },
          state: 'piloted',
          detail: {
            en: 'Two teachers, three sessions; exposed three unchecked edge cases, now covered.',
            zh: '两位一线教师三轮独立使用，发现三个漏检边界并已补齐。',
          },
        },
        {
          label: { en: 'Answer-correctness checks', zh: '答案正确性检查' },
          state: 'piloted',
          detail: {
            en: 'Caught dual-key and all-A drafts; calibrated on 104 blind labels, awaiting teacher panel.',
            zh: '查出多解题与全 A 初稿；已对照 104 道盲标题校准，待教师复核。',
          },
        },
        {
          label: { en: 'Effect of accepted rules on generation', zh: '已采纳规则对生成的影响' },
          state: 'piloted',
          detail: {
            en: 'Word-class rules held over 40 paired topics (Holm, tagger); per-gap rules failed replication.',
            zh: '词类规则在 40 组配对话题经 Holm 与词性标注器复核成立，逐空规则未复现。',
          },
        },
        {
          label: { en: 'Prompt rule versus program check', zh: 'prompt 规则与程序检查' },
          state: 'piloted',
          detail: {
            en: 'Prompt rules closed countable loops (30 → 0 / 32); set cues needed code (31 → 17 / 84).',
            zh: '模拟教师：prompt 规则闭环计数标准（30 → 0 / 32），跨选项线索须交代码（31 → 17 / 84）。',
          },
        },
        {
          label: { en: 'Teacher intervention metric', zh: '教师干预度量' },
          state: 'instrumented',
          detail: {
            en: 'Logs, frozen drafts and randomised withdrawal toggle built for classroom trials.',
            zh: '日志、冻结初稿与随机撤回开关已就绪，待课堂实验检验。',
          },
        },
        {
          label: { en: 'Classical item analysis', zh: '经典项目分析' },
          state: 'instrumented',
          detail: {
            en: 'Difficulty, discrimination and distractor tables built, awaiting class responses.',
            zh: '难度、区分度与干扰项分析已建成，等待真实作答数据。',
          },
        },
      ],
    },
    {
      kind: 'table',
      heading: { en: 'Open limits and the planned classroom study', zh: '已知边界与下一步课堂对照实验设计' },
      head: [
        { en: 'Limit or next step', zh: '边界或下一步' },
        { en: 'Current safeguard and plan', zh: '现有措施与后续方案' },
      ],
      rows: [
        [
          { en: 'Syntactic complexity', zh: '句法复杂度' },
          {
            en: 'Vocabulary audits check wordlists only. A sentence-length warning now flags drafts longer than Cambridge reference texts as an advisory cue, not a CEFR boundary.',
            zh: '词汇审计只核对词表不管句法。现已加入句长提示，初稿句子长于剑桥范文时会亮灯提醒，仅作参考不作等级界线。',
          },
        ],
        [
          { en: 'Judge calibration', zh: '评判模型校准' },
          {
            en: 'Model judges were calibrated against 104 items I labelled blind; next step is validation against an independent panel of teachers.',
            zh: '评判模型目前对照我盲标的 104 道题校准，下一步将由独立教师评审组复核。',
          },
        ],
        [
          { en: 'Multi-session workload study', zh: '多轮减负对照实验' },
          {
            en: 'In-product randomised withdrawal withholds accepted rules on one third of drafts for consenting teachers. Power simulation from pilot rates gives 0.83 power with 8 teachers across four 6-draft sessions for a 20% edit-rate drop.',
            zh: '内置随机撤回开关会在知情同意教师的三分之一初稿上随机关闭规则。按试点修改率模拟，8 位教师 × 4 轮 × 6 份初稿对 20% 降幅具 0.83 检验效能。',
          },
        ],
      ],
      caption: {
        en: 'Default blocking is off for the option-length check (ships as a warning with optional per-part blocking) because flagging a cue cannot by itself author a stronger distractor.',
        zh: '选项长度检查默认作为告警开启、支持按题型切为阻断，因为程序只能标出线索，写不出更好的长干扰项。',
      },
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
        en: 'Selected from the 61 references in the PaperCraft B.S. final report and the manuscript in preparation for *IEEE Transactions on Learning Technologies* (Macao Polytechnic University, November 2026).',
        zh: '节选自 PaperCraft 计算机科学学士毕设结题报告（澳门理工大学，2026 年 11 月，共 61 篇文献）。论文手稿正整理中，拟投稿 *IEEE Transactions on Learning Technologies*（IEEE TLT）。',
      },
    },
  ],
};

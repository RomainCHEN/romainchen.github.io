import type { Project } from '../types';

/**
 * IELTS Coach. The learner-side counterpart to PaperCraft.
 *
 * The page describes the tool and its design. At the owner's request it carries
 * no evidence section and makes no claim about scores or retention.
 */
export const ieltsCoach: Project = {
  slug: 'ielts-coach',
  index: '05',
  title: 'IELTS Coach',
  subtitle: {
    en: 'Agent skill for customised IELTS Speaking and Writing preparation',
    zh: '个性化雅思口语与写作备考 Agent Skill',
  },
  blurb: {
    en: 'An open-source agent skill for IELTS Speaking and Writing built around one constraint: interview the learner first, draft only from their real memories, and compile everything into a local study site.',
    zh: '面向雅思口语和写作的开源 Agent Skill，只守一条铁律：动笔前先访谈学习者，只用本人真实经历起草范文，最后编译成可随时翻阅的本地备考站点。',
  },
  period: { en: 'July 2026', zh: '2026 年 7 月' },
  role: { en: 'Sole developer', zh: '独立开发' },
  discipline: {
    en: 'Instructional design · Agent architecture · Language assessment',
    zh: '教学设计 · Agent 架构 · 语言测评',
  },
  tags: [
    { en: 'Agent skill', zh: 'Agent skill' },
    'MCP',
    'Python',
    { en: 'Rubric alignment', zh: '对照评分标准' },
    { en: 'Open source', zh: '开源' },
  ],
  hero: {
    src: '/work/ielts-coach/cover.webp',
    w: 2400,
    h: 880,
    after: 'Interviewing first puts the learner’s own memories ahead of generation',
    thumb: { src: '/work/ielts-coach/cover-thumb.webp', w: 1248, h: 936 },
    alt: {
      en: 'Architectural diagram of IELTS Coach across three inverted stages: a structured multi-step learner interview capturing personal memories and Task 1 charts in local JSON, rubric calibration to the four public IELTS criteria with an explicit anti-AI tell checklist and MCP vision proxy, and a printable study and sprint summary site.',
      zh: 'IELTS Coach 三步反转架构图：第一步多步网页表单采集个人经历与 Task 1 图表并存为本地 JSON；第二步对照四项雅思公开评分标准、反 AI 套话清单与 MCP 视觉代理校准；第三步编译为可打印备考冲刺站点。',
    },
  },
  links: [
    {
      label: { en: 'Repository', zh: '代码仓库' },
      href: 'https://github.com/RomainCHEN/ielts-coach',
      primary: true,
    },
    {
      label: { en: 'Live summary site demo', zh: '备考总结站点演示' },
      href: 'https://ielts-sprint-puce.vercel.app',
    },
  ],
  chapter: {
    figure: '88 / 100',
    fact: {
      en: 'speaking topics in the Sep–Dec 2026 bank apply to mainland candidates (cut-off 24 Sep; 48 carried over)',
      zh: '个 2026 年 9–12 月季口语话题适用于内地考生（截至 9 月 24 日，其中 48 个沿用上季）',
    },
  },
  facts: [
    {
      label: { en: 'Topic coverage', zh: '话题覆盖' },
      value: { en: '100 speaking topics, zero duplicates', zh: '100 个口语话题，无重复' },
    },
    {
      label: { en: 'Question bank', zh: '题库季度' },
      value: { en: '2026 Sep–Dec season (cut-off 24 Sep)', zh: '2026 年 9–12 月季（截至 9 月 24 日）' },
    },
    { label: { en: 'Version', zh: '版本' }, value: { en: 'v4.0, MIT licensed', zh: 'v4.0，MIT 许可' } },
    {
      label: { en: 'Rubric basis', zh: '评分依据' },
      value: {
        en: 'Public IELTS band descriptors (Writing, May 2023)',
        zh: '雅思公开评分标准（写作，2023 年 5 月版）',
      },
    },
  ],
  featured: true,
  sections: [
    {
      kind: 'lede',
      body: {
        en: [
          'Ask any assistant for an IELTS essay and you get 250 tidy words in four seconds, packed with *Firstly* and *In conclusion*. Under exam pressure, a candidate can only retrieve stories that are actually theirs.',
          'IELTS Coach inverts the workflow: before writing a sentence, it interviews you.',
        ],
        zh: [
          '随便让 AI 写一篇雅思作文，四秒就能拿到 250 个套话齐整的英文词。可到了考场高压下，人能脱口而出的只有真正属于自己的经历。',
          'IELTS Coach 把流程倒了过来：动笔之前，先访谈学习者。',
        ],
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Interviewing first puts the learner’s own memories ahead of generation', zh: '先访谈再生成，把立场和素材留在学习者手里' },
      body: {
        en: [
          'A usable model answer has to satisfy the four public IELTS criteria while staying retrievable months later. Generic prompting covers the rubric and invents details the learner never lived.',
          'Each topic therefore opens with a local multi-step web form instead of chat, so you can think and revise at your own pace. The learner supplies arguments and stories; the model calibrates and polishes.',
        ],
        zh: [
          '真正用得上的范文既要对齐四项雅思公开评分标准，又得让考生几个月后还想得起来。直接让模型编故事，只顾得上前一条。',
          '每个新话题都会先弹出本地多步网页表单，方便按自己节奏思考修改。论点与经历来自学习者，模型只负责对照标准校准和润色。',
        ],
      },
    },
    {
      kind: 'figure',
      src: '/work/ielts-coach/form-filled.webp',
      w: 2460,
      h: 3093,
      alt: {
        en: 'The interview form for the topic Music, filled in with a learner\'s own memories: what they listen to while working, and a song tied to their first interpreting competition.',
        zh: '音乐话题访谈表单，填入学习者工作时常听的曲目以及和第一次交传比赛有关的歌。',
      },
      caption: {
        en: 'Local interview form: asks for a specific afternoon rather than generic opinions, accepts Task 1 charts, and saves answers as JSON.',
        zh: '本地访谈表单：追问具体场景而非泛泛看法，支持上传 Task 1 图表，回答存为 JSON 免重复访谈。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Three architectural choices keep the workflow durable across a season', zh: '三项架构取舍让备考流程经得起整季使用' },
      stack: true,
      body: {
        en: [
          'An explicit anti-AI tell checklist screens drafts for formulaic openings, scare quotes and mechanical linkers, giving the skill checkable rules instead of vague “write naturally” prompts.',
          'Cross-session JSON state reschedules missed days automatically and carries prepared topics over when the exam board rotates its seasonal bank.',
          'A lightweight MCP vision proxy routes Writing Task 1 charts to a dedicated vision endpoint, so learners can keep using any text-only model.',
        ],
        zh: [
          '内置反 AI 套话清单，生成时逐条排查套路开头和机械连接词，比笼统要求「写自然点」更可核查。',
          '跨会话 JSON 状态支持漏练自动重排，换季更新题库时也自动承接沿用话题的既有进度。',
          '自带轻量 MCP 视觉代理，把 Task 1 图表转给独立视觉接口，纯文本主力模型照样能练图表题。',
        ],
      },
    },
    {
      kind: 'figure',
      src: '/work/ielts-coach/html-answer-card.webp',
      w: 760,
      h: 350,
      alt: {
        en: 'A generated answer card in the study document, with highlighted vocabulary and structure notes.',
        zh: '学习文档里的答案卡片，带高亮词汇与结构标注。',
      },
      caption: {
        en: 'Printable answer card with highlighted expressions, built for review months later rather than buried in chat history.',
        zh: '可打印的答案卡片与高亮表达，方便几个月后直接复习，不必翻找聊天记录。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'A validating parser keeps the 100-topic seasonal bank accurate', zh: '带校验的解析脚本守住百题季库的准确度' },
      body: {
        en: [
          'The current bank parses the 2026 September–December PDF (cut-off 24 September): 100 speaking topics, 88 for mainland candidates, with 48 carried over from May–August so earlier prep keeps counting.',
          'On each season rollover, the build script refuses to write if any section count disagrees with the source PDF, blocking silent parser drift before migrating prepared topics.',
        ],
        zh: [
          '当前题库解析自 2026 年 9 至 12 月季 PDF（截至 9 月 24 日），共 100 个口语话题。其中 88 个适用内地考生，48 个沿用自上一季。',
          '换季重解析时，只要任一部分题数与原 PDF 不符，脚本就拒绝写入，防止静默解析出错，随后再自动迁移已准备进度。',
        ],
      },
    },
    {
      kind: 'table',
      heading: { en: 'Sep–Dec 2026 speaking bank by section', zh: '2026 年 9–12 月口语题库分部统计' },
      head: [
        { en: 'Section', zh: '部分' },
        { en: 'Topics', zh: '话题数' },
      ],
      rows: [
        [
          { en: 'Part 1 (new / retained / essential)', zh: 'Part 1（新增 / 沿用 / 必备）' },
          { en: '11 / 17 / 5', zh: '11 / 17 / 5' },
        ],
        [
          { en: 'Part 2 & 3 (new / retained)', zh: 'Part 2 & 3（新增 / 沿用）' },
          { en: '28 / 27', zh: '28 / 27' },
        ],
        [
          { en: 'Non-mainland (Part 1 / Part 2 & 3)', zh: '非内地（Part 1 / Part 2 & 3）' },
          { en: '6 / 6', zh: '6 / 6' },
        ],
        [
          { en: 'Mainland candidates / all', zh: '内地考生 / 全部' },
          { en: '88 / 100', zh: '88 / 100' },
        ],
      ],
      caption: {
        en: '2026 September–December season (cut-off 24 September); 48 topics carried over from May–August 2026.',
        zh: '2026 年 9 至 12 月季（截至 9 月 24 日），其中 48 个话题沿用自 2026 年 5 至 8 月季。',
      },
    },
    {
      kind: 'prose',
      heading: { en: 'Preparation compiles into a phone-ready site instead of a chat log', zh: '备考结果编译成手机可翻的站点，不再沉在聊天记录里' },
      body: {
        en: [
          'At the end of a cycle, the skill builds a static study site: countdown stats, personal story cards, Task 1 and Task 2 templates, a red-flagged coverage review and a searchable expression bank.',
          'The week before the exam you open it on a phone instead of scrolling chat history. Everything stays local by default; the live demo uses a fictional learner.',
        ],
        zh: [
          '一轮练习结束后，工具会把全部记录编译成静态站点：倒计时统计、个人故事卡、Task 1 与 Task 2 模板、标红的未练话题覆盖图，以及可检索表达库。',
          '考前一周在手机上就能直接翻阅，数据默认留在本地。公开演示站使用的是虚构学习者资料。',
        ],
      },
    },
    {
      kind: 'refs',
      heading: { en: 'Design and specification references', zh: '设计与标准参考文献' },
      items: [
        {
          text: 'IELTS Partners (British Council, IDP: IELTS Australia, & Cambridge University Press & Assessment). (2023). IELTS Writing and Speaking Band Descriptors (Public Version, May 2023).',
          href: 'https://ielts.org/organisations/ielts-for-organisations/ielts-scoring-in-detail',
        },
        {
          text: 'Slamecka, N. J., & Graf, P. (1978). The generation effect: Delineation of a phenomenon. Journal of Experimental Psychology: Human Learning and Memory, 4(6), 592–604.',
          href: 'https://doi.org/10.1037/0278-7393.4.6.592',
        },
        {
          text: 'Symons, C. S., & Johnson, B. T. (1997). The self-reference effect in memory: A meta-analysis. Psychological Bulletin, 121(3), 371–394.',
          href: 'https://doi.org/10.1037/0033-2909.121.3.371',
        },
        {
          text: 'Anthropic. (2024). Model Context Protocol (MCP) Open Specification.',
          href: 'https://modelcontextprotocol.io',
        },
      ],
      note: {
        en: 'Public assessment rubrics, cognitive-psychology motivation for drawing material from the learner rather than generic templates, and the protocol specification used by the vision proxy.',
        zh: '包含雅思公开评分标准、支撑「从学习者本人经历取材」的认知心理学文献，以及视觉代理遵循的 MCP 协议规范。',
      },
    },
  ],
};

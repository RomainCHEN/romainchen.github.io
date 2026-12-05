/**
 * Interface text the IELTS Coach body adds. Prose on the page comes from
 * content/projects/ielts-coach.ts unchanged, and every recorded line comes
 * from lib/worlds/ielts-session.ts; only the body's own labels, notes and
 * captions live here.
 */
export const S = {
  /** The comparison. */
  draftTag: { en: 'Stock essay phrases', zh: '常见套话' },
  ownTag: { en: 'Recorded answer', zh: '实录答案' },
  interview: { en: 'interview first', zh: '先访谈' },
  strikeNote: { en: 'Struck out by ', zh: '按清单划掉：' },
  ownNote: { en: 'Highlighted details come from the form', zh: '高亮细节出自访谈表单' },

  /** The journey. */
  journey: { en: 'Scroll the session', zh: '滚动看一次会话' },
  steps: { en: 'session', zh: '会话' },
  stage: { en: 'Session screen', zh: '会话画面' },
  tools: { en: 'tool calls', zh: '次工具调用' },
  toolOne: { en: 'tool call', zh: '次工具调用' },
  did: {
    open: {
      en: 'Reads the state files, dry-runs the season migration, proposes the day’s topic.',
      zh: '读取状态文件，预演换季迁移，并给出今天的话题。',
    },
    discover: {
      en: 'Serves a local form for the cue card; the answers come back as JSON.',
      zh: '为这道题打开本地表单，回答存为 JSON。',
    },
    answer: {
      en: 'Writes the answer into the study document, then counts its words.',
      zh: '把答案写进学习文档，并核对词数。',
    },
    revise: {
      en: 'Rewrites the closing sentence the learner found too memorised.',
      zh: '学习者觉得结尾像背出来的，随即改写那一句。',
    },
  },
  card: { en: 'Answer card in the study document', zh: '学习文档中的答案卡' },
  form: { en: 'Topic discovery form', zh: '话题访谈表单' },

  /** The bank. */
  filters: { en: 'Filter the bank', zh: '筛选题库' },
  all: { en: 'All 100', zh: '全部 100' },
  part1: { en: 'Part 1', zh: 'Part 1' },
  part23: { en: 'Part 2 & 3', zh: 'Part 2 & 3' },
  fresh: { en: 'New this season', zh: '本季新题' },
  retained: { en: 'Carried over', zh: '沿用上季' },
  mainlandNote: { en: 'applies to mainland candidates', zh: '适用内地考生' },
  outsideNote: { en: 'outside the mainland', zh: '非内地' },
  readyNote: { en: 'in the demo learner’s coverage review', zh: '演示学习者已准备' },
  shownCount: { en: 'of the topics shown apply to mainland candidates', zh: '个适用于内地考生' },
  topics: { en: 'topics', zh: '个话题' },
  hoverHint: { en: 'Hover, focus or tap a square to read its topic.', zh: '悬停、聚焦或点击方格查看话题名。' },
  grid: { en: 'Speaking bank', zh: '口语题库' },

  /** The three choices, on the back of each card. */
  choice1: { en: 'Every rule can be checked', zh: '每条规则都可核查' },
  choice2: { en: 'Progress follows the bank', zh: '进度跟着题库走' },
  choice3: { en: 'A text-only model can see a chart', zh: '纯文本模型也能看图' },
  choiceFiles: { en: 'Source', zh: '对应文件' },

  /** The generated site. */
  sitePages: { en: 'Pages', zh: '页面' },
  siteLive: { en: 'Built by build_summary_site.py for the demo learner', zh: '由 build_summary_site.py 为演示学习者生成' },
  tablet: { en: 'tablet', zh: '平板' },
  phone: { en: 'phone', zh: '手机' },

  /** Device alt text. */
  tabletAlt: { en: 'iPad view', zh: 'iPad 视图' },
  phoneAlt: { en: 'iPhone view', zh: 'iPhone 视图' },
  phoneScroll: { en: 'Study site page, scrolls vertically', zh: '备考站点页面，可上下滚动' },

  /** The architecture diagram. */
  archCaption: { en: 'IELTS Coach’s own architecture diagram', zh: 'IELTS Coach 项目自己的架构图' },
} as const satisfies Record<string, { en: string; zh: string } | Record<string, { en: string; zh: string }>>;

type Lang = { en: string; zh: string };

/**
 * One block of the architecture diagram: its number and title, the headline
 * and the line under it, the card it shows, and the two notes under the card.
 */
type ArchBlock = {
  n: string;
  title: Lang;
  head: Lang;
  line: Lang;
  card: {
    kicker?: Lang;
    quote?: Lang;
    note?: Lang;
    /** Rubric criteria, each a term and what it does. */
    pairs?: { lead: Lang; text: Lang }[];
    bullets?: Lang[];
  };
  notes: Lang[];
};

/**
 * The three stages of the project's own architecture diagram, in its words.
 * The English is transcribed from the diagram (public/work/ielts-coach/cover.webp,
 * drawn by ieltsCoverSvg in scripts/build-assets.mjs); the diagram's stage
 * titles are its three headings here.
 */
export const ARCH: ArchBlock[] = [
  {
    n: '01',
    title: { en: 'Learner interview', zh: '学习者访谈' },
    head: { en: 'Structured memory capture', zh: '结构化记忆采集' },
    line: { en: 'Multi-step local web form instead of open chat', zh: '用多步本地网页表单取代开放式聊天' },
    card: {
      kicker: { en: 'PART 2 CUE CARD · PERSONAL EPISODE', zh: 'PART 2 题目卡 · 个人经历' },
      quote: {
        en: '“A song tied to a specific afternoon or memory”',
        zh: '「一首与某个具体的下午或记忆相连的歌」',
      },
      note: {
        en: 'Learner input: first interpreting contest rehearsal; stance, concrete sensory detail & Task 1 chart upload.',
        zh: '学习者输入：先是口译比赛彩排；立场、具体的感官细节，以及 Task 1 图表上传。',
      },
    },
    notes: [
      { en: '→ Persisted per topic in local JSON', zh: '→ 按话题存入本地 JSON' },
      { en: '→ 48 retained topics migrate across seasons', zh: '→ 48 个沿用话题跨季迁移' },
    ],
  },
  {
    n: '02',
    title: { en: 'Calibration', zh: '校准' },
    head: { en: 'Rubric alignment in your voice', zh: '用你自己的语气对齐评分标准' },
    line: {
      en: 'Model polishes & calibrates; never invents the story',
      zh: '模型只润色和校准，从不编造经历',
    },
    card: {
      pairs: [
        {
          lead: { en: 'TR / TA · BAND 7.0+', zh: 'TR / TA · BAND 7.0+' },
          text: { en: 'Anchored in learner episodes', zh: '锚定在学习者的亲身经历上' },
        },
        {
          lead: { en: 'CC · COHESION', zh: 'CC · 连贯与衔接' },
          text: { en: 'Bans mechanical linkers', zh: '禁用机械的连接词' },
        },
        {
          lead: { en: 'LR · LEXICAL RESOURCE', zh: 'LR · 词汇资源' },
          text: { en: 'Retrievable collocations', zh: '随时能取用的搭配' },
        },
        {
          lead: { en: 'GRA · GRAMMAR RANGE', zh: 'GRA · 语法范围' },
          text: { en: 'Screens out AI dash habits', zh: '筛掉 AI 式的破折号习惯' },
        },
      ],
    },
    notes: [
      { en: '→ Explicit anti-AI tell checklist enforced', zh: '→ 强制执行反 AI 痕迹清单' },
      { en: '→ MCP vision proxy for Task 1 chart reading', zh: '→ 用 MCP 视觉代理读 Task 1 图表' },
    ],
  },
  {
    n: '03',
    title: { en: 'Artefact', zh: '产物' },
    head: { en: 'Printable study & sprint site', zh: '可打印的备考与冲刺站点' },
    line: { en: 'Built for the final week before the exam', zh: '为考前最后一周而建' },
    card: {
      kicker: { en: 'GENERATED STUDY MODULES', zh: '生成的备考模块' },
      bullets: [
        {
          en: 'Speaking sprint story cards & highlighted phrases',
          zh: '口语冲刺故事卡与高亮表达',
        },
        {
          en: 'Task 1 & Task 2 calibrated structural templates',
          zh: 'Task 1 与 Task 2 的校准结构模板',
        },
        {
          en: 'Coverage heat-map flagging untouched topics in red',
          zh: '覆盖热力图，没碰过的话题标红',
        },
      ],
    },
    notes: [
      { en: '→ Adaptive rescheduling when a day is missed', zh: '→ 缺了一天就自动重排' },
      { en: '→ Local-first privacy; one-click static export', zh: '→ 本地优先保护隐私；一键导出静态站点' },
    ],
  },
];

/**
 * Interface text the IELTS Coach body adds. Prose on the page comes from
 * content/projects/ielts-coach.ts unchanged, and every recorded line comes
 * from lib/worlds/ielts-session.ts; only the body's own labels, notes and
 * captions live here.
 */
export const S = {
  /** The comparison. */
  draftTag: { en: 'Stock essay phrases', zh: '套话范文' },
  ownTag: { en: 'The recorded answer', zh: '录制中的答案' },
  interview: { en: 'interview first', zh: '先访谈' },
  strikeNote: { en: 'struck out by', zh: '被这份清单划掉：' },
  ownNote: { en: 'highlighted expressions come from the form', zh: '高亮的表达出自访谈表单' },

  /** The journey. */
  journey: { en: 'Scroll the season', zh: '滚动看这一季' },
  steps: { en: 'session', zh: '会话' },
  stage: { en: 'the session’s screen', zh: '会话画面' },
  tools: { en: 'tool calls', zh: '次工具调用' },
  did: {
    open: {
      en: 'Reads the state files, dry-runs the season migration, proposes the day’s topic.',
      zh: '读状态文件，演练换季迁移，给出今天的话题。',
    },
    discover: {
      en: 'Serves a local form for the cue card; the answers come back as JSON.',
      zh: '为这道题开一个本地表单，回答以 JSON 收回来。',
    },
    answer: {
      en: 'Writes the answer into the study document, then counts its words.',
      zh: '把答案写进学习文档，再数一遍词数。',
    },
    revise: {
      en: 'Rewrites the closing sentence the learner found too memorised.',
      zh: '学习者觉得结尾像背的，换掉那一句。',
    },
  },
  card: { en: 'answer card in the study document', zh: '学习文档中的答案卡' },
  form: { en: 'topic discovery form', zh: '话题访谈表单' },

  /** The bank. */
  filters: { en: 'Filter the bank', zh: '筛选题库' },
  all: { en: 'All 100', zh: '全部 100' },
  part1: { en: 'Part 1', zh: 'Part 1' },
  part23: { en: 'Part 2 & 3', zh: 'Part 2 & 3' },
  fresh: { en: 'New this season', zh: '本季新题' },
  retained: { en: 'Carried over', zh: '沿用上季' },
  mainlandNote: { en: 'applies to mainland candidates', zh: '适用内地考生' },
  outsideNote: { en: 'outside the mainland', zh: '非内地' },
  readyNote: { en: 'in the demo learner’s coverage review', zh: '演示学习者已经准备' },
  shownCount: { en: 'of the topics shown apply to mainland candidates', zh: '个适用于内地考生' },
  topics: { en: 'topics', zh: '个话题' },
  hoverHint: { en: 'Hover, focus or tap a square to read its topic.', zh: '悬停、聚焦或点按格子，读出话题名。' },
  grid: { en: 'Speaking bank', zh: '口语题库' },

  /** The three choices, on the back of each card. */
  choice1: { en: 'Every rule can be checked', zh: '每条都能核对' },
  choice2: { en: 'Progress follows the bank', zh: '进度跟着题库走' },
  choice3: { en: 'A text-only model can see a chart', zh: '纯文本模型也能看图' },
  choiceFiles: { en: 'where it lives', zh: '写在哪个文件' },

  /** The generated site. */
  sitePages: { en: 'Pages', zh: '页面' },
  siteLive: { en: 'Built by build_summary_site.py for the demo learner', zh: '由 build_summary_site.py 为演示学习者生成' },

  /** Device alt text. */
  tabletAlt: { en: 'the page on an iPad', zh: '同一页在 iPad 上' },
  phoneAlt: { en: 'the page on an iPhone', zh: '同一页在 iPhone 上' },
  phoneScroll: { en: 'Study site page, scrolls vertically', zh: '备考站点页面，可上下滚动' },
} as const satisfies Record<string, { en: string; zh: string } | Record<string, { en: string; zh: string }>>;

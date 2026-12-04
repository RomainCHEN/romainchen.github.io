import type { L, Locale, StatementMark } from './types';

export const SITE = {
  url: 'https://romain.is-a.dev',
  name: 'Zeming (Romain) Chen',
  nameZh: '陈泽铭',
  email: 'contact@z-chen.dev',
  /**
   * Analytics is off until a domain is configured. Set this to a Plausible
   * (or self-hosted Umami) host and the script tag appears; leave it empty and
   * nothing is loaded, so the site ships with no third-party requests and no
   * cookie banner.
   */
  analytics: {
    plausibleDomain: '',
    plausibleHost: 'https://plausible.io',
  },
} as const;

export const ROLE_LINE: L = {
  en: 'Undergraduate, dual degree in Translation and Computer Science, Guangdong University of Foreign Studies & Macao Polytechnic University',
  zh: '广东外语外贸大学（翻译学）与澳门理工大学（计算机科学）双学位本科在读',
};

export const RESEARCH_INTERESTS: L<string>[] = [
  { en: 'Human–AI complementarity in education', zh: '教育场景中的人机互补' },
  { en: 'Learning analytics', zh: '学习分析' },
  { en: 'Teacher-facing tools', zh: '教师端教学工具' },
  { en: 'Language assessment', zh: '语言测评' },
  { en: 'Human-centred AI', zh: '以人为本的人工智能' },
  { en: 'Agent design & evaluation', zh: 'Agent 设计与评估' },
  { en: 'Self-improving agent loops', zh: '自演进 Agent 闭环' },
];

export const SOCIAL: { label: string; href: string; handle: string }[] = [
  { label: 'GitHub', href: 'https://github.com/RomainCHEN', handle: 'RomainCHEN' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zaamingcan', handle: 'zaamingcan' },
  { label: 'sspai', href: 'https://sspai.com/u/f60fywrz', handle: 'Matrix 作者' },
  { label: 'Instagram', href: 'https://instagram.com/zaaming.can', handle: 'zaaming.can' },
];

/**
 * UI strings. Content strings live with their content; this dictionary is only
 * for chrome, navigation, buttons, labels.
 */
export const UI = {
  nav: {
    work: { en: 'Work', zh: '作品' },
    about: { en: 'About', zh: '关于' },
    cv: { en: 'CV', zh: '简历' },
  },
  skipToContent: { en: 'Skip to content', zh: '跳至正文' },
  toggleTheme: { en: 'Toggle colour scheme', zh: '切换配色' },
  switchLang: { en: '中文', zh: 'EN' },
  switchLangLabel: { en: 'Switch to Chinese', zh: 'Switch to English' },
  menu: { en: 'Menu', zh: '菜单' },
  selectedWork: { en: 'Selected work', zh: '精选作品' },
  allWork: { en: 'All work', zh: '全部作品' },
  interests: { en: 'Research interests', zh: '研究兴趣' },
  currently: { en: 'Currently', zh: '近期进展' },
  index: { en: 'Index', zh: '目录' },
  contents: { en: 'Contents', zh: '本页目录' },
  role: { en: 'Role', zh: '角色' },
  period: { en: 'Period', zh: '时间' },
  facts: { en: 'At a glance', zh: '概览' },
  nextProject: { en: 'Next', zh: '下一篇' },
  prevProject: { en: 'Previous', zh: '上一篇' },
  adjacent: { en: 'Adjacent case studies', zh: '相邻作品' },
  downloadCv: { en: 'Download CV (PDF)', zh: '下载简历（PDF）' },
  downloadCvZh: { en: 'Chinese résumé (PDF)', zh: '中文简历（PDF）' },
  lastUpdated: { en: 'Last updated', zh: '最近更新' },
  notFoundTitle: { en: 'No such page', zh: '页面不存在' },
  /*
   * The 404 heading as a corrected draft: `draft` is the wrong wording, struck
   * through in red, and `fix` is written in above it. Together with `lead`,
   * the correction reads as `notFoundTitle`.
   */
  notFoundDraft: {
    lead: { en: 'No', zh: '页面' },
    draft: { en: 'page is exist', zh: '不在存' },
    fix: { en: 'such page', zh: '不存在' },
  },
  notFoundBody: {
    en: 'That address is wrong, or the page has moved. Everything else is in the index below.',
    zh: '链接有误，或者页面已经移走。下方的目录仍可正常浏览。',
  },
  evidenceStates: {
    shipped: { en: 'In use', zh: '已投入使用' },
    piloted: { en: 'Small-scale result', zh: '已有小规模结果' },
    instrumented: { en: 'Built, no data yet', zh: '已建成，暂无数据' },
    collecting: { en: 'Running, no results yet', zh: '数据收集中，尚无结果' },
    designed: { en: 'Designed, not run', zh: '方案已定，尚未开展' },
    planned: { en: 'Planned', zh: '规划中' },
  },
  cognitiveLoad: { en: 'Cognitive load', zh: '认知负荷' },
  sourceTitle: { en: 'Source title', zh: '原片名' },
  humanTitle: { en: 'Human translator', zh: '人工译者' },
  machineTitle: { en: 'Literal / LLM default', zh: '字面直译 / 模型默认输出' },
  fullSize: { en: 'Full sheet', zh: '查看完整原图' },
  what: { en: 'What it does', zh: '具体做法' },
  why: { en: 'Why it matters', zh: '研究考量' },
  contactInvite: { en: 'Get in touch', zh: '联系我' },
  copyEmail: { en: 'Copy email', zh: '复制邮箱' },
  copied: { en: 'Copied', zh: '已复制' },
  playVideo: { en: 'Watch film', zh: '播放短片' },
  runChecks: { en: 'Run checks', zh: '运行检查' },
  resetChecks: { en: 'Reset', zh: '重置' },
  showLayer: { en: 'Layers', zh: '标注层' },
  layerNames: {
    groups: { en: 'Thought groups', zh: '意群' },
    weak: { en: 'Weak forms', zh: '弱读' },
    nucleus: { en: 'Nucleus', zh: '调核' },
    tone: { en: 'Tone', zh: '语调' },
    link: { en: 'Linking', zh: '连读' },
  },
  currentSection: { en: 'On this page', zh: '本页位置' },
  evidence: { en: 'Evidence status', zh: '实证进度' },
  glossGroup: { en: 'Glossed terms', zh: '带行间译文的词' },
  readCase: { en: 'Read case study', zh: '阅读案例' },
  pcRunChecks: { en: 'Run checks again', zh: '再检一次' },
  pcStage: {
    en: 'PaperCraft review workspace: an A2 Key Reading Part 4 draft clears four program checks, the teacher changes option C from “visit” to “drive”, and a proposed rule arrives for approval.',
    zh: 'PaperCraft 审阅工作台：一份 A2 Key 阅读第 4 部分初稿通过四项程序检查，教师把选项 C 从 “visit” 改成 “drive”，系统据此提炼出候选规则交由教师决定。',
  },
  pcStageOperable: {
    en: 'Interactive PaperCraft review workspace: run the program checks, then accept or refuse the proposed rule.',
    zh: '可交互的 PaperCraft 审阅工作台：运行程序检查后，由你决定是否采纳候选规则。',
  },
  walkthroughSteps: { en: 'Steps of the teacher loop', zh: '教师闭环的步骤' },
  ieStage: {
    en: 'IELTS Coach demo: two memories from a fictional learner’s form (film photography and Hangzhou) feed a Part 2 answer, an expression enters the bank, and the coverage map marks prepared topics.',
    zh: 'IELTS Coach 演示：虚构学习者表单里的胶片摄影与杭州两条经历进入 Part 2 范文，文中表达收入表达库，覆盖图同步点亮已准备的话题。',
  },
  ieStageOperable: {
    en: 'Interactive IELTS Coach demo: inspect the learner form, the drafted answer, and the seasonal topic coverage map.',
    zh: '可交互的 IELTS Coach 演示：查看访谈表单、据此生成的范文，以及悬停可见话题名的本季覆盖图。',
  },
  ieReplay: { en: 'Replay demo', zh: '重播演示' },
  ieCoverage: { en: 'Speaking topics this season, by part', zh: '本季口语话题分布' },
  ieCoverageHint: { en: 'Point at a square to inspect its topic.', zh: '指向任意方格查看对应话题。' },
  iePrepared: { en: 'prepared', zh: '已准备' },
  ieNotPrepared: { en: 'not yet prepared', zh: '未准备' },
  ieSitePages: { en: 'Pages of the generated study site', zh: '生成站点的页面' },
  ieShot: { en: 'Generated page preview; scrolls horizontally on narrow screens.', zh: '生成页面预览，窄屏可左右滑动。' },
  ieFictionNote: {
    en: 'Generated by ielts-coach for a fictional demo learner; all personal details are invented.',
    zh: '由 ielts-coach 为虚构演示学习者生成，全部个人细节均为编造。',
  },
} as const;

export function t(dict: L, locale: Locale): string {
  return dict[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'zh' : 'en';
}

/** Locale-prefixed path helper. Trailing slash matches the export config. */
export function path(locale: Locale, ...segments: string[]): string {
  const parts = segments.filter(Boolean);
  return `/${locale}${parts.length ? `/${parts.join('/')}` : ''}/`;
}

/**
 * The opening statement, one string per display line.
 *
 * `[word|gloss]` is a word that carries its reading in the other language,
 * shown above it and exchanged with it on hover or tap. `*text*` is italic.
 * `‖` opens a breath gap, where a breath bar is drawn. A non-breaking space
 * ( ) keeps two words on one line. lib/statement.ts parses this; the
 * components never hold a word of it.
 */
export const STATEMENT: L<string[]> = {
  en: [
    'I design [interfaces|界面]',
    'for working and [learning|学习] with\u00a0AI,',
    'keeping [judgement|判断] with the person.',
  ],
  zh: [
    '我设计[界面|interfaces]，',
    '让人与 AI 一起工作、[学习|learning]，',
    '把[判断|judgement]留给人。',
  ],
};

/**
 * The marks on the statement, each on the word that earns it, named by that
 * word. A breath gap draws its own bar and needs no entry here.
 *
 * `correction` is the red pen under the word the sentence lands on; `link` is
 * a linking arc between two words that run together; `contour` is a tone
 * contour under a word, over the share of it in `span`. A mark naming a word
 * the statement does not contain fails `npm test`.
 */
export const STATEMENT_MARKS: L<StatementMark[]> = {
  en: [
    { kind: 'correction', on: 'person' },
    { kind: 'link', from: 'working', to: 'and' },
    { kind: 'contour', on: 'AI', tone: 'fall-rise' },
  ],
  zh: [
    { kind: 'correction', on: '人', nth: 2 },
    { kind: 'contour', on: '工作', tone: 'fall' },
  ],
};

/** The line under the statement: who is saying it. */
export const IDENTITY_LINE: L = {
  en: 'Dual-degree undergraduate in Translation Studies (Guangdong University of Foreign Studies) and Computer Science (Macao Polytechnic University); my work focuses on human-centred HCI with AI and agents.',
  zh: '广东外语外贸大学（翻译学）与澳门理工大学（计算机科学）双学位本科生，关注以人为本的人机交互，平时在做让人与 AI、agent 协作的工具。',
};

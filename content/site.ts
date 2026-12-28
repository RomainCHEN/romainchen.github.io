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
  en: 'Dual-degree undergraduate in Translation Studies (Guangdong University of Foreign Studies) and Computer Science (Macao Polytechnic University)',
  zh: '广东外语外贸大学翻译学、澳门理工大学计算机科学双学位本科生',
};

export const RESEARCH_INTERESTS: L<string>[] = [
  { en: 'Human–AI complementarity in education', zh: '教育中的人机互补' },
  { en: 'Learning analytics', zh: '学习分析' },
  { en: 'Teacher-facing tools', zh: '教师端工具' },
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
  skipToContent: { en: 'Skip to content', zh: '跳到正文' },
  toggleTheme: { en: 'Colour scheme', zh: '明暗模式' },
  switchLang: { en: '中文', zh: 'EN' },
  switchLangLabel: { en: 'Switch to Chinese', zh: '切换到英文' },
  menu: { en: 'Menu', zh: '菜单' },
  selectedWork: { en: 'Selected work', zh: '精选作品' },
  allWork: { en: 'All work', zh: '全部作品' },
  shelf: { en: 'Five projects, one line.', zh: '五个项目，同一条主线。' },
  allProjects: { en: 'All five projects & index', zh: '查看全部五个项目与索引' },
  interests: { en: 'Research interests', zh: '研究方向' },
  currently: { en: 'Currently', zh: '近况' },
  index: { en: 'Index', zh: '项目目录' },
  contents: { en: 'Contents', zh: '本页目录' },
  role: { en: 'Role', zh: '职责' },
  /** The label of the role line in a case study's head. */
  roleLabel: { en: 'Role', zh: '角色' },
  period: { en: 'Period', zh: '时间' },
  whatIDid: { en: 'What I did', zh: '我做了什么' },
  facts: { en: 'At a glance', zh: '项目概览' },
  nextProject: { en: 'Next', zh: '下一篇' },
  prevProject: { en: 'Previous', zh: '上一篇' },
  adjacent: { en: 'Adjacent case studies', zh: '前后项目' },
  downloadCv: { en: 'Download CV (PDF)', zh: '下载英文简历（PDF）' },
  downloadCvZh: { en: 'Chinese résumé (PDF)', zh: '下载中文简历（PDF）' },
  lastUpdated: { en: 'Updated', zh: '更新于' },
  notFoundTitle: { en: 'This page is not here', zh: '这个页面找不到了' },
  /*
   * The 404 heading as a corrected draft: `draft` is the crossed-out first
   * thought, struck through in red, and `fix` is written in above it. Together
   * with `lead`, the correction reads as `notFoundTitle`.
   */
  notFoundDraft: {
    lead: { en: 'This page', zh: '这个页面' },
    draft: { en: 'should be here', zh: '应该在这里' },
    fix: { en: 'is not here', zh: '找不到了' },
  },
  notFoundBody: {
    en: 'Wrong address, or the page has moved.',
    zh: '地址有误，或页面已移走。',
  },
  evidenceStates: {
    shipped: { en: 'In use', zh: '已上线使用' },
    completed: { en: 'Completed', zh: '已完成' },
    piloted: { en: 'Small-scale result', zh: '有小规模实测' },
    instrumented: { en: 'Built, no data yet', zh: '已建成，待收数据' },
    collecting: { en: 'Running, no results yet', zh: '数据收集中' },
    designed: { en: 'Designed, not run', zh: '方案已定，未开展' },
    planned: { en: 'Planned', zh: '计划中' },
  },
  cognitiveLoad: { en: 'Cognitive load', zh: '认知负荷' },
  sourceTitle: { en: 'Source title', zh: '原片名' },
  humanTitle: { en: 'Human translator', zh: '人工译名' },
  machineTitle: { en: 'Literal / LLM default', zh: '直译或模型默认输出' },
  fullSize: { en: 'Full sheet', zh: '查看完整原图' },
  what: { en: 'What it does', zh: '怎么做' },
  why: { en: 'Why it matters', zh: '为什么这么做' },
  contactInvite: { en: 'Write to me', zh: '欢迎来信' },
  copyEmail: { en: 'Copy email', zh: '复制邮箱' },
  copied: { en: 'Copied', zh: '已复制' },
  playVideo: { en: 'Watch film', zh: '观看短片' },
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
  currentSection: { en: 'Current section', zh: '当前位置' },
  evidence: { en: 'Evidence status', zh: '实证进度' },
  glossGroup: { en: 'Glossed terms', zh: '双语批注' },
  readCase: { en: 'Read case study', zh: '阅读案例' },
  pcRunChecks: { en: 'Run checks again', zh: '重新检查' },
  pcStage: {
    en: 'PaperCraft review workspace: an A2 Key Reading Part 4 draft clears four code checks, the teacher changes option C from “visit” to “drive”, and a proposed rule arrives for approval.',
    zh: 'PaperCraft 审阅工作台：一份 A2 Key 阅读第 4 部分初稿通过四项程序校验后，教师将选项 C 从 “visit” 改为 “drive”，系统据此提炼候选规则交由教师决定。',
  },
  pcStageOperable: {
    en: 'Interactive PaperCraft workspace: run the code checks, then accept or refuse the proposed rule.',
    zh: '可交互的 PaperCraft 审阅工作台：先运行程序校验，再决定采纳还是拒绝候选规则。',
  },
  walkthroughSteps: { en: 'Steps of the teacher loop', zh: '教师闭环步骤' },
  ieStage: {
    en: 'IELTS Coach demo: two memories from a fictional learner’s form (film photography and Hangzhou) shape a Part 2 answer, an expression enters the bank, and the coverage map lights up prepared topics.',
    zh: 'IELTS Coach 演示：虚构学习者表单里的胶片摄影与杭州两条经历进入 Part 2 范文，文中表达同步存入表达库，覆盖图也点亮了已准备话题。',
  },
  ieStageOperable: {
    en: 'Interactive IELTS Coach demo: browse the learner form, the drafted answer, and the seasonal topic coverage map.',
    zh: '可交互的 IELTS Coach 演示：查看访谈表单、据此起草的范文，以及悬停可看话题名的本季覆盖图。',
  },
  ieReplay: { en: 'Replay demo', zh: '重播演示' },
  ieCoverage: { en: 'Speaking topics this season, by part', zh: '本季口语话题分布' },
  ieCoverageHint: {
    en: 'Select a square for its topic.',
    zh: '点选方格查看话题。',
  },
  iePrepared: { en: 'prepared', zh: '已准备' },
  ieNotPrepared: { en: 'not yet prepared', zh: '未准备' },
  ieSitePages: { en: 'Generated study site pages', zh: '备考站点页面' },
  ieShot: { en: 'Page preview; scrolls sideways on small screens.', zh: '页面预览，窄屏可横滑。' },
  ieFictionNote: {
    en: 'Fictional demo learner.',
    zh: '虚构演示数据。',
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
    '我设计人与 AI 协作的[界面|interfaces]，',
    '用于工作与[学习|learning]，',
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
  en: 'Dual-degree undergraduate in Translation Studies at Guangdong University of Foreign Studies and Computer Science at Macao Polytechnic University. My projects and research sit in human-centred HCI with AI and agents.',
  zh: '在广东外语外贸大学读翻译学，在澳门理工大学读计算机科学。我关注以人为本的人机交互，平时做让人与 AI、agent 协作的工具和研究。',
};

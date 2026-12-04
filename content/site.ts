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
  zh: '广东外语外贸大学（翻译学）× 澳门理工大学（计算机科学）双学位本科在读',
};

export const RESEARCH_INTERESTS: L<string>[] = [
  { en: 'Human–AI complementarity in education', zh: '教育场景中的人机互补' },
  { en: 'Learning analytics', zh: '学习分析' },
  { en: 'Teacher-facing tools', zh: '教师端教学工具' },
  { en: 'Language assessment', zh: '语言测评' },
  { en: 'Human-centered AI', zh: '以人为本的人工智能' },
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
  currently: { en: 'Currently', zh: '当前进展' },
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
   * through in red, and `fix` is written in above it. The draft is deliberately
   * a learner's error; the fix together with `lead` reads as `notFoundTitle`.
   * Placeholders for the copy pass.
   */
  notFoundDraft: {
    lead: { en: 'No', zh: '页面' },
    draft: { en: 'page is exist', zh: '不在存' },
    fix: { en: 'such page', zh: '不存在' },
  },
  notFoundBody: {
    en: 'The address is wrong, or something moved. The index below still works.',
    zh: '链接有误或页面已迁移，可通过下方目录继续浏览。',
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
  what: { en: 'What it does', zh: '功能说明' },
  why: { en: 'Why it matters for the research', zh: '研究考量' },
  /*
   * Placeholders for the redesign, listed in its pull request for the copy
   * pass to rewrite. Each is short because each sits on a control.
   */
  contactInvite: { en: 'Write to me', zh: '欢迎来信' },
  copyEmail: { en: 'Copy address', zh: '复制邮箱' },
  copied: { en: 'Copied', zh: '已复制' },
  playVideo: { en: 'Play the film', zh: '播放宣传片' },
  runChecks: { en: 'Run the checks', zh: '运行检查' },
  resetChecks: { en: 'Start again', zh: '重新开始' },
  showLayer: { en: 'Layers', zh: '标注层' },
  layerNames: {
    groups: { en: 'Thought groups', zh: '意群' },
    weak: { en: 'Weak forms', zh: '弱读' },
    nucleus: { en: 'Nucleus', zh: '调核' },
    tone: { en: 'Tone', zh: '语调' },
    link: { en: 'Linking', zh: '连读' },
  },
  chooseTitle: { en: 'Choose a title', zh: '选择片名' },
  chooseOperation: { en: 'Choose an operation', zh: '选择图式操作' },
  fillMap: { en: 'Fill the map', zh: '填色' },
  mapStates: {
    all: { en: 'All topics', zh: '全部话题' },
    applies: { en: 'Mainland candidates', zh: '适用内地考生' },
    carried: { en: 'Carried over', zh: '沿用上一季' },
  },
  currentSection: { en: 'On this page', zh: '本页位置' },
  evidence: { en: 'Evidence so far', zh: '实证进度' },
  glossGroup: { en: 'Words with a translation', zh: '带译文的词' },
  readCase: { en: 'Read the case study', zh: '阅读案例' },
  pcRunChecks: { en: 'Run the checks again', zh: '重新运行检查' },
  pcStage: {
    en: 'The PaperCraft review workspace. An A2 Key Reading Part 4 draft passes four program checks, the teacher changes option C from “visit” to “drive”, and a rule learned from such edits arrives for the teacher to accept.',
    zh: 'PaperCraft 的审阅工作台。一份 A2 Key 阅读第 4 部分的初稿通过四项程序检查，教师把选项 C 从 “visit” 改成 “drive”，系统据此学到的规则送到教师面前，由教师决定是否采用。',
  },
  pcStageOperable: {
    en: 'The PaperCraft review workspace, operable. Run the checks, then decide on the proposed rule.',
    zh: '可以操作的 PaperCraft 审阅工作台。运行检查之后，由你决定是否采用系统提出的规则。',
  },
  walkthroughSteps: { en: 'Steps of the teacher loop', zh: '教师闭环的步骤' },
  ieStage: {
    en: 'IELTS Coach. A fictional demo learner’s interview form gives two memories, film photography and Hangzhou, which land in a Part 2 answer; its expression “it struck a chord with me” goes into the expression bank, and the study site’s coverage map lights the topics prepared.',
    zh: 'IELTS Coach。虚构演示学习者的访谈表单里有两条个人素材，胶片摄影和杭州，它们进入一篇 Part 2 范文；范文里的表达 “it struck a chord with me” 收进表达库，备考站点的题库覆盖图点亮已准备的话题。',
  },
  ieStageOperable: {
    en: 'IELTS Coach, operable: the interview, the answer built from it, and the season’s coverage map, whose topics are named on hover or focus.',
    zh: '可以操作的 IELTS Coach：访谈、据此写出的范文，以及本季题库覆盖图，悬停或聚焦格子会显示话题名。',
  },
  ieReplay: { en: 'Play it again', zh: '再演示一次' },
  ieCoverage: { en: 'Speaking topics this season, by section', zh: '本季口语话题，按部分排列' },
  ieCoverageHint: { en: 'Point at a square to see its topic.', zh: '指向一个格子，查看它对应的话题。' },
  iePrepared: { en: 'prepared', zh: '已准备' },
  ieNotPrepared: { en: 'not yet prepared', zh: '还没准备' },
  ieSitePages: { en: 'Pages of the generated study site', zh: '生成站点的页面' },
  ieShot: { en: 'Screenshot of the generated page; scrolls sideways on a narrow screen.', zh: '生成页面的截图，窄屏上可以左右滚动。' },
  ieFictionNote: {
    en: 'Generated by ielts-coach for its fictional demo learner. Every profile detail is invented.',
    zh: '由 ielts-coach 为虚构的演示学习者生成，个人信息全部是虚构的。',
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
 * ( ) keeps two words on one line. lib/statement.ts parses this; the
 * components never hold a word of it.
 *
 * Placeholder copy for the copy pass (Website Runner, candidate two).
 */
export const STATEMENT: L<string[]> = {
  en: [
    'I design [interfaces|界面]',
    'for working and [learning|学习] with AI,',
    'keeping [judgement|判断] with the person.',
  ],
  zh: ['我设计[界面|interfaces]，', '让人与 AI 一起工作、[学习|learning]，', '把[判断|judgement]留给人。'],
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

/** The line under the statement: who is saying it. Placeholder copy for the copy pass. */
export const IDENTITY_LINE: L = {
  en: 'Dual-degree student at Guangdong University of Foreign Studies (Translation) & Macao Polytechnic University (CS), studying human-centred HCI and AI agents.',
  zh: '广东外语外贸大学翻译学与澳门理工大学计算机科学双学位本科生，研究以人为本的人机交互，关注人机协作中的学习与判断。',
};

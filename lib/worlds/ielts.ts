import bank from './ielts-bank.json';

/**
 * IELTS Coach's stage: the interview, a model answer built from it, and the
 * study site it ends in.
 *
 * Sources, all from the ielts-coach repository:
 * - the learner is the repository's fictional demo learner,
 *   tests/fixtures/demo/user_profile.json (hometown Hangzhou, hobbies
 *   badminton and film photography, plans a Master's in sustainability);
 * - the expression "it struck a chord with me · 引起共鸣" on the Part 2 card
 *   "An Interesting Video", and the hub's figures (3 practice days, 3
 *   highlighted expressions), are from the site build_summary_site.py
 *   generated for that learner (.scratch/assets/ielts/site/);
 * - the topic names are references/question_bank_complete.json, written to
 *   ielts-bank.json by .scratch/wp5/bank.py.
 *
 * The answer sentence is the site's illustration of how a memory lands in an
 * answer, written around the demo learner's own profile entries; the stage
 * labels the learner as fictional.
 */
export const IE_FORM = {
  head: 'Topic discovery · about you',
  fields: [
    { label: 'Hometown', value: 'Hangzhou', chip: 'Hangzhou' },
    { label: 'Hobbies', value: 'badminton, film photography', chip: 'film photography' },
    { label: 'Plans', value: 'Master’s in sustainability abroad' },
  ],
  fiction: 'Fictional demo learner',
} as const;

export const IE_ANSWER = {
  head: 'Part 2 · An Interesting Video',
  /** Text runs; `from` marks a memory pulled from the form, `hl` the banked expression. */
  runs: [
    { text: 'I came across a short documentary about ' },
    { text: 'film photography', from: 'film photography' },
    { text: ' in the old lanes of ' },
    { text: 'Hangzhou', from: 'Hangzhou' },
    { text: ', and honestly, ' },
    { text: 'it struck a chord with me', hl: true },
    { text: '.' },
  ],
  bankHead: 'Expression bank',
  expression: 'it struck a chord with me',
  meaning: '引起共鸣',
} as const;

export const IE_HUB = {
  title: 'IELTS 冲刺中心',
  sub: 'Target Band 7.0 / 6.5',
  stats: [
    { n: '3', label: '练习天数' },
    { n: '3', label: '亮点表达' },
  ],
  grid: 'Season bank · 88 topics for mainland candidates',
} as const;

/** The bank's sections in the order the coverage review lists them. */
export const IE_SECTIONS: { key: string; mainland: boolean; label: { en: string; zh: string } }[] = [
  { key: 'part1_new', mainland: true, label: { en: 'Part 1 new', zh: 'Part 1 新题' } },
  { key: 'part23_new', mainland: true, label: { en: 'Part 2&3 new', zh: 'Part 2&3 新题' } },
  { key: 'part1_retained', mainland: true, label: { en: 'Part 1 retained', zh: 'Part 1 保留题' } },
  { key: 'part1_essential', mainland: true, label: { en: 'Part 1 essentials', zh: 'Part 1 万年老题' } },
  { key: 'part23_retained', mainland: true, label: { en: 'Part 2&3 retained', zh: 'Part 2&3 保留题' } },
  { key: 'part1_nonmainland', mainland: false, label: { en: 'Part 1 outside the mainland', zh: 'Part 1 非内地' } },
  { key: 'part23_nonmainland', mainland: false, label: { en: 'Part 2&3 outside the mainland', zh: 'Part 2&3 非内地' } },
];

export type BankTopic = { id: string; en: string; zh: string };
export const IE_BANK = bank as { season: string; cutoff: string; sections: { key: string; topics: BankTopic[] }[] };

/**
 * The topics the demo learner has prepared, as the generated coverage review
 * marks them (review.html, class "ok"): Music, Hometown, An Interesting Video.
 */
export const IE_DONE = new Set(['part1_retained:retained-1', 'part1_essential:essential-3', 'part23_retained:retained-2']);

/** The generated study site's pages, screenshotted at 1280 wide (public/work/ielts-coach/site-*.webp). */
export const IE_SITE_PAGES = [
  { key: 'index', src: '/work/ielts-coach/site-index.webp', title: 'IELTS 冲刺中心', label: { en: 'Sprint hub', zh: '冲刺中心' } },
  { key: 'sprint', src: '/work/ielts-coach/site-sprint.webp', title: 'IELTS 口语最后冲刺', label: { en: 'Speaking sprint', zh: '口语冲刺' } },
  { key: 'review', src: '/work/ielts-coach/site-review.webp', title: 'IELTS 备考复盘', label: { en: 'Coverage review', zh: '备考复盘' } },
  { key: 'task2', src: '/work/ielts-coach/site-task2.webp', title: 'IELTS Writing Task 2 模板速查', label: { en: 'Task 2 templates', zh: 'Task 2 模板' } },
] as const;
export const IE_SITE_SIZE = { w: 1280, h: 820 } as const;

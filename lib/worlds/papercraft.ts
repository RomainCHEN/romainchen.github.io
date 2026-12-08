import type { L } from '@/content/types';

/**
 * PaperCraft's teacher loop, as its review workspace shows it.
 *
 * The Cambridge exam item itself (passage, gap and options) is English
 * assessment material and stays in English in both locales. Tool chrome,
 * workflow states, audit notes and button labels are bilingual so Chinese
 * readers can follow the workspace without switching languages mid-card.
 *
 * English strings follow the live research page (fyp.z-chen.dev/research,
 * "The teacher loop, followed through one exercise") and the review workspace
 * screenshot (public/research/workspace-review-2026-10-23.png).
 */
export const PC_DRAFT = {
  window: {
    en: 'A2 Key Reading · Part 4 · Travel & holidays',
    zh: 'A2 Key 阅读 · 第 4 部分 · 旅行与假期',
  } as L,
  exam: 'A2 Key',
  part: {
    en: 'Reading Part 4 · Travel & holidays',
    zh: '阅读第 4 部分 · 旅行与假期',
  } as L,
  badges: {
    en: ['A2 Key', 'Cloze MC'],
    zh: ['A2 Key', '完形单选'],
  } as L<readonly [string, string]>,
  draft: { en: 'draft #1', zh: '初稿 #1' } as L,
  nextDraft: { en: 'draft #2', zh: '初稿 #2' } as L,
  passage: ['Every summer, many families ', '(1)', ' to a small island near the coast. They go there by boat…'],
  options: [
    { letter: 'A', text: 'travel', key: true },
    { letter: 'B', text: 'come' },
    { letter: 'C', text: 'visit', edit: 'drive' },
  ],
  keyLabel: { en: 'key', zh: '答案' } as L,
  editLog: {
    when: { en: 'Edit log · 27 Oct, 15:05', zh: '批改日志 · 10 月 27 日 15:05' } as L,
    what: { en: 'changed question 1 option C', zh: '修改第 1 题选项 C' } as L,
    from: '“visit”',
    to: '“drive”',
  },
} as const;

/** What the prompt carries for the first draft. */
export const PC_PROMPT = {
  head: { en: 'In the prompt', zh: 'prompt 输入' } as L,
  spec: {
    en: 'Handbook specification for A2 Reading Part 4 · six gaps, three options each',
    zh: 'A2 阅读第 4 部分官方手册规格 · 共 6 空，每空 3 个选项',
  } as L,
  rules: {
    en: 'Rules this teacher accepted · ',
    zh: '该教师已采纳的规则 · ',
  } as L,
  rulesNote: {
    en: 'applied only after acceptance',
    zh: '仅在采纳后生效',
  } as L,
} as const;

/** The deterministic program checks the draft passes before review. */
export const PC_CHECKS: readonly { name: L; detail: L }[] = [
  {
    name: { en: 'Question count', zh: '题量核查' },
    detail: { en: '6 of 6', zh: '6 / 6 题' },
  },
  {
    name: { en: 'Gap numbering', zh: '空格编号' },
    detail: { en: 'gaps (1) to (6)', zh: '空格 (1) 至 (6)' },
  },
  {
    name: { en: 'Key matches passage', zh: '答案与原文一致' },
    detail: { en: 'each key fits its gap', zh: '每空答案贴合上下文' },
  },
  {
    name: { en: 'Key letter spread', zh: '答案字母分布' },
    detail: { en: 'balanced, no repeating pattern', zh: '分布均衡，无重复规律' },
  },
];

/** The trace panel's heading in the review workspace. */
export const PC_TRACE: L = { en: 'How this was made', zh: '生成与校验记录' };

/** The failure message a check sends back with the original task. */
export const PC_RETRY: L = {
  en: 'on failure: PREVIOUS ATTEMPT FAILED VALIDATION: “The passage has 5 gaps for 6 questions…”',
  zh: '失败重试时回传校验报错：“短文仅有 5 个空格，与 6 道题不符……”',
};

/** The rule a pilot teacher accepted, as the proposal card shows it. */
export const PC_RULE = {
  lead: { en: 'Learned from your edits', zh: '从你的批改中归纳' } as L,
  awaiting: { en: 'awaiting your decision', zh: '待你确认' } as L,
  pending: { en: 'awaiting a pilot teacher’s decision', zh: '待试点教师确认' } as L,
  accepted: { en: 'accepted · in force', zh: '已采纳 · 生效中' } as L,
  declined: { en: 'declined', zh: '已拒绝' } as L,
  pilot: { en: 'accepted by a pilot teacher · in force', zh: '试点教师已采纳 · 生效中' } as L,
  text: {
    en: '“Across the six gaps, vary the tested word classes so the exercise includes nouns, adjectives, prepositions or other lexico-grammatical items, not only verbs or gerunds.”',
    zh: '「6 个空格应覆盖不同词类，包含名词、形容词、介词或其他词汇语法项，不只考查动词或动名词。」',
  } as L,
  source: {
    en: 'accepted by a pilot teacher · A2 Reading Part 4',
    zh: '试点教师已采纳 · A2 阅读第 4 部分',
  } as L,
  accept: { en: 'Start using this', zh: '开始采用' } as L,
  reword: { en: 'Reword first', zh: '先改写' } as L,
  refuse: { en: 'No thanks', zh: '暂不用' } as L,
  change: { en: 'Change', zh: '修改决定' } as L,
} as const;

/** The three exercises whose edits the offline distiller groups into one shape. */
export const PC_EVIDENCE: readonly L[] = [
  { en: 'exercise 1 · question 1 option C', zh: '练习 1 · 第 1 题选项 C' },
  { en: 'exercise 2 · option B', zh: '练习 2 · 选项 B' },
  { en: 'exercise 3 · option A', zh: '练习 3 · 选项 A' },
];

export const PC_EVIDENCE_NOTE: L = {
  en: 'grouped as one field shape · same exam part · 3 distinct exercises',
  zh: '归为同类字段改动 · 同一题型 · 3 份不同练习',
};

export const PC_AUDIT = {
  head: { en: 'Second model, three votes', zh: '异厂模型三票审计' } as L,
  result: { en: 'majority → queued for the teacher', zh: '多数通过 → 推送给教师确认' } as L,
} as const;

/** The next draft lists the rules it used. */
export const PC_NEXT = {
  head: { en: 'Your rules used', zh: '本稿生效的教师规则' } as L,
  rule: { en: 'Vary the tested word classes across the six gaps', zh: '6 个空格考查的词类要有变化' } as L,
} as const;

/**
 * The paired offline result for this teacher's word-class rule, as the next
 * draft's card reports it: drafts following it, of 40 paired topics, with the
 * rule off and on (content/projects/papercraft.ts, rule B in the table).
 */
export const PC_RESULT = { off: 27, on: 39, of: 40 } as const;

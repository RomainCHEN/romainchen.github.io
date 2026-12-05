/**
 * PaperCraft's teacher loop, as its review workspace shows it.
 *
 * Every string here is product copy, quoted from the live research page
 * (fyp.z-chen.dev/research, "The teacher loop, followed through one
 * exercise", src/components/research/LoopWalkthrough.tsx in the PaperCraft
 * repo) and the review workspace screenshot
 * (public/research/workspace-review-2026-10-23.png). It is the artefact, so
 * it is not translated; the steps' own explanations, which are the site's
 * words, are bilingual and live in the case study
 * (content/projects/papercraft.ts, the walkthrough section).
 */
export const PC_DRAFT = {
  window: 'A2 Key Reading · Part 4 · Travel & holidays',
  exam: 'A2 Key',
  part: 'Reading Part 4 · Travel & holidays',
  badges: ['A2 Key', 'Cloze MC'],
  draft: 'draft #1',
  nextDraft: 'draft #2',
  passage: ['Every summer, many families ', '(1)', ' to a small island near the coast. They go there by boat…'],
  options: [
    { letter: 'A', text: 'travel', key: true },
    { letter: 'B', text: 'come' },
    { letter: 'C', text: 'visit', edit: 'drive' },
  ],
  keyLabel: 'key',
  editLog: { when: 'Edit log · 27 Oct, 15:05', what: 'changed question 1 option C', from: '“visit”', to: '“drive”' },
} as const;

/** What the prompt carries for the first draft. */
export const PC_PROMPT = {
  head: 'In the prompt',
  spec: 'Handbook specification for A2 Reading Part 4 · six gaps, three options each',
  rules: 'Rules this teacher accepted · ',
  rulesNote: 'applied only after acceptance',
} as const;

/** The deterministic program checks the draft passes before review. */
export const PC_CHECKS = [
  { name: 'Question count', detail: '6 of 6' },
  { name: 'Gap numbering', detail: 'gaps (1) to (6)' },
  { name: 'Key matches passage', detail: 'each key fits its gap' },
  { name: 'Key letter spread', detail: 'balanced, no repeating pattern' },
] as const;

/** The trace panel's heading in the review workspace. */
export const PC_TRACE = 'How this was made';

/** The failure message a check sends back with the original task. */
export const PC_RETRY = 'on failure: PREVIOUS ATTEMPT FAILED VALIDATION: “The passage has 5 gaps for 6 questions…”';

/** The rule a pilot teacher accepted, as the proposal card shows it. */
export const PC_RULE = {
  lead: 'Learned from your edits',
  awaiting: 'awaiting your decision',
  pending: 'awaiting a pilot teacher’s decision',
  accepted: 'accepted · in force',
  declined: 'declined',
  pilot: 'accepted by a pilot teacher · in force',
  text: '“Across the six gaps, vary the tested word classes so the exercise includes nouns, adjectives, prepositions or other lexico-grammatical items, not only verbs or gerunds.”',
  source: 'accepted by a pilot teacher · A2 Reading Part 4',
  accept: 'Start using this',
  reword: 'Reword first',
  refuse: 'No thanks',
  change: 'Change',
} as const;

/** The three exercises whose edits the offline distiller groups into one shape. */
export const PC_EVIDENCE = [
  'exercise 1 · question n option C',
  'exercise 2 · question n option B',
  'exercise 3 · question n option A',
] as const;

export const PC_EVIDENCE_NOTE = 'grouped as one field shape · same exam part · 3 distinct exercises';
export const PC_AUDIT = { head: 'Second model, three votes', result: 'majority → queued for the teacher' } as const;

/** The next draft lists the rules it used. */
export const PC_NEXT = {
  head: 'Your rules used',
  rule: 'Vary the tested word classes across the six gaps',
  result: 'Offline, 40 paired topics: drafts following it rose from 27 to 39',
} as const;

/**
 * The paired offline result for this teacher's word-class rule, as the next
 * draft's card reports it: drafts following it, of 40 paired topics, with the
 * rule off and on (content/projects/papercraft.ts, rule B in the table).
 */
export const PC_RESULT = { off: 27, on: 39, of: 40 } as const;

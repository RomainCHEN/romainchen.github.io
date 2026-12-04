/**
 * PaperCraft's teacher loop, as its review workspace shows it.
 *
 * Every string here is product copy, quoted from the live research page
 * (fyp.z-chen.dev/research, "The teacher loop, followed through one
 * exercise") and the review workspace screenshot
 * (public/research/workspace-review-2026-10-23.png in the PaperCraft repo).
 * It is the artefact, so it is not translated; the steps' own explanations,
 * which are the site's words, are bilingual and live in the case study.
 */
export const PC_DRAFT = {
  window: 'A2 Key Reading · Part 4 · Travel & holidays',
  badges: ['A2 Key', 'Cloze MC'],
  draft: 'draft #1',
  passage: ['Every summer, many families ', '(1)', ' to a small island near the coast. They go there by boat…'],
  options: [
    { letter: 'A', text: 'travel', key: true },
    { letter: 'B', text: 'come' },
    { letter: 'C', text: 'visit', edit: 'drive' },
  ],
  editLog: { when: 'Edit log · 27 Oct, 15:05', what: 'changed question 1 option C “visit” → “drive”' },
} as const;

/** The deterministic program checks the draft passes before review. */
export const PC_CHECKS = [
  { name: 'Question count', detail: '6 of 6' },
  { name: 'Gap numbering', detail: 'gaps (1) to (6)' },
  { name: 'Key matches passage', detail: 'each key fits its gap' },
  { name: 'Key letter spread', detail: 'balanced, no repeating pattern' },
] as const;

/** The failure message a check sends back with the original task. */
export const PC_RETRY = 'PREVIOUS ATTEMPT FAILED VALIDATION: “The passage has 5 gaps for 6 questions…”';

/** The rule a pilot teacher accepted, as the proposal card shows it. */
export const PC_RULE = {
  head: 'Learned from your edits · awaiting your decision',
  inForceHead: 'Your rules used for this draft',
  text: '“Across the six gaps, vary the tested word classes so the exercise includes nouns, adjectives, prepositions or other lexico-grammatical items, not only verbs or gerunds.”',
  accept: 'Start using this',
  reword: 'Reword first',
  refuse: 'No thanks',
  inForce: 'In force',
} as const;

/** The three exercises whose edits the offline distiller groups into one shape. */
export const PC_EVIDENCE = [
  'exercise 1 · question 1 option C',
  'exercise 2 · question 3 option B',
  'exercise 3 · question 2 option A',
] as const;

export const PC_EVIDENCE_NOTE = 'grouped as one field shape (question n option) · same exam part · 3 distinct exercises';
export const PC_AUDIT = 'Second model, three votes · majority → queued for the teacher';

/** The next draft lists the rules it used. */
export const PC_NEXT = {
  draft: 'draft #2',
  head: 'Your rules used',
  rule: 'Vary the tested word classes across the six gaps',
} as const;

/**
 * The paired offline result for the other pilot teacher's word-class rule,
 * the one the home page leads with: drafts following it, of 40 paired topics,
 * with the rule off and on (content/projects/papercraft.ts, metrics).
 */
export const PC_RESULT = { off: 7, on: 36, of: 40 } as const;

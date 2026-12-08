import { IE_BANK, IE_DONE, IE_SECTIONS, type BankTopic } from '@/lib/worlds/ielts';
import { IE_SESSION_CARD, IE_SESSION_TURNS, type SessionMoment } from '@/lib/worlds/ielts-session';

export type Cell = {
  key: string;
  topic: BankTopic;
  section: string;
  mainland: boolean;
  carried: boolean;
  done: boolean;
};

/** The 100 topics of the Sep–Dec 2026 bank, mainland sections first. */
export const CELLS: Cell[] = IE_BANK.sections.flatMap((section) => {
  const meta = IE_SECTIONS.find((s) => s.key === section.key);
  return section.topics.map((topic) => ({
    key: `${section.key}:${topic.id}`,
    topic,
    section: section.key,
    mainland: meta?.mainland ?? false,
    carried: 'carried' in topic && topic.carried === true,
    done: IE_DONE.has(`${section.key}:${topic.id}`),
  }));
});

export type FilterKey = 'all' | 'part1' | 'part23' | 'new' | 'retained';

export function matches(cell: Cell, filter: FilterKey): boolean {
  switch (filter) {
    case 'all':
      return true;
    case 'part1':
      return cell.section.startsWith('part1');
    case 'part23':
      return cell.section.startsWith('part23');
    case 'new':
      return cell.section.endsWith('_new');
    case 'retained':
      return cell.carried;
  }
}

/**
 * The draft's stock phrases, quoted from the project's own anti-AI list
 * (ielts-coach, references/answer-formats.md, "Anti-AI-Flavor Rules"), with
 * the replacement it gives for each.
 */
export const TELLS: { phrase: string; instead: string }[] = [
  { phrase: 'In today’s modern society…', instead: 'a specific statement about the topic' },
  { phrase: 'This essay will discuss…', instead: 'state the position directly' },
  { phrase: 'Firstly… Secondly… Finally…', instead: 'reference, substitution, natural flow' },
  { phrase: 'It is noteworthy that…', instead: 'state the point directly' },
  { phrase: 'Not only… but also… (twice or more)', instead: 'vary the emphasis' },
  { phrase: 'In conclusion… (a word-for-word repeat)', instead: 'close without repeating' },
];

/**
 * The learner's paragraph, as the recorded answer (lib/worlds/ielts-session.ts,
 * IE_SESSION_CARD.paragraphs[2]); `from` marks details traced back to the
 * interview form's answers for the "where" question.
 */
export const OWN = {
  paragraph: IE_SESSION_CARD.paragraphs[2],
  from: ['West Lake', 'Hefang Street', 'Longjing village', 'waited almost an hour'],
} as const;

export type Choice = {
  key: 'checklist' | 'state' | 'vision';
  files: string[];
  code: string;
};

/**
 * The three architectural choices. Code is quoted from the ielts-coach
 * repository: references/answer-formats.md, scripts/state_manager.py and
 * scripts/migrate_season.py, scripts/vision_mcp_server.py.
 */
export const CHOICES: Choice[] = [
  {
    key: 'checklist',
    files: ['references/answer-formats.md'],
    code: 'AI pattern        → what to do instead\n“It is noteworthy…  → state the point directly\nFirstly, Secondly… → reference, substitution',
  },
  {
    key: 'state',
    files: ['scripts/state_manager.py', 'scripts/migrate_season.py'],
    code: 'migrating 2026-05-08 -> 2026-09-12\n  topics_completed: 3 carried over,\n  1 retired, 1 untouched',
  },
  {
    key: 'vision',
    files: ['scripts/vision_mcp_server.py'],
    code: 'Tool(\n  name="analyze_image",\n  description="Analyze an image file using a\n    vision-capable LLM …")',
  },
];

export type Moment = {
  key: SessionMoment;
  files: string;
  tools: number;
  seconds: number;
};

/** What the recorded session touched at each moment, from IE_SESSION_TURNS. */
const TOUCHED: Record<SessionMoment, string> = {
  open: 'progress.json',
  discover: 'topic_form_server.py',
  answer: 'ielts_answers.html',
  revise: 'ielts_answers.html',
};

export const MOMENTS: Moment[] = IE_SESSION_TURNS.map((turn) => ({
  key: turn.moment,
  files: TOUCHED[turn.moment],
  tools: turn.lines.filter((line) => line.role === 'tool').length,
  seconds: Math.round(turn.durationMs / 1000),
}));

/** mm:ss for a turn that runs over a minute. */
export function clock(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

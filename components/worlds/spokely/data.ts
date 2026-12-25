import type { L } from '@/content/types';

/**
 * Spokely's demo score, as the studio draws it.
 *
 * Source: src/lib/demo.ts in the Spokely repository (DEMO_SCORE: two
 * paragraphs, six thought groups, 37 words). Each token's marks are what
 * Spokely's own `tokenCues` (src/lib/score/cues.ts) returns for that score
 * under FLOW_LAYERS, so the rules the studio applies after the model are
 * already applied: `neverWeak` keeps "can" full, `isWeakable` keeps "here"
 * full, and no word carries more than two dimensions. Links are drawn only
 * where demo.ts declares them.
 *
 * The script is a fictional example (the studio labels it so), and it is
 * English in both locales.
 */
export type Tone = 'fall' | 'rise' | 'fall-rise' | 'rise-fall' | 'level';
export type Pause = 'none' | 'micro' | 'breath' | 'beat';
export type LinkKind = 'liaison' | 'rlink';

export interface Token {
  t: string;
  /** Drawn as a weak form. */
  weak?: true;
  /** The group's nucleus: bold, with the tone contour under it. */
  nucleus?: true;
  /** The anchor: semibold, with a hollow dot. */
  anchor?: true;
  /** An arc from this word to the next. */
  link?: LinkKind;
  /** Joined to the word before it (the chunks layer). */
  join?: true;
  /** The stressed syllable, tinted. */
  peak?: string;
}

export interface Group {
  tokens: Token[];
  tone: Tone;
  pause: Pause;
}

export const SCORE: Group[][] = [
  [
    {
      tone: 'fall-rise',
      pause: 'micro',
      tokens: [{ t: 'Hi,' }, { t: "I'm", weak: true }, { t: 'Maya,', nucleus: true }],
    },
    {
      tone: 'fall',
      pause: 'breath',
      tokens: [
        { t: 'and', weak: true, link: 'liaison' },
        { t: "I'm", weak: true },
        { t: 'a', weak: true, join: true },
        { t: 'senior', peak: 'sen' },
        { t: 'finance', anchor: true, peak: 'fi' },
        { t: 'major', link: 'rlink', peak: 'ma' },
        { t: 'at', weak: true },
        { t: 'NYU.', nucleus: true },
      ],
    },
  ],
  [
    {
      tone: 'fall',
      pause: 'breath',
      tokens: [
        { t: 'Most', link: 'liaison' },
        { t: 'of', weak: true, link: 'liaison' },
        { t: 'us', weak: true },
        { t: 'can' },
        { t: 'write', anchor: true },
        { t: 'the', weak: true },
        { t: 'words.', nucleus: true },
      ],
    },
    {
      tone: 'fall',
      pause: 'breath',
      tokens: [
        { t: 'The', weak: true },
        { t: 'hard', anchor: true },
        { t: 'part' },
        { t: 'is', weak: true },
        { t: 'the', weak: true },
        { t: 'delivery.', nucleus: true },
      ],
    },
    {
      tone: 'fall-rise',
      pause: 'micro',
      tokens: [
        { t: "We're", weak: true },
        { t: 'not' },
        { t: 'here' },
        { t: 'to', weak: true },
        { t: 'erase' },
        { t: 'your', weak: true, link: 'rlink' },
        { t: 'accent;', nucleus: true },
      ],
    },
    {
      tone: 'fall',
      pause: 'breath',
      tokens: [
        { t: "we're", weak: true },
        { t: 'here' },
        { t: 'to', weak: true },
        { t: 'shape', anchor: true },
        { t: 'the', weak: true },
        { t: 'line.', nucleus: true },
      ],
    },
  ],
];

/**
 * The printed lines of a paragraph, as Spokely's sentenceLines
 * (src/lib/score/sentence-lines.ts) sets them: a line closes after a group
 * whose last word ends a sentence or ends with a semicolon or colon, and the
 * paragraph's end closes its last line. Each line is a run of groups. The
 * demo script has no abbreviations ("Dr.", "etc."), so the studio's
 * abbreviation check never applies to it.
 */
const SENTENCE_END = /[.!?…]$/u;
const CLAUSE_END = /[;:]$/u;
const CLOSERS = /[”"’')\]]+$/u;

export function sentenceLines(groups: Group[]): Group[][] {
  const lines: Group[][] = [];
  let line: Group[] = [];
  groups.forEach((group, index) => {
    line.push(group);
    const last = group.tokens.at(-1)?.t.replace(CLOSERS, '') ?? '';
    if (index === groups.length - 1 || SENTENCE_END.test(last) || CLAUSE_END.test(last)) {
      lines.push(line);
      line = [];
    }
  });
  return lines;
}

/** Faint bars between two groups of a line, by the first group's pause (score-view.tsx, PAUSE_BARS). */
export const PAUSE_BARS: Record<Pause, number> = { none: 0, micro: 1, breath: 2, beat: 3 };

/** Tone contour shapes (src/components/score/tone-contour.tsx, TONE_PATHS). */
export const TONE_PATHS: Record<Tone, string> = {
  fall: 'M2 4 C 28 4, 58 17, 98 17',
  rise: 'M2 17 C 40 17, 66 4, 98 4',
  'fall-rise': 'M2 4 C 28 17, 54 17, 72 11 S 88 4, 98 4',
  'rise-fall': 'M2 17 C 28 4, 54 4, 72 9 S 88 17, 98 17',
  level: 'M2 10 L 98 10',
};

/** The arc under a link (src/components/score/link-arc.tsx). */
export const LINK_PATH = 'M2 3.5 C 10 15, 30 15, 38 3.5';
/** The tie before a joined word (score-view.tsx, score-join-mark). */
export const JOIN_PATH = 'M1 2 C 5 9, 11 9, 15 2';

/**
 * The studio's layer switches, in its toolbar order
 * (src/components/studio/layer-toggles.tsx; labels from src/lib/copy.ts,
 * `legend` and `studio.chunkLayer`, in both of its languages).
 */
export const LAYERS = ['focus', 'weak', 'chunks', 'links', 'tones', 'pauses'] as const;
export type Layer = (typeof LAYERS)[number];

export const LAYER_COPY: Record<Layer, { glyph: string; label: L }> = {
  focus: { glyph: 'B', label: { en: 'Focus', zh: '调核' } },
  weak: { glyph: '·', label: { en: 'Weak form', zh: '弱读' } },
  chunks: { glyph: '‿', label: { en: 'Chunks', zh: '合读' } },
  links: { glyph: '⌒', label: { en: 'Linking', zh: '连读' } },
  tones: { glyph: '↗', label: { en: 'Tone', zh: '语调' } },
  pauses: { glyph: '··', label: { en: 'Pause', zh: '停顿' } },
};

/** Studio chrome, quoted from src/lib/copy.ts. */
export const STUDIO_COPY = {
  /** `${words} words · ${groups} groups`, from studio.words and studio.groups. */
  meta: { en: '37 words · 6 groups', zh: '37 词 · 6 意群' },
  scoreTab: { en: 'Score', zh: '标注稿' },
  plainTab: { en: 'Plain', zh: '原文' },
  rehearse: { en: 'Rehearse', zh: '排练' },
  rehearsal: { en: 'Rehearsal', zh: '排练' },
  layerGroup: { en: 'Score layers', zh: '标注图层' },
} satisfies Record<string, L>;

/** What the stage shows, for assistive technology. The site's words. */
export const STAGE_COPY = {
  label: {
    en: 'Spokely’s prosody score for its fictional 37-word demo script, in six thought groups. Layer by layer, weak forms shrink, each line’s nucleus turns bold with a tone contour under it, and arcs join the words the score links. Behind it, two of the lines on the dark rehearsal stage.',
    zh: 'Spokely 为虚构的 37 词示例讲稿生成的标注稿，共六个意群。各层标注依次出现：弱读变小，每行的调核加粗，下方画出语调线，标了连读的词之间连上弧线。背后是深色排练舞台上的其中两行。',
  },
  group: {
    en: 'Spokely’s prosody score for its fictional demo script, with the studio’s layer switches',
    zh: 'Spokely 为示例讲稿生成的标注稿，附工作台的图层开关',
  },
  plainText: {
    en: 'The script without marks.',
    zh: '去掉标注的原稿。',
  },
} satisfies Record<string, L>;

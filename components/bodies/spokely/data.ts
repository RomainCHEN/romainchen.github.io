import { SCORE, type Group } from '@/components/worlds/spokely/data';

/**
 * The lede's second paragraph, scored as the studio scores a script: one line
 * per thought group, weak forms on function words, one nucleus a line, an
 * anchor before it at most, and the line's tone contour under the nucleus.
 * The page head sets the first paragraph; this one says what Spokely does.
 *
 * Joined with spaces (English) or with nothing (Chinese), the tokens give the
 * content's paragraph back exactly; tests/spokely-body.test.ts checks it.
 */
export const LEDE: Record<'en' | 'zh', Group[]> = {
  en: [
    {
      tone: 'fall-rise',
      pause: 'micro',
      tokens: [{ t: 'Spokely', nucleus: true }, { t: '(spokely.z-chen.dev,' }, { t: 'MIT)' }],
    },
    {
      tone: 'rise',
      pause: 'micro',
      tokens: [
        { t: 'lays' },
        { t: 'a', weak: true },
        { t: 'readable', anchor: true },
        { t: 'prosody', nucleus: true },
        { t: 'score' },
      ],
    },
    {
      tone: 'fall',
      pause: 'micro',
      tokens: [{ t: 'over', weak: true }, { t: 'your', weak: true }, { t: 'script', nucleus: true }],
    },
    {
      tone: 'rise',
      pause: 'micro',
      tokens: [{ t: 'while' }, { t: 'keeping', anchor: true }, { t: 'every' }, { t: 'word,', nucleus: true }],
    },
    {
      tone: 'fall',
      pause: 'breath',
      tokens: [
        { t: 'punctuation', anchor: true },
        { t: 'mark' },
        { t: 'and', weak: true },
        { t: 'accent' },
        { t: 'intact.', nucleus: true },
      ],
    },
  ],
  zh: [
    {
      tone: 'fall-rise',
      pause: 'micro',
      tokens: [{ t: 'Spokely', nucleus: true }, { t: '（spokely.z-chen.dev，MIT）' }],
    },
    {
      tone: 'rise',
      pause: 'micro',
      tokens: [{ t: '直接', anchor: true }, { t: '把', weak: true }, { t: '韵律' }, { t: '排在原稿上，', nucleus: true }],
    },
    {
      tone: 'fall',
      pause: 'micro',
      tokens: [{ t: '不动' }, { t: '一字' }, { t: '一标点，', nucleus: true }],
    },
    {
      tone: 'fall',
      pause: 'breath',
      tokens: [{ t: '也', weak: true }, { t: '不给' }, { t: '口音', anchor: true }, { t: '打分。', nucleus: true }],
    },
  ],
};

/**
 * The sentence the paper / spoken comparison and the pipeline run on: the
 * demo script's "The hard part is the delivery." (src/lib/demo.ts, bodyB),
 * with the marks the studio gives it.
 */
export const SENTENCE: Group = SCORE[1][1];
export const SENTENCE_TOKENS = SENTENCE.tokens.map((token) => token.t);

/**
 * What the model sends back for that sentence under the studio's index-only
 * schema (src/lib/score/schema.ts, RawGroupSchema): positions, no words.
 */
export const SENTENCE_PLAN = '{ "groups": [ { "start": 0, "end": 5, "nucleus": 5, "anchor": 1, "tone": "fall", "pause": "breath", "weak": [0, 3, 4] } ] }';

/**
 * The tamper control swaps one token on its way back, as a model allowed to
 * write words might: "hard" becomes "easy", which inverts the sentence. The
 * client check then refuses the score.
 */
export const TAMPER_AT = 1;
export const TAMPERED = 'easy';

/**
 * Seconds a reader takes over a line, as the studio estimates it
 * (src/lib/score/assemble.ts, estimateSeconds): words at 2.45 a second, then
 * the line's pause (PAUSE_SECONDS).
 */
const PAUSE_SECONDS = { micro: 0.22, breath: 0.65, beat: 1.5 } as const;

export function lineSeconds(group: Group): { speak: number; pause: number } {
  const words = group.tokens.filter((token) => /[\p{L}\p{N}]/u.test(token.t)).length;
  return { speak: words / 2.45, pause: PAUSE_SECONDS[group.pause] };
}

/** The rehearsal stage reads the whole demo script, six lines. */
export const REHEARSAL = SCORE;

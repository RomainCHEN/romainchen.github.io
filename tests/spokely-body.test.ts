import { describe, expect, it } from 'vitest';
import { getProject } from '@/content/projects';
import { LOCALES } from '@/content/types';
import { LEDE, SENTENCE_TOKENS } from '@/components/bodies/spokely/data';
import { STRINGS } from '@/components/bodies/spokely/strings';
import { SCORE } from '@/components/worlds/spokely/data';

/**
 * The Spokely body sets two pieces of content as scores: the lede's second
 * paragraph, and the demo sentence the pipeline and the slider run on. A
 * score may add marks, never words: joined back, its tokens must be the
 * content's text.
 */
const spokely = getProject('spokely');
if (!spokely) throw new Error('no spokely project');

describe('Spokely body', () => {
  it('scores the lede paragraph without changing a word', () => {
    const lede = spokely.sections.find((s) => s.kind === 'lede');
    if (!lede || lede.kind !== 'lede') throw new Error('no lede');
    for (const locale of LOCALES) {
      const joiner = locale === 'zh' ? '' : ' ';
      const scored = LEDE[locale].map((group) => group.tokens.map((token) => token.t).join(joiner)).join(joiner);
      expect(scored).toBe(lede.body[locale][1]);
    }
  });

  it('gives every scored group exactly one nucleus', () => {
    for (const locale of LOCALES) {
      for (const group of LEDE[locale]) {
        expect(group.tokens.filter((token) => token.nucleus)).toHaveLength(1);
      }
    }
  });

  it('runs the demonstrations on a sentence of the demo script', () => {
    const words = SCORE.flat().map((group) => group.tokens.map((token) => token.t).join(' '));
    expect(words).toContain(SENTENCE_TOKENS.join(' '));
    expect(SENTENCE_TOKENS.join(' ')).toBe('The hard part is the delivery.');
  });

  it('has every interface string in both languages', () => {
    for (const value of Object.values(STRINGS)) {
      for (const locale of LOCALES) expect(value[locale].trim()).not.toBe('');
    }
  });
});

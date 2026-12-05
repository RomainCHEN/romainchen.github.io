'use client';

import { useId, useState } from 'react';
import { ScoreView } from '@/components/worlds/spokely/ScoreView';
import type { Layer } from '@/components/worlds/spokely/data';
import type { Locale } from '@/content/types';
import { SENTENCE, SENTENCE_TOKENS } from './data';
import { STRINGS } from './strings';

/**
 * "On paper" against "spoken": one sentence of the demo script, twice.
 *
 * Both sides are the same words at the same size on the same line, so each
 * word sits exactly under itself across the divider. The left is the sentence
 * as a dictionary prints it: every word at full weight, one space apart. The
 * right is the sentence as the studio scores it, all six layers on. The
 * divider decides how much of each shows, and because the words are in the
 * same places, sliding it changes each word where it stands rather than
 * swapping two pictures.
 *
 * The divider is a range input over the whole plate: dragging, clicking and
 * the arrow keys all move it, and it carries the label a screen reader reads.
 * Its thumb is the size of the handle drawn on the divider, so the line
 * stands where the thumb's centre is: the stylesheet turns the value into
 * that position, and the line stays under the pointer at both ends.
 */
const ALL: Record<Layer, boolean> = { focus: true, weak: true, chunks: true, links: true, tones: true, pauses: true };

export function Compare({ locale }: { locale: Locale }) {
  const [at, setAt] = useState(52);
  const id = useId();

  return (
    <figure className="spb-compare" style={{ '--v': at / 100 } as React.CSSProperties}>
      <div className="spb-compare-stage w-panel">
        <span className="spb-compare-tags" aria-hidden="true">
          <span data-side="paper">{STRINGS.paper[locale]}</span>
          <span data-side="spoken">{STRINGS.spoken[locale]}</span>
        </span>
        <p className="spb-compare-layer spb-compare-paper" lang="en">
          {SENTENCE_TOKENS.map((token, i) => (
            <span key={i}>
              {token}
              {i < SENTENCE_TOKENS.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
        <div className="spb-compare-layer spb-compare-spoken" aria-hidden="true">
          <ScoreView paragraphs={[[SENTENCE]]} layers={ALL} />
        </div>
        <span className="spb-compare-line" aria-hidden="true">
          <span className="spb-compare-knob" />
        </span>
        <input
          id={id}
          className="spb-compare-range"
          type="range"
          min={0}
          max={100}
          value={at}
          aria-label={STRINGS.compareLabel[locale]}
          onChange={(event) => setAt(Number(event.target.value))}
        />
      </div>
      <figcaption className="spb-caption">{STRINGS.compareHint[locale]}</figcaption>
    </figure>
  );
}

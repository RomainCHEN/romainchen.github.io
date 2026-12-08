'use client';

import { ScoreView } from '@/components/worlds/spokely/ScoreView';
import type { Layer, Group } from '@/components/worlds/spokely/data';
import type { Locale } from '@/content/types';

/**
 * The six marks, each drawn.
 *
 * A table of marks is only worth its space if the mark is on the page, so
 * every row carries a specimen: a fragment of the demo score on which the
 * studio draws exactly that mark, rendered by the score component with only
 * the layer that draws it switched on. The specimen and the words beside it
 * come from the case's own table; nothing here is written.
 */
const ALL: Record<Layer, boolean> = { focus: true, weak: true, chunks: true, links: true, tones: true, pauses: true };
const NO_PAUSE: Record<Layer, boolean> = { ...ALL, pauses: false };

/** One specimen per row, in the table's order: focus, anchor, weak, link, pause, end mark. */
const SAMPLES: { groups: Group[][]; layers: Record<Layer, boolean> }[] = [
  // 1. Nucleus with its contour: "the delivery." (demo bodyB, nucleus 5).
  {
    layers: { ...NO_PAUSE, weak: false, links: false, chunks: false },
    groups: [[{ tone: 'fall', pause: 'micro', tokens: [{ t: 'the' }, { t: 'delivery.', nucleus: true }] }]],
  },
  // 2. Anchor with the hollow dot: "senior finance" (demo introB, anchor 4).
  {
    layers: { ...NO_PAUSE, weak: false, links: false, chunks: false, tones: false },
    groups: [[{ tone: 'fall', pause: 'micro', tokens: [{ t: 'senior' }, { t: 'finance', anchor: true }] }]],
  },
  // 3. Weak form: "of us" (demo bodyA, weak 1 and 2).
  {
    layers: { ...NO_PAUSE, focus: false, links: false, chunks: false },
    groups: [[{ tone: 'fall', pause: 'micro', tokens: [{ t: 'of', weak: true }, { t: 'us', weak: true }] }]],
  },
  // 4. Link arc: "Most of us" (demo bodyA, links 0 and 1).
  {
    layers: { ...NO_PAUSE, weak: true, focus: false, chunks: false },
    groups: [
      [
        {
          tone: 'fall',
          pause: 'micro',
          tokens: [
            { t: 'Most', link: 'liaison' },
            { t: 'of', weak: true, link: 'liaison' },
            { t: 'us', weak: true },
          ],
        },
      ],
    ],
  },
  // 5. Pause spacing: two lines, micro against breath.
  {
    layers: { ...ALL, focus: false, weak: false, links: false },
    groups: [
      [
        { tone: 'fall', pause: 'micro', tokens: [{ t: 'the' }, { t: 'words.' }] },
        { tone: 'fall', pause: 'breath', tokens: [{ t: 'the' }, { t: 'delivery.' }] },
      ],
    ],
  },
];

export function Marks({
  head,
  rows,
  locale,
}: {
  head: { en: string; zh: string }[];
  rows: { en: string; zh: string }[][];
  locale: Locale;
}) {
  if (rows.length !== 6) throw new Error('spokely body: the marks table changed shape');
  return (
    <div className="spb-marks">
      <h3 className="sr-only">{head.map((cell) => cell[locale]).join(' · ')}</h3>
      <ol>
        {rows.map((row, i) => (
          <li key={i}>
            <span className="spb-mark-n tnum">{String(i + 1).padStart(2, '0')}</span>
            <span className="spb-mark-sample" aria-hidden="true">
              {i < SAMPLES.length ? (
                <ScoreView paragraphs={SAMPLES[i]!.groups} layers={SAMPLES[i]!.layers} />
              ) : (
                // The end marks are line-end glyphs, not score tokens: the
                // studio draws ? and ! after the last word (visual-grammar).
                <em className="spb-mark-ends">
                  <span>?</span>
                  <span>!</span>
                </em>
              )}
            </span>
            <span className="spb-mark-cell">
              <b>{row[0]?.[locale]}</b>
              <span>{row[1]?.[locale]}</span>
              <small>{row[2]?.[locale]}</small>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { ScoreView } from '@/components/worlds/spokely/ScoreView';
import type { Layer } from '@/components/worlds/spokely/data';
import type { Locale } from '@/content/types';
import { LEDE } from './data';
import { STRINGS } from './strings';

/**
 * The lede's second paragraph, set on the studio's own score.
 *
 * The page head sets the first paragraph of the lede; this draws the second
 * one the way Spokely draws a script. The sentence sits in its own plate on
 * the world's display face; the five layers are a column of switches beside
 * it. Each one starts off, and pressing it draws that layer's marks in place:
 * a contour is stroked, an arc is drawn, the pause spacing opens. The count
 * above the plate is the progress through the five.
 *
 * The score is drawn from the same data as the studio's, so the marks are the
 * studio's own and none is a decoration. A reader who asks for less motion
 * still gets the drawn state; only the transition is skipped.
 */
type Row = 'pauses' | 'weak' | 'focus' | 'tones' | 'links';

const ROWS: { key: Row; label: { en: string; zh: string } }[] = [
  { key: 'pauses', label: { en: 'Line break and pause', zh: '换行与停顿' } },
  { key: 'weak', label: { en: 'Weak form', zh: '弱读' } },
  { key: 'focus', label: { en: 'Nucleus and anchor', zh: '调核与次峰' } },
  { key: 'tones', label: { en: 'Tone contour', zh: '语调线' } },
  { key: 'links', label: { en: 'Link', zh: '连读' } },
];

/** The link switch also draws the clitic joins, which share its arc. */
function toLayers(on: Row[]): Record<Layer, boolean> {
  const has = (row: Row) => on.includes(row);
  return {
    focus: has('focus'),
    weak: has('weak'),
    chunks: has('links'),
    links: has('links'),
    tones: has('tones'),
    pauses: has('pauses'),
  };
}

export function LedeScore({ locale }: { locale: Locale }) {
  const [on, setOn] = useState<Row[]>([]);
  const layers = toLayers(on);
  const toggle = (row: Row) =>
    setOn((current) => (current.includes(row) ? current.filter((key) => key !== row) : [...current, row]));

  return (
    <div className="spb-lede">
      <div className="spb-lede-head">
        <p className="spb-lede-label">{STRINGS.ledeLayers[locale]}</p>
        <p className="spb-lede-count tnum" aria-live="polite">
          {on.length} / {ROWS.length}
        </p>
      </div>
      <span className="spb-lede-progress" aria-hidden="true">
        <i style={{ '--drawn': `${(on.length / ROWS.length) * 100}%` } as React.CSSProperties} />
      </span>
      <div className="spb-lede-grid">
        <div className="spb-lede-score w-panel">
          <ScoreView paragraphs={[LEDE[locale]]} layers={layers} />
        </div>
        <ol className="spb-lede-legend">
          {ROWS.map((row, i) => {
            const pressed = on.includes(row.key);
            return (
              <li key={row.key} data-on={pressed ? 'true' : undefined}>
                <button
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => toggle(row.key)}
                  className="spb-lede-switch"
                >
                  <span className="spb-lede-n tnum">{String(i + 1).padStart(2, '0')}</span>
                  <span>{row.label[locale]}</span>
                  <span className="spb-lede-mark" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

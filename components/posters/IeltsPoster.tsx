'use client';

/**
 * IELTS Coach's poster: the topic map.
 *
 * One hundred cells, one per speaking topic in the season's bank. Eighty-eight
 * fill, for the topics that apply to mainland candidates, and forty-eight of
 * those carry a second mark for having carried over from the previous season,
 * which is the figure that matters to a learner who prepared under the old
 * bank. Three quantities, drawn as quantities rather than written as labels.
 *
 * `layer` is the interactive version: the case-study hero lets a reader fill
 * the map one band at a time, all topics, then the mainland ones, then the
 * ones carried over.
 *
 * The palette is the project's own: indigo and amber.
 */
const COLS = 20;
const ROWS = 5;
const TOTAL = COLS * ROWS;
/** 88 of 100 apply to mainland candidates. */
export const IELTS_APPLIES = 88;
/** 48 of those carried over from the previous season. */
export const IELTS_CARRIED = 48;
/** 0: empty grid, 1: all 100, 2: the 88, 3: the 48 within them. */
export const IELTS_LAYERS = 3;

export function IeltsPoster({ playing, layer }: { playing: boolean; layer?: number }) {
  const stage = layer ?? (playing ? IELTS_LAYERS : 0);

  const cell = 60;
  const gap = 12;
  const left = (1600 - (COLS * cell + (COLS - 1) * gap)) / 2;
  const top = (900 - (ROWS * cell + (ROWS - 1) * gap)) / 2;

  return (
    <svg
      viewBox="0 0 1600 900"
      className="poster-figure poster-art"
      aria-hidden="true"
      data-poster-anim
      data-stepped={layer === undefined ? 'false' : 'true'}
    >
      <rect x="0" y="0" width="1600" height="900" fill="var(--poster-ground)" />

      <g className="ic-grid">
        {Array.from({ length: TOTAL }, (_, i) => {
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          const x = left + col * (cell + gap);
          const y = top + row * (cell + gap);
          // The first 88 cells apply and the first 48 of those carried over. A
          // fixed order rather than a scatter, so the three quantities read off
          // the grid as three bands.
          const applies = i < IELTS_APPLIES;
          const carried = i < IELTS_CARRIED;
          return (
            <g key={i} style={{ '--i': i } as React.CSSProperties}>
              {/* Every topic: an outlined cell. */}
              <rect
                x={x + 1}
                y={y + 1}
                width={cell - 2}
                height={cell - 2}
                fill="none"
                stroke="var(--poster-rule)"
                strokeWidth="2"
                className="ic-cell ic-all"
                data-on={stage >= 1 ? 'true' : 'false'}
              />
              {applies ? (
                <rect
                  x={x}
                  y={y}
                  width={cell}
                  height={cell}
                  fill="var(--poster-accent)"
                  className="ic-cell ic-applies"
                  data-on={stage >= 2 ? 'true' : 'false'}
                />
              ) : null}
              {/* The carry-over mark: a stroke across the cell, so the
                  distinction survives greyscale and colour blindness. */}
              {carried ? (
                <line
                  x1={x + 13}
                  y1={y + cell - 13}
                  x2={x + cell - 13}
                  y2={y + 13}
                  stroke="var(--poster-ground)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  className="ic-cell ic-carried"
                  data-on={stage >= 3 ? 'true' : 'false'}
                />
              ) : null}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

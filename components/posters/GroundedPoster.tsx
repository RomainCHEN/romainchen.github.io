'use client';

/**
 * Grounded Transcreation's poster: a title being settled.
 *
 * The thesis's own example. 白日焰火 renders literally as "Fireworks in Broad
 * Daylight"; the released English title is "Black Coal, Thin Ice". The artwork
 * strikes the literal rendering through and lands the released title under it,
 * over the corpus the screening ran on: a field of dots for the 3,240 films,
 * of which about 55 per cent light up as having no literal overlap.
 *
 * The palette is the film's: night, ice, and the orange of a sodium lamp.
 *
 * `title` is the interactive version: the case-study hero lets a reader move
 * between the titles the case study names. Every pair here is quoted from that
 * page, and only the first has a literal rendering it reports, so the others
 * show the source and the release without inventing a literal for them.
 */
export interface TitleCase {
  source: string;
  /** The literal rendering the case study reports, where it reports one. */
  literal?: string;
  released: string;
}

export const GROUNDED_TITLES: TitleCase[] = [
  { source: '白日焰火', literal: 'Fireworks in Broad Daylight', released: 'Black Coal, Thin Ice' },
  { source: '琅琊榜', released: 'Nirvana in Fire' },
  { source: '万里江山入我怀', released: 'Ruling Over All I See' },
];

/** 3,240 films at one dot per twenty, laid out as a field. */
const COLS = 27;
const ROWS = 6;
const TOTAL = COLS * ROWS;
/** About 55 per cent have zero literal overlap. */
const LIT = Math.round(TOTAL * 0.55);

/**
 * Which dots light up. Chosen by a fixed stride rather than at random, so the
 * field is evenly covered and renders identically on the server and the
 * client; a random fill would differ between the two and fail to hydrate.
 */
const LIT_SET = new Set<number>();
for (let i = 0, n = 0; n < LIT && i < TOTAL * 3; i += 1) {
  if ((i * 9) % 20 < 11) {
    LIT_SET.add(i % TOTAL);
    n += 1;
  }
}

export function GroundedPoster({ playing, title }: { playing: boolean; title?: number }) {
  const on = playing ? 'true' : 'false';
  const index = title ?? 0;
  const current = GROUNDED_TITLES[index];

  return (
    <svg
      viewBox="0 0 1600 900"
      className="poster-figure poster-art"
      aria-hidden="true"
      data-poster-anim
      data-stepped={title === undefined ? 'false' : 'true'}
    >
      <rect x="0" y="0" width="1600" height="900" fill="var(--poster-ground)" />

      {/* The corpus, as a field of dots under the titles. */}
      <g className="gt-field" data-on={on}>
        {Array.from({ length: TOTAL }, (_, i) => {
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          const lit = LIT_SET.has(i);
          return (
            <circle
              key={i}
              cx={168 + col * 48}
              cy={656 + row * 36}
              r={lit ? 6 : 4.5}
              fill={lit ? 'var(--poster-accent)' : 'var(--poster-rule)'}
              className={lit ? 'gt-dot' : undefined}
              style={lit ? ({ '--i': i % 24 } as React.CSSProperties) : undefined}
            />
          );
        })}
      </g>

      {/* Keyed on the title, so switching remounts the group and replays its
          own action from the start rather than cross-fading two titles. */}
      <g key={index} className="gt-title" data-on={on}>
        <text
          x="150"
          y="200"
          fontFamily="var(--font-han)"
          fontSize="80"
          fontWeight="600"
          fill="var(--poster-accent-alt)"
        >
          {current.source}
        </text>

        {current.literal ? (
          <>
            <text
              x="150"
              y="336"
              fontFamily="var(--font-display)"
              fontSize="60"
              fontWeight="300"
              fill="var(--poster-ink-soft)"
            >
              {current.literal}
            </text>
            <path
              className="gt-strike"
              d="M146 316 C 360 308, 640 328, 902 314"
              fill="none"
              stroke="var(--poster-accent)"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </>
        ) : null}

        <text
          x="150"
          y={current.literal ? 470 : 380}
          fontFamily="var(--font-display)"
          fontSize="80"
          fontWeight="400"
          fill="var(--poster-ink)"
          className="gt-settle"
        >
          {current.released}
        </text>
      </g>
    </svg>
  );
}

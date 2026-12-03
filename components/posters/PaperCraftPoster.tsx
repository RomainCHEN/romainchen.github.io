'use client';

/**
 * PaperCraft's poster: a drafted item going through the checks.
 *
 * The item is the one the promotional film shows, an A2 Reading Part 3
 * question about a class trip to a museum, so the poster quotes the product
 * rather than inventing an exam question. Five program checks stamp down the
 * margin one after another, the teacher's red pen circles the option they are
 * querying, and the answer key, which the case study reports coming back with
 * every answer on A, is ruled through and redistributed across the letters.
 *
 * Drawn in SVG in a fixed 16:9 user space and scaled by the frame, so there is
 * one geometry to reason about and the type inside it stays in proportion.
 *
 * `step` is the interactive version's progress. Unset, the poster plays its
 * whole action as one; set, the case-study hero holds it at a given stage.
 */
export const PAPERCRAFT_STEPS = 3;

const OPTIONS = [
  'The writer did not want to sit with Sam and Leila.',
  'The writer was worried about doing badly in history.',
  'The writer had to answer questions in front of the class.',
];

export function PaperCraftPoster({ playing, step }: { playing: boolean; step?: number }) {
  // 0: draft as it arrived. 1: checks stamped. 2: teacher's pen. 3: key spread.
  const stage = step ?? (playing ? PAPERCRAFT_STEPS : 0);
  const at = (n: number) => (stage >= n ? 'true' : 'false');

  const drafted = ['A', 'A', 'A', 'A', 'A', 'A'];
  const spread = ['B', 'A', 'C', 'A', 'C', 'B'];

  return (
    <svg
      viewBox="0 0 1600 900"
      className="poster-figure poster-art"
      aria-hidden="true"
      data-poster-anim
      data-stepped={step === undefined ? 'false' : 'true'}
      // Running the checks is one press that plays the whole sequence, stamps
      // then pen then key, so the hero keeps the poster's own timing.
      data-choreo="true"
    >
      <rect x="0" y="0" width="1600" height="900" fill="var(--poster-ground)" />

      {/* The sheet: a draft question with its three options. */}
      <g fontFamily="var(--font-sans)">
        <text x="140" y="190" fontSize="40" fill="var(--poster-ink)">
          Why did the writer feel nervous before the trip?
        </text>
        {OPTIONS.map((option, i) => {
          const y = 284 + i * 70;
          return (
            <g key={option}>
              <circle
                cx="160"
                cy={y - 11}
                r="19"
                fill="none"
                stroke="var(--poster-rule)"
                strokeWidth="2"
              />
              <text
                x="160"
                y={y}
                fontSize="24"
                textAnchor="middle"
                fill="var(--poster-ink-soft)"
                fontFamily="var(--font-mono)"
              >
                {String.fromCharCode(65 + i)}
              </text>
              <text x="200" y={y} fontSize="30" fill="var(--poster-ink-soft)">
                {option}
              </text>
            </g>
          );
        })}
      </g>

      {/* Five program checks, stamping down the margin. A rule and a tick each,
          no label: the shape is the check. */}
      <g className="pc-checks" data-on={at(1)}>
        {[0, 1, 2, 3, 4].map((i) => {
          const y = 168 + i * 72;
          return (
            <g key={i} className="pc-stamp" style={{ '--i': i } as React.CSSProperties}>
              <line x1="1230" y1={y} x2="1390" y2={y} stroke="var(--poster-rule)" strokeWidth="2" />
              <path
                d={`M1420 ${y - 6} l 13 15 l 25 -32`}
                fill="none"
                stroke="var(--poster-accent-alt)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          );
        })}
      </g>

      {/* The teacher's pen circles the option they query: one open loop whose
          ends cross, the way a hand closes a circle. */}
      <path
        className="pc-circle"
        data-on={at(2)}
        d="M300 314 C 640 302, 990 310, 1000 344 C 1008 376, 700 388, 440 385 C 230 383, 116 372, 124 344 C 130 318, 230 309, 380 315"
        fill="none"
        stroke="var(--poster-accent)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* The answer key. The drafted row is ruled through and the spread row
          lands under it: the deterministic reorder step. */}
      <line x1="140" y1="560" x2="1460" y2="560" stroke="var(--poster-rule)" strokeWidth="2" />
      <g fontFamily="var(--font-mono)" fontSize="44" letterSpacing="18">
        <text x="140" y="660" fill="var(--poster-ink-soft)" className="pc-key-old" data-on={at(3)}>
          {drafted.join(' ')}
        </text>
        <text x="140" y="770" fill="var(--poster-ink)" className="pc-key-new" data-on={at(3)}>
          {spread.join(' ')}
        </text>
      </g>
      <path
        className="pc-strike"
        data-on={at(3)}
        d="M132 644 C 300 636, 480 652, 652 640"
        fill="none"
        stroke="var(--poster-accent)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

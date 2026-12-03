'use client';

/**
 * Spokely's poster: one sentence becoming a score.
 *
 * The sentence is the one the promotional film and the case study use, "The
 * hard part is the delivery." The artwork performs what the studio does to it,
 * in the order the studio does it: the thought group is ruled, the function
 * words shrink to weak forms, the nucleus thickens, a falling contour is drawn
 * under it, and a linking arc joins the pair that run together. The notation
 * follows Spokely's own visual grammar (weak forms at 0.86em, the nucleus at
 * weight 660, the fall shape from its TONE_PATHS), so a reader who has seen
 * the studio recognises it.
 *
 * `layers` is the interactive version: the case-study hero lets a reader turn
 * each layer on and off. Unset, the poster plays all of them as one action.
 */
export type SpokelyLayer = 'groups' | 'weak' | 'nucleus' | 'tone' | 'link';
export const SPOKELY_LAYERS: SpokelyLayer[] = ['groups', 'weak', 'nucleus', 'tone', 'link'];

const WORDS: { text: string; role: 'normal' | 'weak' | 'nucleus' }[] = [
  { text: 'The', role: 'weak' },
  { text: 'hard', role: 'normal' },
  { text: 'part', role: 'normal' },
  { text: 'is', role: 'weak' },
  { text: 'the', role: 'weak' },
  { text: 'delivery.', role: 'nucleus' },
];

/**
 * Advance widths at font-size 100, measured in the browser from Newsreader as
 * the poster renders it (`getComputedTextLength`), at weight 400 for every
 * word and at 660 for the nucleus, which is the width it occupies once the
 * nucleus layer thickens it. Positions are laid out from these once, so a
 * layer changing a word's weight or size never moves its neighbours.
 */
const ADVANCE: Record<string, number> = {
  The: 180.3,
  hard: 206.8,
  part: 186.5,
  is: 69.6,
  the: 144.4,
  'delivery.': 414.1,
};

export function SpokelyPoster({
  playing,
  layers,
}: {
  playing: boolean;
  layers?: SpokelyLayer[];
}) {
  const on = (layer: SpokelyLayer) =>
    (layers ? layers.includes(layer) : playing) ? 'true' : 'false';

  const baseline = 500;
  const size = 84;
  const space = size * 0.26;

  // Positions are fixed at the full-size layout, so turning the weak-form layer
  // on scales each weak word about its own left edge and nothing else moves.
  const widths = WORDS.map((word) => (ADVANCE[word.text] / 100) * size);
  const placed = WORDS.map((word, i) => {
    const x = 170 + widths.slice(0, i).reduce((sum, w) => sum + w + space, 0);
    return { ...word, x, width: widths[i] };
  });

  const nucleus = placed[placed.length - 1];
  const linkFrom = placed[1];
  const linkTo = placed[2];
  const lineEnd = nucleus.x + nucleus.width;

  return (
    <svg
      viewBox="0 0 1600 900"
      className="poster-figure poster-art"
      aria-hidden="true"
      data-poster-anim
      data-stepped={layers ? 'true' : 'false'}
    >
      <rect x="0" y="0" width="1600" height="900" fill="var(--poster-ground)" />

      {/* The thought-group rule and its bracket ends. */}
      <g className="sp-rule" data-on={on('groups')}>
        <line x1="170" y1="602" x2={lineEnd} y2="602" stroke="var(--poster-rule)" strokeWidth="3" />
        <line x1="170" y1="590" x2="170" y2="614" stroke="var(--poster-ink-soft)" strokeWidth="3" />
        <line x1={lineEnd} y1="590" x2={lineEnd} y2="614" stroke="var(--poster-ink-soft)" strokeWidth="3" />
      </g>

      <g fontFamily="var(--font-display)">
        {placed.map((word, i) => (
          <text
            key={i}
            x={word.x}
            y={baseline}
            fontSize={size}
            className="sp-word"
            data-role={word.role}
            data-on={
              word.role === 'weak' ? on('weak') : word.role === 'nucleus' ? on('nucleus') : undefined
            }
            style={
              {
                '--i': i,
                transformOrigin: `${word.x}px ${baseline}px`,
              } as React.CSSProperties
            }
          >
            {word.text}
          </text>
        ))}
      </g>

      {/* The falling contour under the nucleus, Spokely's own fall shape. */}
      <path
        className="sp-contour"
        data-on={on('tone')}
        d={`M${nucleus.x} ${baseline + 30} C ${nucleus.x + nucleus.width * 0.27} ${baseline + 30}, ${nucleus.x + nucleus.width * 0.57} ${baseline + 68}, ${nucleus.x + nucleus.width * 0.96} ${baseline + 68}`}
        fill="none"
        stroke="var(--poster-accent)"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* The linking arc across the pair that run together. */}
      <path
        className="sp-link"
        data-on={on('link')}
        d={`M${linkFrom.x + linkFrom.width * 0.8} ${baseline + 24} Q ${(linkFrom.x + linkFrom.width + linkTo.x) / 2} ${baseline + 66}, ${linkTo.x + linkTo.width * 0.2} ${baseline + 24}`}
        fill="none"
        stroke="var(--poster-accent-alt)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

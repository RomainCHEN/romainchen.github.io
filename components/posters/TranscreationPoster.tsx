'use client';

import type { Locale } from '@/content/types';

/**
 * The corpus study's poster: the cognitive-load ladder.
 *
 * The study puts four schema operations in order of the cognitive work they
 * demand, and its case study names an example of each. The artwork is that
 * order made literal: four steps rising left to right, each carrying its
 * source title and the released translation. The steps climb as the load does.
 *
 * The cases are read from the case study's own `schemas` section, so the
 * poster and the page can never disagree about an example.
 *
 * `level` is the interactive version: the case-study hero lets a reader step
 * through the operations, and the chosen step lifts and shows the literal
 * rendering the released title departed from, struck through.
 *
 * The palette is taken from old film posters: cream, deep red, gold.
 */
export interface LadderCase {
  load: 1 | 2 | 3 | 4;
  source: string;
  human: string;
  machine: string;
  operation: Record<Locale, string>;
}

/** Titles set in the Han face rather than the Latin display. */
const han = (text: string) => /[一-鿿]/.test(text);

export function TranscreationPoster({
  playing,
  cases,
  level,
}: {
  playing: boolean;
  cases: LadderCase[];
  level?: number;
}) {
  const on = playing ? 'true' : 'false';
  const steps = [...cases].sort((a, b) => a.load - b.load);

  const baseY = 790;
  const stepW = 336;
  const stepH = 118;
  const left = 124;

  return (
    <svg
      viewBox="0 0 1600 900"
      className="poster-figure poster-art"
      aria-hidden="true"
      data-poster-anim
      data-stepped={level === undefined ? 'false' : 'true'}
    >
      <rect x="0" y="0" width="1600" height="900" fill="var(--poster-ground)" />

      <g className="tc-steps" data-on={on}>
        {steps.map((step, i) => {
          const h = stepH * (i + 1);
          const x = left + i * stepW;
          const top = baseY - h;
          const chosen = level === i;
          const quiet = level !== undefined && !chosen;
          const same = step.human === step.machine;
          return (
            <g
              key={step.source}
              className="tc-step"
              data-chosen={chosen ? 'true' : 'false'}
              data-quiet={quiet ? 'true' : 'false'}
              style={{ '--i': i } as React.CSSProperties}
            >
              <rect
                x={x}
                y={top}
                width={stepW - 26}
                height={h}
                fill="color-mix(in oklab, var(--poster-accent-alt) 9%, transparent)"
              />
              <line
                x1={x}
                y1={top}
                x2={x + stepW - 26}
                y2={top}
                stroke="var(--poster-accent-alt)"
                strokeWidth="3"
              />

              <text
                x={x + 22}
                y={top + 54}
                fontFamily={han(step.source) ? 'var(--font-han)' : 'var(--font-display)'}
                fontSize={han(step.source) ? 36 : 34}
                fontWeight={han(step.source) ? 600 : 300}
                fill="var(--poster-ink-soft)"
              >
                {step.source}
              </text>
              <line
                x1={x + 22}
                y1={top + 74}
                x2={x + 90}
                y2={top + 74}
                stroke="var(--poster-accent)"
                strokeWidth="2.5"
              />
              <text
                x={x + 22}
                y={top + 124}
                fontFamily={han(step.human) ? 'var(--font-han)' : 'var(--font-display)'}
                fontSize={han(step.human) ? 38 : 34}
                fontWeight={han(step.human) ? 600 : 400}
                fill="var(--poster-ink)"
              >
                {step.human}
              </text>

              {/* The literal rendering, only where it differs and only on the
                  chosen step: the poster's still state is the ladder itself. */}
              {chosen && !same ? (
                <g className="tc-literal">
                  <text
                    x={x + 22}
                    y={top + 176}
                    fontFamily={han(step.machine) ? 'var(--font-han)' : 'var(--font-display)'}
                    fontSize={30}
                    fontWeight={han(step.machine) ? 600 : 300}
                    fill="var(--poster-ink-soft)"
                  >
                    {step.machine}
                  </text>
                  <path
                    className="tc-strike"
                    d={`M${x + 18} ${top + 166} l ${Math.max(60, step.machine.length * (han(step.machine) ? 30 : 15))} -3`}
                    fill="none"
                    stroke="var(--poster-accent)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </g>
              ) : null}
            </g>
          );
        })}
      </g>

      <line
        x1={left}
        y1={baseY}
        x2={left + steps.length * stepW - 26}
        y2={baseY}
        stroke="var(--poster-ink-soft)"
        strokeWidth="2"
      />
    </svg>
  );
}

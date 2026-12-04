'use client';

import { useState } from 'react';
import type { Locale } from '@/content/types';
import { COPY, type LadderCase } from './data';

/**
 * The four schema operations as a ladder of cognitive load.
 *
 * Each step rises with its load, from a floor tall enough for two lines of
 * title, so no title ever sits on the step's edge. The chosen step shows the
 * literal or default rendering the human translator departed from, struck
 * through; where the two agree, it says so. Unchosen steps keep every title
 * legible: they are set in the soft ink, never faded.
 */
const MIN_H = 9.5; // rem: the operation, the source title, two lines of the human title, the struck rendering
const STEP_H = 2.25; // rem per load level

export function Ladder({ cases, locale }: { cases: LadderCase[]; locale: Locale }) {
  const [chosen, setChosen] = useState(cases.length - 1);
  const top = MIN_H + STEP_H * (cases.length - 1);
  return (
    <section className="tc-ladder" aria-label={COPY.ladder[locale]}>
      <p className="tc-ladder-head" aria-hidden="true">
        {COPY.ladder[locale]}
      </p>
      <div className="tc-steps" role="group" aria-label={COPY.chooseOperation[locale]} style={{ '--top': `${top}rem` } as React.CSSProperties}>
        {cases.map((c, i) => {
          const on = chosen === i;
          const same = c.human === c.machine;
          return (
            <button
              key={c.source}
              type="button"
              className="tc-step"
              aria-pressed={on}
              onClick={() => setChosen(i)}
              style={
                {
                  '--h': `${MIN_H + STEP_H * i}rem`,
                  '--load': i,
                } as React.CSSProperties
              }
            >
              <span className="tc-step-op">
                {c.operation[locale]}
                <span className="tc-step-load">
                  {' · '}
                  {COPY.load[locale]} {c.load}/4
                </span>
              </span>
              <span className="tc-step-source" lang={han(c.source) ? 'zh-Hans' : 'en'}>
                {c.source}
              </span>
              <span className="tc-step-human" lang={han(c.human) ? 'zh-Hans' : 'en'}>
                {c.human}
              </span>
              <span className="tc-step-machine" data-on={on ? 'true' : 'false'}>
                {same ? (
                  <span className="tc-step-same">{COPY.same[locale]}</span>
                ) : (
                  <>
                    <s lang={han(c.machine) ? 'zh-Hans' : 'en'}>{c.machine}</s>
                    <span className="sr-only">
                      {' '}
                      ({COPY.literal[locale]}, {COPY.struck[locale]})
                    </span>
                  </>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function han(text: string): boolean {
  return /[一-鿿]/.test(text);
}

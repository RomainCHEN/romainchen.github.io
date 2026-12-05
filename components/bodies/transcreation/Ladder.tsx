'use client';

import { useState } from 'react';
import { inline } from '@/lib/inline';
import type { Locale, Section } from '@/content/types';
import { STRINGS } from './strings';

type Case = Extract<Section, { kind: 'schemas' }>['cases'][number];

/**
 * Four schema operations as a staircase of cognitive load.
 *
 * Each step is the case's own: its operation, its source title, the human
 * title over the literal or default rendering underneath. The steps rise to
 * their loads on a scroll timeline as the staircase comes up the page, each
 * on its own beat; with motion reduced they stand at full height. Choosing a
 * step opens its reading in place, and the rest stay put.
 */
export function Ladder({ cases, intro, locale }: { cases: Case[]; intro: string[]; locale: Locale }) {
  const steps = [...cases].sort((a, b) => a.load - b.load);
  const [chosen, setChosen] = useState(steps.length - 1);

  return (
    <div className="tcb-ladder">
      <p className="tcb-ladder-k cb-kicker">{STRINGS.ladder[locale]}</p>
      <div className="cb-prose tcb-ladder-intro">
        {intro.map((paragraph, i) => (
          <p key={i}>{inline(paragraph)}</p>
        ))}
      </div>
      <div className="tcb-ladder-steps">
        {steps.map((step, i) => {
          const on = i === chosen;
          return (
            <div key={step.source} className="tcb-ladder-step" data-on={on ? 'true' : 'false'} style={{ '--i': i, '--load': step.load } as React.CSSProperties}>
              <button
                type="button"
                className="tcb-ladder-head cb-card"
                aria-expanded={on}
                data-accent={on ? 'top' : undefined}
                onClick={() => setChosen(i)}
              >
                <span className="tcb-ladder-op">{step.operation[locale]}</span>
                <span className="tcb-ladder-load cb-pill" data-quiet="true">
                  {STRINGS.load[locale]} {step.load}/4
                </span>
                <span className="tcb-ladder-source cb-small" lang={han(step.source) ? 'zh-Hans' : 'en'}>
                  {step.source}
                </span>
                <span className="tcb-ladder-human" lang={han(step.human) ? 'zh-Hans' : 'en'}>
                  <span className="sr-only">{STRINGS.human[locale]}: </span>
                  {step.human}
                </span>
                <span className="tcb-ladder-literal cb-small">
                  {step.human === step.machine ? (
                    STRINGS.same[locale]
                  ) : (
                    <>
                      <span className="sr-only">{STRINGS.literal[locale]}: </span>
                      <s lang={han(step.machine) ? 'zh-Hans' : 'en'}>{step.machine}</s>
                    </>
                  )}
                </span>
              </button>
              <span className="tcb-ladder-riser" aria-hidden="true" />
            </div>
          );
        })}
      </div>
      <div className="tcb-ladder-read cb-card" aria-live="polite">
        <p className="tcb-ladder-read-k cb-kicker">
          {steps[chosen].operation[locale]} · {steps[chosen].source}
        </p>
        <p className="cb-prose">{inline(steps[chosen].reading[locale])}</p>
      </div>
    </div>
  );
}

function han(text: string): boolean {
  return /[一-鿿]/.test(text);
}

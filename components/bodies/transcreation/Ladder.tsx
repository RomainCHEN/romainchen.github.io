'use client';

import { useEffect, useRef, useState } from 'react';
import { inline } from '@/lib/inline';
import type { Locale, Section } from '@/content/types';
import { STRINGS } from './strings';

type Case = Extract<Section, { kind: 'schemas' }>['cases'][number];

/**
 * Four schema operations as a staircase of cognitive load.
 *
 * Each step is the case's own: its operation, its source title, the human
 * title over the literal or default rendering underneath. As the staircase
 * comes into view the steps rise one after another, each to the height its
 * load gives it, and stay up; scrolling back past it lowers them again.
 * Choosing a step opens its reading in place, and the rest stay put.
 */
export function Ladder({ cases, intro, locale }: { cases: Case[]; intro: string[]; locale: Locale }) {
  const steps = [...cases].sort((a, b) => a.load - b.load);
  const [chosen, setChosen] = useState(steps.length - 1);
  const ref = useRef<HTMLDivElement>(null);

  // The stairs start down, and rise once the ladder is in view. Stated on
  // the node the stylesheet reads, so no render is caused by the observer.
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    node.dataset.risen = 'false';
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        node.dataset.risen = 'true';
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="tcb-ladder" ref={ref} data-risen="true">
      <p className="tcb-ladder-k">{STRINGS.ladder[locale]}</p>
      <div className="tcb-copy tcb-ladder-intro">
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
                className="tcb-ladder-head"
                aria-expanded={on}
                onClick={() => setChosen(i)}
              >
                <span className="tcb-ladder-op">{step.operation[locale]}</span>
                <span className="tcb-ladder-load">
                  {STRINGS.load[locale]} {step.load}/4
                </span>
                <span className="tcb-ladder-source" lang={han(step.source) ? 'zh-Hans' : 'en'}>
                  {step.source}
                </span>
                <span className="tcb-ladder-human" lang={han(step.human) ? 'zh-Hans' : 'en'}>
                  {step.human}
                </span>
                <span className="tcb-ladder-literal">
                  {step.human === step.machine ? (
                    STRINGS.same[locale]
                  ) : (
                    <s lang={han(step.machine) ? 'zh-Hans' : 'en'}>{step.machine}</s>
                  )}
                </span>
              </button>
              <span className="tcb-ladder-riser" aria-hidden="true" />
            </div>
          );
        })}
      </div>
      <div className="tcb-ladder-read" aria-live="polite">
        <p className="tcb-ladder-read-k">
          {steps[chosen].operation[locale]} · {steps[chosen].source}
        </p>
        <p className="tcb-copy">{inline(steps[chosen].reading[locale])}</p>
      </div>
    </div>
  );
}

function han(text: string): boolean {
  return /[一-鿿]/.test(text);
}

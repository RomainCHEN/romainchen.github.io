'use client';

import { useEffect, useRef } from 'react';
import { Stage, playing, useSteps } from '../Stage';
import { IeltsCoverage } from './IeltsCoverage';
import { Device } from '../Device';
import { UI } from '@/content/site';
import { IE_ANSWER, IE_FORM, IE_HUB } from '@/lib/worlds/ielts';
import type { Locale } from '@/content/types';
import './ielts.css';

/**
 * IELTS Coach's stage: the interview form, the model answer built from it,
 * and the study site's sprint hub, set out in depth. Styles follow the
 * generated site (assets/summary_site/*.html in the ielts-coach repo).
 *
 * One run: two memories leave the form as chips and land in the answer
 * (film photography, Hangzhou), the expression the answer is built on is
 * highlighted and drops into the expression bank, and the topics the demo
 * learner has prepared light up in the season's coverage map.
 *
 * At the head of the case study the stage is operable: the coverage map
 * names each topic on hover or focus, and "Play it again" replays the run.
 */

/** ms before each step: 1 chips fly, 2 they land, 3 the expression is banked, 4-6 three topics light. */
const DELAYS = [420, 1150, 520, 260, 200, 200] as const;

export function IeltsStage({ label, locale, operable = false }: { label: string; locale: Locale; operable?: boolean }) {
  return (
    <Stage label={label} operable={operable} className="ie-stage-wrap">
      {({ run, still, replay }) => (
        <Composition run={run} still={still} replay={replay} operable={operable} locale={locale} />
      )}
    </Stage>
  );
}

function Composition({
  run,
  still,
  replay,
  operable,
  locale,
}: {
  run: number;
  still: boolean;
  replay: () => void;
  operable: boolean;
  locale: Locale;
}) {
  const step = useSteps(run, still, DELAYS);
  const root = useRef<HTMLDivElement>(null);

  // The chips' flight: measured from each form field to its place in the
  // answer, so it lands wherever the text happens to wrap. This is the one
  // motion that depends on layout; everything else is CSS keyed on the step.
  useEffect(() => {
    const node = root.current;
    if (step !== 1 || !node) return;
    const base = node.getBoundingClientRect();
    const flights = [...node.querySelectorAll<HTMLElement>('[data-chip-for]')].map((chip, k) => {
      const key = chip.dataset.chipFor;
      const from = node.querySelector(`[data-chip-src="${key}"]`)?.getBoundingClientRect();
      const to = node.querySelector(`[data-chip-dst="${key}"]`)?.getBoundingClientRect();
      if (!from || !to) throw new Error(`IELTS stage: no field or mark for chip "${key}"`);
      const x0 = from.left - base.left + 10;
      const y0 = from.top - base.top + 6;
      const dx = to.left - from.left - 10;
      const dy = to.top - from.top - 6;
      chip.style.left = `${x0}px`;
      chip.style.top = `${y0}px`;
      return chip.animate(
        [
          { transform: 'translate(0, 0) scale(1)', opacity: 0 },
          { transform: 'translate(0, -4px) scale(1.04)', opacity: 1, offset: 0.12 },
          { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 40}px) scale(1.05)`, opacity: 1, offset: 0.55 },
          { transform: `translate(${dx}px, ${dy}px) scale(0.92)`, opacity: 0 },
        ],
        { duration: 880, delay: k * 200, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'both' },
      );
    });
    return () => flights.forEach((f) => f.cancel());
  }, [step]);

  const hidden = operable ? {} : ({ 'aria-hidden': true } as const);

  return (
    <div className="ie-stage-outer">
      <div
        ref={root}
        className="ie-stage"
        {...playing(step, DELAYS)}
        data-step={step}
        data-landed={step >= 2 ? 'true' : 'false'}
        data-banked={step >= 3 ? 'true' : 'false'}
        {...hidden}
      >
        <div className="ie-form" data-depth style={{ '--depth': 10 } as React.CSSProperties} aria-hidden="true">
          <p className="ie-form-h">{IE_FORM.head}</p>
          {IE_FORM.fields.map((field) => (
            <div key={field.label} className="ie-field-row">
              <span className="ie-label">{field.label}</span>
              <span className="ie-field" data-chip-src={'chip' in field ? field.chip : undefined}>
                {field.value}
              </span>
            </div>
          ))}
        </div>

        <div className="ie-answer" data-depth style={{ '--depth': -6 } as React.CSSProperties} aria-hidden="true">
          <span className="ie-answer-h">{IE_ANSWER.head}</span>
          <p className="ie-answer-t">
            {IE_ANSWER.runs.map((run, i) =>
              'from' in run ? (
                <mark key={i} className="ie-in" data-chip-dst={run.from}>
                  {run.text}
                </mark>
              ) : 'hl' in run ? (
                <span key={i} className="ie-hl">
                  {run.text}
                </span>
              ) : (
                <span key={i}>{run.text}</span>
              ),
            )}
          </p>
          <div className="ie-expr">
            <span className="ie-expr-k">{IE_ANSWER.bankHead}</span>
            <b>{IE_ANSWER.expression}</b>
            <span>{IE_ANSWER.meaning}</span>
          </div>
        </div>

        <div className="ie-phone" data-depth style={{ '--depth': 4 } as React.CSSProperties}>
          <Device kind="iphone" width={262} tone="light">
            <div className="ie-phone-screen">
              <div className="ie-phone-top" aria-hidden="true">
                <p className="ie-phone-t">{IE_HUB.title}</p>
                <p className="ie-phone-s">{IE_HUB.sub}</p>
              </div>
              <div className="ie-stats" aria-hidden="true">
                {IE_HUB.stats.map((s) => (
                  <div key={s.label}>
                    <b>{s.n}</b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
              <IeltsCoverage lit={Math.max(0, step - 3)} operable={false} locale={locale} />
            </div>
          </Device>
        </div>

        {IE_FORM.fields.flatMap((field) =>
          'chip' in field ? (
            <span key={field.chip} className="ie-chip" data-chip-for={field.chip} aria-hidden="true">
              {field.chip}
            </span>
          ) : (
            []
          ),
        )}
      </div>
      {operable ? (
        <div className="ie-replay">
          <button type="button" className="ie-replay-btn" onClick={replay}>
            {UI.ieReplay[locale]}
          </button>
        </div>
      ) : null}
    </div>
  );
}

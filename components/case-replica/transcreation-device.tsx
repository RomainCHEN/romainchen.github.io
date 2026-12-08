'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { inline } from '@/lib/inline';
import { UI } from '@/content/site';
import type { L, Locale } from '@/content/types';
import './transcreation-device.css';

/** One station of the load axis: a schema operation and the film title it is shown with. */
export interface AxisCase {
  operation: string;
  /** Cognitive load, 1 to 4, as the content gives it. */
  load: number;
  source: string;
  human: string;
  machine: string;
  reading: string;
}

/** The two ends of the axis. */
const ENDS: { low: L; high: L } = {
  low: { en: 'Lowest load', zh: '最低负荷' },
  high: { en: 'Highest load', zh: '最高负荷' },
};

const HAN = /[一-鿿]/;

/** The language a film title is written in, for the voice that reads it. */
function lang(text: string): string {
  return HAN.test(text) ? 'zh-Hans' : 'en';
}

/** Cognitive load as four steps, the ones the case fills. */
function Load({ load, label }: { load: number; label: string }) {
  return (
    <span className="transcreation-load">
      <span className="transcreation-sr">
        {label} {load} / 4
      </span>
      {[1, 2, 3, 4].map((step) => (
        <i key={step} aria-hidden="true" data-on={step <= load ? 'true' : 'false'} style={{ height: `${4 + step * 3}px` }} />
      ))}
    </span>
  );
}

/**
 * How far a title had to travel: the four schema operations as stations on an
 * axis of cognitive load, lowest on the left and highest on the right. Choosing
 * a station runs the line out to it and shows that case's source title, human
 * release title, model default and reading underneath.
 *
 * The stations are tabs: the arrow keys move along the axis, Home and End go to
 * its ends, and the first station is the one shown until a reader asks for
 * another. On a narrow screen the axis turns upright and the case opens under
 * the station that is current.
 */
export function TranscreationAxis({
  heading,
  intro,
  cases,
  locale,
}: {
  heading: string;
  intro: string;
  /** The cases in load order, lowest first. */
  cases: AxisCase[];
  locale: Locale;
}) {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const last = cases.length - 1;

  function onKeyDown(event: KeyboardEvent) {
    let next: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = index === last ? 0 : index + 1;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = index === 0 ? last : index - 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="transcreation-axis">
      <h3 className="ec-h3">{inline(heading)}</h3>
      <p className="transcreation-axis-intro">{inline(intro)}</p>

      <div className="transcreation-body">
        <p className="transcreation-scale" aria-hidden="true">
          <span>{ENDS.low[locale]}</span>
          <b>{UI.cognitiveLoad[locale]}</b>
        </p>

        <div className="transcreation-stations" role="tablist" aria-label={heading} onKeyDown={onKeyDown}>
        {cases.map((item, i) => {
          const on = i === index;
          // How much of this station's stretch of the line the reader has covered.
          const fill = i < index ? 'full' : on ? 'half' : 'none';
          return (
            <div className="transcreation-station" key={item.operation} data-on={on ? 'true' : 'false'} data-fill={fill}>
              <button
                type="button"
                role="tab"
                className="transcreation-tab"
                id={`${id}-tab-${i}`}
                aria-selected={on}
                aria-controls={`${id}-panel-${i}`}
                tabIndex={on ? 0 : -1}
                ref={(node) => {
                  tabs.current[i] = node;
                }}
                onClick={() => setIndex(i)}
              >
                <span className="transcreation-rail" aria-hidden="true">
                  <span className="transcreation-dot" />
                </span>
                <span className="transcreation-tab-body">
                  <Load load={item.load} label={UI.cognitiveLoad[locale]} />
                  <span className="transcreation-op">{item.operation}</span>
                </span>
              </button>

              <div
                role="tabpanel"
                className="transcreation-panel"
                id={`${id}-panel-${i}`}
                aria-labelledby={`${id}-tab-${i}`}
                tabIndex={0}
              >
                <dl className="transcreation-titles">
                  <div>
                    <dt>{UI.sourceTitle[locale]}</dt>
                    <dd lang={lang(item.source)}>{item.source}</dd>
                  </div>
                  <div>
                    <dt>{UI.humanTitle[locale]}</dt>
                    <dd className="transcreation-human" lang={lang(item.human)}>
                      {item.human}
                    </dd>
                  </div>
                  <div>
                    <dt>{UI.machineTitle[locale]}</dt>
                    <dd className="transcreation-machine" lang={lang(item.machine)}>
                      {item.human === item.machine ? item.machine : <s>{item.machine}</s>}
                    </dd>
                  </div>
                </dl>
                <p className="transcreation-reading">{inline(item.reading)}</p>
              </div>
            </div>
          );
        })}
        </div>

        <p className="transcreation-scale transcreation-scale-high" aria-hidden="true">
          {ENDS.high[locale]}
        </p>
      </div>
    </div>
  );
}

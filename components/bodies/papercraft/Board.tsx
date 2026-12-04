'use client';

import { useState } from 'react';
import { RollingValue } from '@/components/case/RollingValue';
import { STR } from './strings';
import type { Locale } from '@/content/types';

const CELLS = 40;

/** 40 cells, dark with the rule off and lit with it on: 7, then 36. */
function DotGrid({ on }: { on: boolean }) {
  const lit = on ? 36 : 7;
  return (
    <ul className="pcb-dots" data-on={on ? 'true' : 'false'} aria-hidden="true">
      {Array.from({ length: CELLS }, (_, i) => (
        <li key={i} data-lit={i < lit ? 'true' : 'false'} style={{ '--i': i } as React.CSSProperties} />
      ))}
    </ul>
  );
}

/** A horizontal bar whose fill is the share of 84. */
function Bar({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div className="pcb-bar">
      <span className="pcb-bar-label">{label}</span>
      <span className="pcb-bar-track">
        <span className="pcb-bar-fill" style={{ '--w': `${(value / max) * 100}%` } as React.CSSProperties} />
      </span>
      <span className="pcb-bar-n">
        <RollingValue value={String(value)} />
      </span>
    </div>
  );
}

/** 360 of 373 as a ring. The wording under it states exactly what was counted. */
function Ring({ caption }: { caption: string }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  const share = 360 / 373;
  return (
    <figure className="pcb-ring">
      <svg viewBox="0 0 140 140" role="img" aria-label="360 / 373">
        <circle cx="70" cy="70" r={r} className="pcb-ring-track" />
        <circle
          cx="70"
          cy="70"
          r={r}
          className="pcb-ring-arc"
          strokeDasharray={`${c * share} ${c}`}
          transform="rotate(-90 70 70)"
        />
        <text x="70" y="66" textAnchor="middle" className="pcb-ring-n">
          360
        </text>
        <text x="70" y="86" textAnchor="middle" className="pcb-ring-d">
          / 373
        </text>
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/**
 * The results as a PaperCraft board. The rule's 40 paired topics fill the
 * screen as cells; the length cue and the first-pass rate sit under them.
 */
export function Board({
  locale,
  label,
  note,
  length,
  pass,
}: {
  locale: Locale;
  /** The word-class rule's own metric label, the board's subject. */
  label: string;
  note: string;
  length: string;
  pass: string;
}) {
  const [on, setOn] = useState(false);
  return (
    <div className="pcb-board">
      <div className="pcb-board-card pcb-board-main">
        <div className="pcb-board-top">
          <p>{label}</p>
          <div className="pcb-switch" role="group" aria-label={label}>
            <button type="button" data-on={!on ? 'true' : 'false'} aria-pressed={!on} onClick={() => setOn(false)}>
              {STR.rulesOff[locale]}
            </button>
            <button type="button" data-on={on ? 'true' : 'false'} aria-pressed={on} onClick={() => setOn(true)}>
              {STR.rulesOn[locale]}
            </button>
          </div>
        </div>
        <DotGrid on={on} />
        <p className="pcb-board-read">
          <RollingValue value={on ? '36' : '7'} /> <span>{STR.of40[locale]}</span>
          {note ? <em>{note}</em> : null}
        </p>
      </div>

      <div className="pcb-board-side">
        <div className="pcb-board-card">
          <p className="pcb-board-h">{length}</p>
          <Bar value={31} max={84} label={STR.prompt[locale]} />
          <Bar value={17} max={84} label={STR.code[locale]} />
          <p className="pcb-board-foot">{STR.of84[locale]}</p>
        </div>
        <div className="pcb-board-card pcb-board-ring">
          <Ring caption={pass} />
        </div>
      </div>
    </div>
  );
}

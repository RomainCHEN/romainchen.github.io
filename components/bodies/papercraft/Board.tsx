'use client';

import { useState } from 'react';
import { RollingValue } from '@/components/case/RollingValue';
import { STR } from './strings';
import { zhBreaks } from './blocks';
import type { Locale } from '@/content/types';

const CELLS = 40;

/**
 * 40 paired topics. With the rule off, seven drafts follow the word-class
 * rule; with it on, thirty-six. The reader switches between the two states
 * and the cells light or darken one after another.
 */
function DotTrack({ on }: { on: boolean }) {
  const lit = on ? 36 : 7;
  return (
    <div className="pcb-dots" role="img" aria-label={`${lit} / 40`}>
      {Array.from({ length: CELLS }, (_, i) => (
        <i
          key={i}
          data-lit={i < lit ? 'true' : 'false'}
          style={{ '--i': i } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

/** A horizontal bar whose fill is the share of 84. */
function Bar({ value, label }: { value: number; label: string }) {
  return (
    <div className="pcb-bar">
      <span className="pcb-bar-label">{label}</span>
      <span className="pcb-bar-track">
        <span className="pcb-bar-fill" style={{ '--w': `${(value / 84) * 100}%` } as React.CSSProperties} />
      </span>
      <span className="pcb-bar-n tnum">
        <RollingValue value={String(value)} />
      </span>
    </div>
  );
}

/** 360 of 373 as a ring; the wording under it states exactly what was counted. */
function Ring() {
  const r = 54;
  const c = 2 * Math.PI * r;
  const share = 360 / 373;
  return (
    <div className="pcb-ring-wrap">
      <svg className="pcb-ring" viewBox="0 0 140 140" role="img" aria-label="360 / 373">
        <circle cx="70" cy="70" r={r} className="pcb-ring-track" />
        <circle
          cx="70"
          cy="70"
          r={r}
          className="pcb-ring-arc"
          strokeDasharray={`${c * share} ${c}`}
          transform="rotate(-90 70 70)"
        />
      </svg>
      <p className="pcb-ring-n tnum" aria-hidden="true">
        <RollingValue value="360" />
        <span> / 373</span>
      </p>
    </div>
  );
}

/**
 * The logs and offline tests as a PaperCraft board. Every figure is the one
 * its section in content/projects/papercraft.ts gives, and no other.
 */
export function Board({
  locale,
  label,
  note,
  length,
  pass,
  lengthNote,
}: {
  locale: Locale;
  label: string;
  note: string;
  /** "31 → 17" from the metrics section. */
  length: string;
  pass: string;
  lengthNote: string;
}) {
  const [on, setOn] = useState(false);
  const [from, to] = length.split('→').map((n) => Number(n.trim()));

  return (
    <div className="pcb-board">
      <div className="pcb-card cb-card pcb-board-main">
        <div className="pcb-board-top">
          <p className="pcb-board-h">{label}</p>
          <div className="pcb-switch" role="group" aria-label={label}>
            <button type="button" data-on={!on ? 'true' : 'false'} aria-pressed={!on} onClick={() => setOn(false)}>
              {STR.rulesOff[locale]}
            </button>
            <button type="button" data-on={on ? 'true' : 'false'} aria-pressed={on} onClick={() => setOn(true)}>
              {STR.rulesOn[locale]}
            </button>
          </div>
        </div>
        <DotTrack on={on} />
        <p className="pcb-board-read cb-num tnum">
          <RollingValue key={String(on)} value={on ? '36' : '7'} />
          <span className="pcb-board-unit">{STR.of40[locale]}</span>
        </p>
        {note ? <p className="pcb-board-note">{note}</p> : null}
      </div>

      <div className="pcb-board-side">
        <div className="pcb-card cb-card">
          <p className="pcb-board-h">{STR.lengthLabel[locale]}</p>
          <Bar value={from} label={STR.promptBar[locale]} />
          <Bar value={to} label={STR.codeBar[locale]} />
          <p className="pcb-board-note">
            {STR.of84[locale]}
            {lengthNote ? ` · ${lengthNote}` : ''}
          </p>
        </div>
        <div className="pcb-card cb-card pcb-board-ringcard">
          <Ring />
          <p className="pcb-board-note">{zhBreaks(pass)}</p>
        </div>
      </div>
    </div>
  );
}

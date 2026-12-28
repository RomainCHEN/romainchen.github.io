'use client';

import { useState, type CSSProperties } from 'react';
import type { Board } from './types';

/** Where the handle rests: the first draft is the smaller part, as on the reference. */
const REST = 44;

/**
 * One state of the items under comparison, a cell each, with the count it
 * makes. The first state's count sits at the left edge and the second's at
 * the right, so each is read on its own side of the handle. A board that
 * carries `lines` is drawn as its text rows instead, one row a line.
 */
function BoardLayer({ board, side }: { board: Board; side: 'l' | 'r' }) {
  if (board.lines) {
    return (
      <ul className="ec-board-lines" data-side={side}>
        {board.lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    );
  }
  const cols = board.total > 48 ? 12 : 8;
  return (
    <div className="ec-board">
      <div
        className="ec-board-cells"
        role="img"
        aria-label={`${board.readout} ${board.unit}`}
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: board.total }, (_, i) => (
          <i key={i} data-lit={i < board.lit ? 'true' : 'false'} />
        ))}
      </div>
      <p className="ec-board-read" data-side={side}>
        <b>{board.readout}</b>
        <span>{board.unit}</span>
      </p>
    </div>
  );
}

/**
 * Before / after, as a slider. The two states are stacked, the first clipped
 * to the handle, and a range input over the whole frame takes the drag, the
 * touch and the keyboard. Both labels stay visible at rest and through most
 * of the range; a side only drops its label when the handle leaves it too
 * narrow to hold the pill. A narrow screen shows a comparison of text rows as
 * two stacked lists instead, with no handle; that is the stylesheet's doing,
 * keyed on `data-lines`.
 */
export function Compare({
  label,
  beforeLabel,
  afterLabel,
  before,
  after,
}: {
  label: string;
  beforeLabel: string;
  afterLabel: string;
  before: Board;
  after: Board;
}) {
  const [pos, setPos] = useState(REST);
  const [held, setHeld] = useState(false);
  // Hide a side's label only when its part of the frame gets too narrow for
  // the pill; at the resting position both sides stay labelled.
  const show = pos < 22 ? 'after' : pos > 78 ? 'before' : undefined;
  // Written only when both states are text rows, which is what a narrow
  // screen lays out one above the other instead of behind a handle.
  const lines = before.lines && after.lines ? 'true' : undefined;

  return (
    <div
      className="ec-ba"
      style={{ '--pos': `${pos}%` } as CSSProperties}
      data-show={show}
      data-held={held ? 'true' : undefined}
      data-lines={lines}
    >
      <div className="ec-ba-layer ec-ba-after">
        <BoardLayer board={after} side="r" />
      </div>
      <div className="ec-ba-layer ec-ba-before">
        <BoardLayer board={before} side="l" />
      </div>
      <span className="ec-ba-label l">{beforeLabel}</span>
      <span className="ec-ba-label r">{afterLabel}</span>
      <span className="ec-ba-handle" aria-hidden="true" />
      <input
        className="ec-ba-range"
        type="range"
        min={0}
        max={100}
        value={pos}
        aria-label={label}
        aria-valuetext={`${beforeLabel} ${pos}%, ${afterLabel} ${100 - pos}%`}
        onChange={(event) => setPos(Number(event.target.value))}
        onPointerDown={() => setHeld(true)}
        onPointerUp={() => setHeld(false)}
        onPointerCancel={() => setHeld(false)}
        onBlur={() => setHeld(false)}
      />
    </div>
  );
}

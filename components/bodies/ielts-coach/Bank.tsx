'use client';

import { useRef, useState } from 'react';
import type { Locale, Section } from '@/content/types';
import { CELLS, matches, type Cell, type FilterKey } from './data';
import { S } from './strings';

const COLUMNS = 10;

const FILTERS: { key: FilterKey; label: { en: string; zh: string } }[] = [
  { key: 'all', label: S.all },
  { key: 'part1', label: S.part1 },
  { key: 'part23', label: S.part23 },
  { key: 'new', label: S.fresh },
  { key: 'retained', label: S.retained },
];

/**
 * The 100-topic bank as a grid of squares. A filter narrows it; hovering or
 * focusing a square reads its topic out below, and the 88 squares that apply
 * to mainland candidates stay filled while the 12 that do not stay open. The
 * season's section table sits under the grid.
 *
 * The grid is one tab stop: arrow keys move the focused square, Home and End
 * go to the first and last, and the grid is left with a single Tab. The
 * readout is the same aria-live region whichever square has focus.
 */
export function Bank({
  locale,
  table,
  tableId,
}: {
  locale: Locale;
  table: Extract<Section, { kind: 'table' }> | null;
  tableId: string | null;
}) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [on, setOn] = useState<Cell | null>(null);
  const [at, setAt] = useState(0);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const shown = CELLS.filter((cell) => matches(cell, filter));
  const mainland = shown.filter((cell) => cell.mainland).length;

  const read = (cell: Cell | null) => {
    if (cell) setOn(cell);
  };

  const move = (to: number) => {
    const next = Math.max(0, Math.min(CELLS.length - 1, to));
    setAt(next);
    read(CELLS[next]);
    cells.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent, i: number) => {
    let next: number | null = null;
    if (event.key === 'ArrowRight') next = i + 1;
    else if (event.key === 'ArrowLeft') next = i - 1;
    else if (event.key === 'ArrowDown') next = i + COLUMNS;
    else if (event.key === 'ArrowUp') next = i - COLUMNS;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = CELLS.length - 1;
    if (next === null) return;
    event.preventDefault();
    move(next);
  };

  return (
    <div className="ie-bank">
      <p className="ie-bank-head">
        <span className="cb-num">{shown.length}</span>
        <span className="cb-lead ie-count-of">/ {CELLS.length} {S.topics[locale]}</span>
        <span className="cb-small ie-bank-count-note">
          {mainland} {S.shownCount[locale]}
        </span>
      </p>

      <div className="ie-filters" role="group" aria-label={S.filters[locale]}>
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className="cb-pill ie-filter"
            data-quiet={f.key === filter ? undefined : 'true'}
            aria-pressed={f.key === filter}
            onClick={() => setFilter(f.key)}
          >
            {f.label[locale]}
          </button>
        ))}
      </div>

      <div className="ie-grid" role="group" aria-label={S.grid[locale]} onMouseLeave={() => setOn(null)}>
        {CELLS.map((cell, i) => (
          <button
            key={cell.key}
            ref={(node) => {
              cells.current[i] = node;
            }}
            type="button"
            className="ie-cell"
            tabIndex={i === at ? 0 : -1}
            data-on={matches(cell, filter)}
            data-mainland={cell.mainland}
            data-carried={cell.carried}
            data-done={cell.done}
            aria-label={`${locale === 'zh' ? cell.topic.zh : cell.topic.en}${cell.mainland ? '' : `, ${S.outsideNote[locale]}`}`}
            onMouseEnter={() => read(cell)}
            onFocus={() => read(cell)}
            onClick={() => {
              setAt(i);
              read(cell);
            }}
            onKeyDown={(e) => onKeyDown(e, i)}
          />
        ))}
      </div>

      <p className="cb-small ie-readout" aria-live="polite">
        {on ? (
          <>
            <b>{locale === 'zh' ? on.topic.zh : on.topic.en}</b>
            <span>{locale === 'zh' ? on.topic.en : on.topic.zh}</span>
            <em className="cb-pill" data-quiet="true">
              {on.mainland ? S.mainlandNote[locale] : S.outsideNote[locale]}
            </em>
            {on.carried ? (
              <em className="cb-pill" data-quiet="true">
                {S.retained[locale]}
              </em>
            ) : null}
            {on.done ? <em className="cb-pill">{S.readyNote[locale]}</em> : null}
          </>
        ) : (
          <span>{S.hoverHint[locale]}</span>
        )}
      </p>

      {table ? (
        <div className="cb-card ie-table-wrap">
          <table className="cb-small ie-table" id={tableId ?? undefined}>
            <caption>{table.heading?.[locale]}</caption>
            <thead>
              <tr>
                {table.head.map((cell) => (
                  <th key={cell.en} scope="col">
                    {cell[locale]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row[0].en}>
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row">
                        {cell[locale]}
                      </th>
                    ) : (
                      <td key={c}>{cell[locale]}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}

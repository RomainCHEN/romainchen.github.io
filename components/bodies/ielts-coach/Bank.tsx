'use client';

import { useState } from 'react';
import type { Locale, Section } from '@/content/types';
import { CELLS, matches, type Cell, type FilterKey } from './data';
import { S } from './strings';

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
  const shown = CELLS.filter((cell) => matches(cell, filter));
  const mainland = shown.filter((cell) => cell.mainland).length;

  const read = (cell: Cell | null) => {
    if (cell) setOn(cell);
  };

  return (
    <div className="ie-bank">
      <p className="ie-bank-head">
        <span className="ie-count">{shown.length}</span>
        <span className="ie-count-of">/ {CELLS.length} {S.topics[locale]}</span>
        <span className="ie-bank-count-note">
          {mainland} {S.shownCount[locale]}
        </span>
      </p>

      <div className="ie-filters" role="group" aria-label={S.filters[locale]}>
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className="ie-filter"
            aria-pressed={f.key === filter}
            onClick={() => setFilter(f.key)}
          >
            {f.label[locale]}
          </button>
        ))}
      </div>

      <div className="ie-grid" role="group" aria-label={S.grid[locale]} onMouseLeave={() => setOn(null)}>
        {CELLS.map((cell) => (
          <button
            key={cell.key}
            type="button"
            className="ie-cell"
            data-on={matches(cell, filter)}
            data-mainland={cell.mainland}
            data-carried={cell.carried}
            data-done={cell.done}
            aria-label={`${locale === 'zh' ? cell.topic.zh : cell.topic.en}${cell.mainland ? '' : `, ${S.outsideNote[locale]}`}`}
            onMouseEnter={() => read(cell)}
            onFocus={() => read(cell)}
            onClick={() => read(cell)}
          />
        ))}
      </div>

      <p className="ie-readout" aria-live="polite">
        {on ? (
          <>
            <b>{locale === 'zh' ? on.topic.zh : on.topic.en}</b>
            <span>{locale === 'zh' ? on.topic.en : on.topic.zh}</span>
            <em>{on.mainland ? S.mainlandNote[locale] : S.outsideNote[locale]}</em>
            {on.carried ? <em>{S.retained[locale]}</em> : null}
            {on.done ? <em className="ie-done">{S.readyNote[locale]}</em> : null}
          </>
        ) : (
          <span>{S.hoverHint[locale]}</span>
        )}
      </p>

      {table ? (
        <table className="ie-table" id={tableId ?? undefined}>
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
      ) : null}
    </div>
  );
}

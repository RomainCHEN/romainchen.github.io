'use client';

import { useState } from 'react';
import type { Locale } from '@/content/types';
import { CELLS, matches, type FilterKey } from './data';
import { FILTERS, S } from './strings';

/** The 100-topic bank as a grid. Hover or focus a cell to read its topic. */
export function Bank({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const shown = CELLS.filter((cell) => matches(cell, filter)).length;

  return (
    <div className="ie-bank">
      <div className="ie-filters" role="group" aria-label={S.filters[locale]}>
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={f.key === filter}
            className="ie-filter"
            onClick={() => setFilter(f.key)}
          >
            {f.label[locale]}
          </button>
        ))}
        <span className="ie-count">{locale === 'zh' ? `${shown} 个话题` : `${shown} topics`}</span>
      </div>
      <div className="ie-grid" role="list">
        {CELLS.map((cell) => (
          <span
            key={cell.key}
            role="listitem"
            tabIndex={0}
            className="ie-cell"
            data-on={matches(cell, filter)}
            data-mainland={cell.mainland}
          >
            <span className="ie-tip">
              <b>{cell.topic.en}</b>
              <i>{cell.topic.zh}</i>
              <small>{cell.mainland ? S.mainlandMark[locale] : S.outsideMark[locale]}</small>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

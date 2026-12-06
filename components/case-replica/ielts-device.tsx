'use client';

import { useState } from 'react';
import { inline } from '@/lib/inline';
import type { L, Locale } from '@/content/types';
import './ielts-device.css';

export interface BankSectionRow {
  section: string;
  topics: string;
}

type BankFilter = 'all' | 'mainland' | 'p1' | 'p23' | 'non';
type CellKind = 'p1-new' | 'p1-ret' | 'p1-ess' | 'p23-new' | 'p23-ret' | 'non';

const COPY = {
  filterLabel: { en: 'Filter the 100 speaking topics by section', zh: '按口语题库部分筛选 100 个话题' },
  all: { en: 'All', zh: '全部' },
  mainland: { en: 'Mainland', zh: '内地适用' },
  p1: { en: 'Part 1', zh: 'Part 1' },
  p23: { en: 'Part 2 & 3', zh: 'Part 2 & 3' },
  non: { en: 'Non-mainland', zh: '非内地' },
  retainedStat: { en: 'carried over from May–Aug', zh: '个沿用上一季' },
  mainlandStat: { en: 'for mainland candidates', zh: '适用于内地考生' },
  gridTitle: { en: '100-topic seasonal map', zh: '100 题季度分布图' },
  gridHint: { en: '1 square = 1 speaking topic', zh: '每格代表 1 个口语话题' },
  legendP1New: { en: 'Part 1 new (11)', zh: 'Part 1 新增（11）' },
  legendP1Ret: { en: 'Part 1 retained (17)', zh: 'Part 1 沿用（17）' },
  legendP1Ess: { en: 'Part 1 essential (5)', zh: 'Part 1 必备（5）' },
  legendP23New: { en: 'Part 2 & 3 new (28)', zh: 'Part 2 & 3 新增（28）' },
  legendP23Ret: { en: 'Part 2 & 3 retained (27)', zh: 'Part 2 & 3 沿用（27）' },
  legendNon: { en: 'Non-mainland (12)', zh: '非内地（12）' },
  barLabel: { en: 'Proportional split of 100 speaking topics', zh: '100 个口语话题分部占比' },
} satisfies Record<string, L>;

/** Parse slash-separated integers ("11 / 17 / 5") strictly. */
function parseSlash(value: string): number[] {
  const parts = value.split('/').map((s) => Number(s.trim()));
  if (parts.length === 0 || parts.some((n) => Number.isNaN(n))) {
    throw new Error(`ielts device: "${value}" is not slash-separated numbers`);
  }
  return parts;
}

function matchesFilter(kind: CellKind, filter: BankFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'mainland') return kind !== 'non';
  if (filter === 'p1') return kind === 'p1-new' || kind === 'p1-ret' || kind === 'p1-ess';
  if (filter === 'p23') return kind === 'p23-new' || kind === 'p23-ret';
  return kind === 'non';
}

/**
 * IELTS Coach's Sep–Dec 2026 speaking bank as a seasonal distribution card
 * with a 10x10 topic-coverage waffle grid, proportional stacked bar, and
 * verified section breakdown. Counts are parsed directly from the table rows
 * in `content/projects/ielts-coach.ts`.
 */
export function IeltsBankMatrix({
  title,
  head,
  rows,
  locale,
}: {
  title?: string;
  head: [string, string];
  rows: BankSectionRow[];
  locale: Locale;
}) {
  const [filter, setFilter] = useState<BankFilter>('all');

  if (rows.length !== 4) {
    throw new Error(`ielts device: expected 4 speaking-bank rows, got ${rows.length}`);
  }
  const [p1New, p1Ret, p1Ess] = parseSlash(rows[0].topics);
  const [p23New, p23Ret] = parseSlash(rows[1].topics);
  const [nonP1, nonP23] = parseSlash(rows[2].topics);
  const [mainlandTotal, allTotal] = parseSlash(rows[3].topics);

  const p1Total = p1New + p1Ret + p1Ess;
  const p23Total = p23New + p23Ret;
  const nonTotal = nonP1 + nonP23;
  if (p1Total + p23Total !== mainlandTotal || mainlandTotal + nonTotal !== allTotal) {
    throw new Error('ielts device: speaking-bank section counts do not sum to total');
  }

  const cells: CellKind[] = [
    ...Array<CellKind>(p1New).fill('p1-new'),
    ...Array<CellKind>(p1Ret).fill('p1-ret'),
    ...Array<CellKind>(p1Ess).fill('p1-ess'),
    ...Array<CellKind>(p23New).fill('p23-new'),
    ...Array<CellKind>(p23Ret).fill('p23-ret'),
    ...Array<CellKind>(nonTotal).fill('non'),
  ];

  const filters: { id: BankFilter; label: string; count: number }[] = [
    { id: 'all', label: COPY.all[locale], count: allTotal },
    { id: 'mainland', label: COPY.mainland[locale], count: mainlandTotal },
    { id: 'p1', label: COPY.p1[locale], count: p1Total },
    { id: 'p23', label: COPY.p23[locale], count: p23Total },
    { id: 'non', label: COPY.non[locale], count: nonTotal },
  ];

  const rowFilterIds: BankFilter[] = ['p1', 'p23', 'non', 'mainland'];
  const rowTotals = [p1Total, p23Total, nonTotal, mainlandTotal];

  return (
    <div className="ib-wrap">
      <div className="ib-top">
        <div className="ib-heading">
          {title ? <h3 className="ec-h3">{inline(title)}</h3> : null}
          <div className="ib-stamps">
            <span className="ib-stamp" data-tone="main">
              <b>{`${mainlandTotal} / ${allTotal}`}</b> {COPY.mainlandStat[locale]}
            </span>
            <span className="ib-stamp" data-tone="carry">
              <b>48</b> {COPY.retainedStat[locale]}
            </span>
          </div>
        </div>

        <div className="ib-filters" role="group" aria-label={COPY.filterLabel[locale]}>
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className="ib-filter-btn"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              <span>{item.label}</span>
              <span className="ib-filter-count">{item.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="ib-card">
        <div className="ib-bar-wrap">
          <div className="ib-bar" role="img" aria-label={COPY.barLabel[locale]}>
            <span
              className="ib-seg"
              data-kind="p1-new"
              data-dim={!matchesFilter('p1-new', filter) ? 'true' : undefined}
              style={{ flexGrow: p1New }}
            />
            <span
              className="ib-seg"
              data-kind="p1-ret"
              data-dim={!matchesFilter('p1-ret', filter) ? 'true' : undefined}
              style={{ flexGrow: p1Ret }}
            />
            <span
              className="ib-seg"
              data-kind="p1-ess"
              data-dim={!matchesFilter('p1-ess', filter) ? 'true' : undefined}
              style={{ flexGrow: p1Ess }}
            />
            <span
              className="ib-seg"
              data-kind="p23-new"
              data-dim={!matchesFilter('p23-new', filter) ? 'true' : undefined}
              style={{ flexGrow: p23New }}
            />
            <span
              className="ib-seg"
              data-kind="p23-ret"
              data-dim={!matchesFilter('p23-ret', filter) ? 'true' : undefined}
              style={{ flexGrow: p23Ret }}
            />
            <span
              className="ib-seg"
              data-kind="non"
              data-dim={!matchesFilter('non', filter) ? 'true' : undefined}
              style={{ flexGrow: nonTotal }}
            />
          </div>
          <ul className="ib-legend">
            <li>
              <i data-kind="p1-new" />
              <span>{COPY.legendP1New[locale]}</span>
            </li>
            <li>
              <i data-kind="p1-ret" />
              <span>{COPY.legendP1Ret[locale]}</span>
            </li>
            <li>
              <i data-kind="p1-ess" />
              <span>{COPY.legendP1Ess[locale]}</span>
            </li>
            <li>
              <i data-kind="p23-new" />
              <span>{COPY.legendP23New[locale]}</span>
            </li>
            <li>
              <i data-kind="p23-ret" />
              <span>{COPY.legendP23Ret[locale]}</span>
            </li>
            <li>
              <i data-kind="non" />
              <span>{COPY.legendNon[locale]}</span>
            </li>
          </ul>
        </div>

        <div className="ib-body">
          <div className="ib-grid-panel">
            <div className="ib-grid-head">
              <span>{COPY.gridTitle[locale]}</span>
              <small>{COPY.gridHint[locale]}</small>
            </div>
            <div className="ib-waffle" aria-hidden="true">
              {cells.map((kind, i) => (
                <i
                  key={i}
                  className="ib-cell"
                  data-kind={kind}
                  data-dim={!matchesFilter(kind, filter) ? 'true' : undefined}
                />
              ))}
            </div>
          </div>

          <div className="ib-ledger-panel">
            <div className="ib-ledger-head" aria-hidden="true">
              <span>{head[0]}</span>
              <span>{head[1]}</span>
            </div>
            <ol className="ib-rows">
              {rows.map((row, i) => {
                const rowFilter = rowFilterIds[i];
                const active = filter === rowFilter;
                return (
                  <li key={row.section} className="ib-row" data-active={active ? 'true' : undefined}>
                    <button
                      type="button"
                      className="ib-row-btn"
                      aria-pressed={active}
                      onClick={() => setFilter(active ? 'all' : rowFilter)}
                    >
                      <span className="ib-row-title">{inline(row.section)}</span>
                      <span className="ib-row-val">
                        <b>{row.topics}</b>
                        <small>{`${rowTotals[i]}%`}</small>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { inline } from '@/lib/inline';
import type { L, Locale } from '@/content/types';
import './papercraft-device.css';

export interface CheckLedgerRow {
  check: string;
  auto: string;
  teacher: string;
  kind: 'code' | 'model';
}

export interface RuleScoreRow {
  teacher: 'A' | 'B';
  rule: string;
  off: string;
  on: string;
  p: string;
}

const CHECK_COPY = {
  filterLabel: { en: 'Filter checks by mechanism', zh: '按校验机制筛选' },
  all: { en: 'All', zh: '全部' },
  code: { en: 'Pure code', zh: '纯程序' },
  model: { en: 'Model-assisted', zh: '模型辅助' },
} satisfies Record<string, L>;

const RULE_COPY = {
  filterLabel: { en: 'Filter rules by teacher or significance', zh: '按教师或显著性筛选规则' },
  all: { en: 'All', zh: '全部' },
  teacherA: { en: 'Teacher A', zh: '教师 A' },
  teacherB: { en: 'Teacher B', zh: '教师 B' },
  sig: { en: 'p < .05', zh: 'p < .05' },
  off: { en: 'Off', zh: '关闭' },
  on: { en: 'On', zh: '开启' },
  sigNote: { en: 'Significant (Holm)', zh: '显著变化（Holm）' },
} satisfies Record<string, L>;

type CheckFilter = 'all' | 'code' | 'model';
type RuleFilter = 'all' | 'A' | 'B' | 'sig';

/** Parse "7 / 40" into [7, 40]. Fails loudly if the content format drifts. */
function parseRatio(value: string): [number, number] {
  const match = value.trim().match(/^(\d+)\s*\/\s*(\d+)$/);
  if (!match) throw new Error(`papercraft device: "${value}" is not an "a / b" fraction`);
  return [Number(match[1]), Number(match[2])];
}

function isSignificant(p: string): boolean {
  const cleaned = p.trim();
  if (cleaned.startsWith('<')) return true;
  const num = Number(cleaned);
  return !Number.isNaN(num) && num < 0.05;
}

function isBorderline(p: string): boolean {
  const num = Number(p.trim());
  return !Number.isNaN(num) && num >= 0.05 && num < 0.1;
}

/**
 * PaperCraft's seven pre-review checks as an exam spec ledger.
 * Visually splits the five deterministic code checks from the two
 * model-assisted checks and sets the teacher's judgement column off like a
 * marking margin.
 */
export function PaperCraftChecksLedger({
  title,
  head,
  rows,
  locale,
}: {
  title?: string;
  head: [string, string, string];
  rows: CheckLedgerRow[];
  locale: Locale;
}) {
  const [filter, setFilter] = useState<CheckFilter>('all');

  const codeCount = rows.filter((r) => r.kind === 'code').length;
  const modelCount = rows.filter((r) => r.kind === 'model').length;
  const visible = rows
    .map((row, idx) => ({ row, num: String(idx + 1).padStart(2, '0') }))
    .filter(({ row }) => filter === 'all' || row.kind === filter);

  const filters: { id: CheckFilter; label: string; count: number }[] = [
    { id: 'all', label: CHECK_COPY.all[locale], count: rows.length },
    { id: 'code', label: CHECK_COPY.code[locale], count: codeCount },
    { id: 'model', label: CHECK_COPY.model[locale], count: modelCount },
  ];

  return (
    <div className="pc-ledger">
      <div className="pc-ledger-top">
        {title ? <h3 className="ec-h3">{inline(title)}</h3> : null}
        <div className="pc-filters" role="group" aria-label={CHECK_COPY.filterLabel[locale]}>
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className="pc-filter-btn"
              data-kind={item.id}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              <span>{item.label}</span>
              <span className="pc-filter-count">{item.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="pc-sheet">
        <div className="pc-sheet-head" aria-hidden="true">
          <span>{head[0]}</span>
          <span>{head[1]}</span>
          <span>{head[2]}</span>
        </div>

        <ol className="pc-check-list">
          {visible.map(({ row, num }) => (
            <li key={row.check} className="pc-check-row" data-kind={row.kind}>
              <div className="pc-check-name">
                <span className="pc-check-num">{num}</span>
                <div className="pc-check-title-wrap">
                  <strong>{inline(row.check)}</strong>
                  <span className="pc-mech-pill" data-kind={row.kind}>
                    {row.kind === 'code' ? CHECK_COPY.code[locale] : CHECK_COPY.model[locale]}
                  </span>
                </div>
              </div>

              <div className="pc-check-auto">
                <span className="pc-cell-label">{head[1]}</span>
                <p>
                  <span className="pc-check-mark" data-kind={row.kind} aria-hidden="true">
                    {row.kind === 'code' ? '✓' : '◎'}
                  </span>
                  <span>{inline(row.auto)}</span>
                </p>
              </div>

              <div className="pc-check-teacher">
                <span className="pc-cell-label">{head[2]}</span>
                <p>{inline(row.teacher)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/**
 * PaperCraft's eight accepted rules across 40 paired topics as an interactive
 * trial scoreboard. Each row draws the Off-to-On proportion along a shared
 * 0–100% scale beside its Exact McNemar Holm-adjusted p-value.
 */
export function PaperCraftRulesScoreboard({
  title,
  head,
  rows,
  caption,
  locale,
}: {
  title?: string;
  head: string[];
  rows: RuleScoreRow[];
  caption?: string;
  locale: Locale;
}) {
  const [filter, setFilter] = useState<RuleFilter>('all');

  const countA = rows.filter((r) => r.teacher === 'A').length;
  const countB = rows.filter((r) => r.teacher === 'B').length;
  const countSig = rows.filter((r) => isSignificant(r.p)).length;

  const visible = rows.filter((row) => {
    if (filter === 'all') return true;
    if (filter === 'sig') return isSignificant(row.p);
    return row.teacher === filter;
  });

  const filters: { id: RuleFilter; label: string; count: number }[] = [
    { id: 'all', label: RULE_COPY.all[locale], count: rows.length },
    { id: 'A', label: RULE_COPY.teacherA[locale], count: countA },
    { id: 'B', label: RULE_COPY.teacherB[locale], count: countB },
    { id: 'sig', label: RULE_COPY.sig[locale], count: countSig },
  ];

  return (
    <div className="pc-rules">
      <div className="pc-ledger-top">
        {title ? <h3 className="ec-h3">{inline(title)}</h3> : null}
        <div className="pc-filters" role="group" aria-label={RULE_COPY.filterLabel[locale]}>
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className="pc-filter-btn"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              <span>{item.label}</span>
              <span className="pc-filter-count">{item.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="pc-sheet">
        <div className="pc-rules-legend" aria-hidden="true">
          <span className="pc-legend-item">
            <i className="pc-swatch-off" />
            {RULE_COPY.off[locale]}
          </span>
          <span className="pc-legend-item">
            <i className="pc-swatch-on" />
            {RULE_COPY.on[locale]}
          </span>
          <span className="pc-legend-item">
            <i className="pc-swatch-sig" />
            {RULE_COPY.sigNote[locale]}
          </span>
        </div>

        <div className="pc-rules-head" aria-hidden="true">
          <span>{head[1]}</span>
          <span>
            {head[2]} → {head[3]}
          </span>
          <span>{head[4]}</span>
        </div>

        <ol className="pc-rule-list">
          {visible.map((row) => {
            const [offN, offTotal] = parseRatio(row.off);
            const [onN, onTotal] = parseRatio(row.on);
            const offPct = Math.round((offN / offTotal) * 100);
            const onPct = Math.round((onN / onTotal) * 100);
            const sig = isSignificant(row.p);
            const borderline = isBorderline(row.p);
            const spanStart = Math.min(offPct, onPct);
            const spanWidth = Math.abs(onPct - offPct);

            return (
              <li key={`${row.teacher}-${row.rule}`} className="pc-rule-row" data-sig={sig ? 'true' : undefined}>
                <div className="pc-rule-main">
                  <span className="pc-teacher-badge" data-teacher={row.teacher}>
                    {row.teacher}
                  </span>
                  <span className="pc-rule-text">{inline(row.rule)}</span>
                </div>

                <div className="pc-rule-meter">
                  <div className="pc-rule-counts">
                    <span className="pc-count-off">
                      <small>{head[2]}</small> {row.off}
                    </span>
                    <span className="pc-count-arrow" aria-hidden="true">
                      →
                    </span>
                    <span className="pc-count-on">
                      <small>{head[3]}</small> <b>{row.on}</b>
                    </span>
                  </div>
                  <div className="pc-track" aria-hidden="true">
                    <span className="pc-track-base" style={{ width: `${offPct}%` }} />
                    {spanWidth > 0 ? (
                      <span
                        className="pc-track-gain"
                        data-sig={sig ? 'true' : undefined}
                        style={{ left: `${spanStart}%`, width: `${spanWidth}%` }}
                      />
                    ) : null}
                    <span className="pc-dot-off" style={{ left: `${offPct}%` }} />
                    <span
                      className="pc-dot-on"
                      data-sig={sig ? 'true' : undefined}
                      style={{ left: `${onPct}%` }}
                    />
                  </div>
                </div>

                <div className="pc-rule-p">
                  <span className="pc-cell-label">{head[4]}</span>
                  <span
                    className="pc-p-badge"
                    data-tier={sig ? 'sig' : borderline ? 'border' : 'ns'}
                  >
                    {row.p}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {caption ? <p className="ec-caption">{inline(caption)}</p> : null}
    </div>
  );
}

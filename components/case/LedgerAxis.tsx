'use client';

import { useId, useState } from 'react';
import { UI } from '@/content/site';
import { inline } from '@/lib/inline';
import type { Evidence, L, Locale } from '@/content/types';

/** How far along each state is, as a share of the axis. */
const STAGE: Record<Evidence, number> = {
  planned: 0,
  designed: 1,
  collecting: 2,
  instrumented: 2,
  piloted: 2,
  shipped: 3,
};

/** Node shape: shipped solid, under way half filled, designed hollow, planned dashed. */
function fillOf(state: Evidence): 'solid' | 'half' | 'hollow' | 'dashed' {
  if (state === 'shipped') return 'solid';
  if (state === 'planned') return 'dashed';
  if (state === 'designed') return 'hollow';
  return 'half';
}

/**
 * The evidence ledger as a horizontal axis. Every component is a node on the
 * axis, its fill saying its state; hovering, focusing or pressing a node
 * opens its detail below the axis. Every label and detail is also in the
 * list underneath for print and for readers who prefer it, and on a phone
 * the axis is a vertical list.
 */
export function LedgerAxis({
  items,
  locale,
}: {
  items: { label: L; state: Evidence; detail: L }[];
  locale: Locale;
}) {
  const [open, setOpen] = useState(0);
  const id = useId();
  const current = items[open];

  return (
    <div className="ledger" style={{ '--nodes': items.length } as React.CSSProperties}>
      <div className="ledger-axis" role="tablist" aria-label={UI.evidence[locale]}>
        <span className="ledger-line" aria-hidden="true" />
        {items.map((item, i) => (
          <button
            key={item.label.en}
            type="button"
            role="tab"
            id={`${id}-t${i}`}
            aria-selected={i === open}
            aria-controls={`${id}-p`}
            tabIndex={i === open ? 0 : -1}
            data-fill={fillOf(item.state)}
            data-stage={STAGE[item.state]}
            className="ledger-node"
            onMouseEnter={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            onClick={() => setOpen(i)}
            onKeyDown={(e) => {
              const n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
              if (!n) return;
              e.preventDefault();
              const next = (i + n + items.length) % items.length;
              setOpen(next);
              (e.currentTarget.parentElement?.querySelectorAll('button')[next] as HTMLButtonElement | undefined)?.focus();
            }}
          >
            <span className="ledger-dot" aria-hidden="true" />
            <span className="ledger-label">{item.label[locale]}</span>
            <span className="ledger-state">{UI.evidenceStates[item.state][locale]}</span>
          </button>
        ))}
      </div>
      <div id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-t${open}`} className="ledger-detail w-panel" key={open}>
        <p className="ledger-detail-state">{UI.evidenceStates[current.state][locale]}</p>
        <h3 className="ledger-detail-label">{current.label[locale]}</h3>
        <p className="ledger-detail-body">{inline(current.detail[locale])}</p>
      </div>
      <ul className="ledger-legend" aria-hidden="true">
        {(['shipped', 'piloted', 'designed', 'planned'] as Evidence[]).map((s) => (
          <li key={s}>
            <span className="ledger-dot" data-fill={fillOf(s)} />
            {UI.evidenceStates[s][locale]}
          </li>
        ))}
      </ul>
      {/* Paper cannot hover: print lists every component with its detail. */}
      <ul className="ledger-print" aria-hidden="true">
        {items.map((item) => (
          <li key={item.label.en}>
            <strong>{item.label[locale]}</strong> · {UI.evidenceStates[item.state][locale]}. {inline(item.detail[locale])}
          </li>
        ))}
      </ul>
    </div>
  );
}

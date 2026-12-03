'use client';

import { useRef, useState } from 'react';
import { UI } from '@/content/site';
import type { L, Locale } from '@/content/types';

interface SchemaCase {
  operation: L;
  load: 1 | 2 | 3 | 4;
  source: string;
  human: string;
  machine: string;
  reading: L;
}

/** Cognitive load as a step height, the same ladder the poster draws. */
function LoadSteps({ load, label }: { load: number; label: string }) {
  return (
    <span className="flex shrink-0 items-end gap-[3px]" title={`${label}: ${load}/4`}>
      <span className="sr-only">{`${label} ${load} / 4`}</span>
      {[1, 2, 3, 4].map((step) => (
        <span
          key={step}
          aria-hidden="true"
          data-tick={step <= load ? 'filled' : 'empty'}
          className={`w-1.5 ${step <= load ? 'bg-ink-soft' : 'bg-rule-strong'}`}
          style={{ height: `${4 + step * 3}px` }}
        />
      ))}
    </span>
  );
}

/**
 * The four schema operations, side by side with the actual titles.
 *
 * The point of the interaction is comparison: the same slot shows what a human
 * did and what a default rendering produces, so the reader sees the divergence
 * rather than reading a description of it.
 */
export function SchemaCases({
  cases,
  label,
  locale,
}: {
  cases: SchemaCase[];
  /** Names the tablist for assistive technology: the section's heading. */
  label: string;
  locale: Locale;
}) {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = cases[index];
  const same = active.human === active.machine;

  function onKeyDown(event: React.KeyboardEvent) {
    const last = cases.length - 1;
    let next: number | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    if (next === null) return;
    event.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="flex flex-col border-t border-rule"
      >
        {cases.map((item, i) => {
          const selected = i === index;
          return (
            <button
              key={item.operation.en}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              role="tab"
              type="button"
              id={`schema-tab-${i}`}
              aria-selected={selected}
              aria-controls={`schema-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setIndex(i)}
              className={`tint relative flex items-center justify-between gap-3 border-b border-rule py-3.5 pr-1 pl-3 text-left ${
                selected ? 'text-ink' : 'text-ink-soft hover:text-ink'
              }`}
            >
              <span
                aria-hidden="true"
                className="tab-rule-v absolute inset-y-2 left-0 w-[2px] bg-mark-red"
                data-on={selected ? 'true' : 'false'}
              />
              <span className="text-aux">{item.operation[locale]}</span>
              <LoadSteps load={item.load} label={UI.cognitiveLoad[locale]} />
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`schema-panel-${index}`}
        aria-labelledby={`schema-tab-${index}`}
        tabIndex={0}
      >
        <dl className="grid gap-px overflow-hidden border border-rule bg-rule sm:grid-cols-3">
          <div className="bg-raise p-4">
            <dt className="text-aux text-muted">{UI.sourceTitle[locale]}</dt>
            <dd className="mt-2 font-display text-xl text-ink">{active.source}</dd>
          </div>
          <div className="bg-raise p-4">
            <dt className="text-aux text-muted">{UI.humanTitle[locale]}</dt>
            <dd className="mt-2 font-display text-xl text-ink">{active.human}</dd>
          </div>
          <div className="bg-raise p-4">
            <dt className="text-aux text-muted">{UI.machineTitle[locale]}</dt>
            <dd className="mt-2 font-display text-xl text-ink-soft">
              {same ? (
                active.machine
              ) : (
                <s className="decoration-mark-red decoration-2">{active.machine}</s>
              )}
            </dd>
          </div>
        </dl>

        <p className="prose-body measure mt-6 text-pretty">{active.reading[locale]}</p>
      </div>
    </div>
  );
}

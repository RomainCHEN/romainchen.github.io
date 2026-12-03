'use client';

import { useRef, useState } from 'react';
import { UI } from '@/content/site';
import type { L, Locale } from '@/content/types';

interface Stage {
  id: string;
  title: L;
  what: L;
  why: L;
}

/**
 * A pipeline, presented as a tablist.
 *
 * A static diagram would need every stage's rationale on screen at once, which
 * is unreadable; a hover tooltip would be unusable on touch and invisible to
 * keyboards. A tablist with arrow-key navigation is the boring correct answer,
 * and the active stage is marked by a red pen rule drawn across its top.
 */
export function Pipeline({
  stages,
  label,
  locale,
}: {
  stages: Stage[];
  /** Names the tablist for assistive technology: the section's heading. */
  label: string;
  locale: Locale;
}) {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = stages[index];

  function onKeyDown(event: React.KeyboardEvent) {
    const last = stages.length - 1;
    let next: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = index === last ? 0 : index + 1;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = index === 0 ? last : index - 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    setIndex(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="mt-8">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="no-scrollbar flex overflow-x-auto border-y border-rule"
      >
        {stages.map((stage, i) => {
          const selected = i === index;
          return (
            <button
              key={stage.id}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              role="tab"
              type="button"
              id={`stage-tab-${stage.id}`}
              aria-selected={selected}
              aria-controls={`stage-panel-${stage.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setIndex(i)}
              className={`tint relative flex min-w-28 flex-1 flex-col items-start gap-1 border-r border-rule px-3 py-3.5 text-left last:border-r-0 ${
                selected ? 'bg-raise text-ink' : 'text-ink-soft hover:text-ink'
              }`}
            >
              <span
                aria-hidden="true"
                className="tab-rule absolute inset-x-0 top-0 h-[2px] bg-mark-red"
                data-on={selected ? 'true' : 'false'}
              />
              <span className="font-mono text-data text-muted tnum">{stage.id}</span>
              <span className="text-aux leading-snug">{stage.title[locale]}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`stage-panel-${active.id}`}
        aria-labelledby={`stage-tab-${active.id}`}
        tabIndex={0}
        className="grid gap-x-10 gap-y-6 pt-8 xl:grid-cols-2"
      >
        <div>
          <h3 className="text-aux text-muted">{UI.what[locale]}</h3>
          <p className="prose-body measure mt-2 text-ink text-pretty">{active.what[locale]}</p>
        </div>
        <div>
          <h3 className="text-aux text-muted">{UI.why[locale]}</h3>
          <p className="prose-body measure mt-2 text-pretty">{active.why[locale]}</p>
        </div>
      </div>
    </div>
  );
}

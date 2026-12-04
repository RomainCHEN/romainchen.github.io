'use client';

import { useState } from 'react';
import { inline } from '@/lib/inline';
import type { Evidence } from '@/content/types';

const MARK: Record<string, 'full' | 'half' | 'empty'> = {
  shipped: 'full',
  piloted: 'full',
  instrumented: 'half',
  collecting: 'half',
  designed: 'empty',
  planned: 'empty',
};

/** One evidence line as a PaperCraft check badge. The detail opens on click. */
export function Badges({
  items,
  states,
}: {
  items: { label: string; state: Evidence; detail: string; stateWord: string }[];
  states: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="pcb-badges" aria-label={states}>
      {items.map((item, i) => {
        const mark = MARK[item.state] ?? 'empty';
        const on = open === i;
        return (
          <li key={item.label}>
            <button
              type="button"
              className="pcb-badge"
              data-mark={mark}
              aria-expanded={on}
              onClick={() => setOpen(on ? null : i)}
            >
              <span className="pcb-badge-tick" data-mark={mark} aria-hidden="true" />
              <span className="pcb-badge-label">{inline(item.label)}</span>
              <span className="pcb-badge-state">{item.stateWord}</span>
            </button>
            {on ? <p className="pcb-badge-detail">{inline(item.detail)}</p> : null}
          </li>
        );
      })}
    </ul>
  );
}

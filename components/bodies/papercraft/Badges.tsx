'use client';

import { useState } from 'react';
import { inline } from '@/lib/inline';
import { zhBreaks } from './blocks';
import type { Evidence } from '@/content/types';

/**
 * How much of the claim is actually behind each item, as three marks: a full
 * tick where it is in use, a half tick where it was piloted or has data, and
 * an empty ring where it is built or planned and nothing has been collected.
 * The label of each state is printed too, so the mark never has to be read
 * on its own.
 */
const MARK: Record<Evidence, 'full' | 'half' | 'empty'> = {
  shipped: 'full',
  piloted: 'half',
  collecting: 'half',
  instrumented: 'empty',
  designed: 'empty',
  planned: 'empty',
};

/** One evidence line as a PaperCraft check badge. The detail opens in place. */
export function Badges({
  items,
  label,
}: {
  items: { label: string; state: Evidence; detail: string; stateWord: string }[];
  label: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="pcb-badges" aria-label={label}>
      {items.map((item, i) => {
        const mark = MARK[item.state];
        const on = open === i;
        return (
          <li key={item.label} data-open={on ? 'true' : 'false'}>
            <button
              type="button"
              className="pcb-badge cb-card"
              data-mark={mark}
              aria-expanded={on}
              onClick={() => setOpen(on ? null : i)}
            >
              <span className="pcb-badge-tick" data-mark={mark} aria-hidden="true" />
              <span className="pcb-badge-label">{zhBreaks(inline(item.label))}</span>
              <span className="pcb-badge-state">{item.stateWord}</span>
            </button>
            {on ? <p className="pcb-badge-detail">{zhBreaks(inline(item.detail))}</p> : null}
          </li>
        );
      })}
    </ul>
  );
}

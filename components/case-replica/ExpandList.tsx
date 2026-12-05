'use client';

import { useId, useState } from 'react';
import type { ExpandItem } from './types';
import { inline } from '@/lib/inline';

/**
 * A list whose entries open in place: the label and its state are the row,
 * and the detail appears under it when the row is pressed. One entry is open
 * at a time, and nothing is open until a reader asks.
 */
export function ExpandList({ items }: { items: ExpandItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  return (
    <ul className="ec-expand">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <li key={item.label}>
            <button
              type="button"
              aria-expanded={on}
              aria-controls={`${id}-${i}`}
              onClick={() => setOpen(on ? null : i)}
            >
              <span className="ec-expand-label">{inline(item.label)}</span>
              {item.stateWord ? (
                <span className="ec-expand-state" data-state={item.state}>
                  {item.stateWord}
                </span>
              ) : null}
            </button>
            {on ? (
              <p className="ec-expand-detail" id={`${id}-${i}`}>
                {inline(item.detail)}
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

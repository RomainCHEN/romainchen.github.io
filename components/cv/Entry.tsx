'use client';

import { useId, useState, type ReactNode } from 'react';
import './entry.css';

/**
 * One row of a table of contents that opens in place: a lead (a logo tile or
 * a year), the summary, and a round "+" that turns into "×" as the detail
 * below grows in. The whole row is the hit area; the button carries the
 * state for assistive technology.
 *
 * Paper sees every row open and no button (entry.css), so the printed CV is
 * the same document whatever the reader had open on screen.
 */
export function Entry({
  lead,
  head,
  panel,
  label,
  defaultOpen = false,
  className = '',
}: {
  lead?: ReactNode;
  head: ReactNode;
  panel?: ReactNode;
  /** Accessible name of the toggle, e.g. "Details: <title>". */
  label: string;
  defaultOpen?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const panelId = `xp-${id}`;

  return (
    <div className={`xp ${className}`} data-open={panel ? String(open) : undefined}>
      <div className="xp-head">
        {lead}
        <div className="xp-sum">{head}</div>
        {panel ? (
          <button
            type="button"
            className="xp-toggle"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={label}
            onClick={() => setOpen((o) => !o)}
            data-print="hide"
          >
            <span className="xp-plus" aria-hidden="true" />
          </button>
        ) : (
          /* A row with nothing to open keeps the width of the button, so what
             sits at the right of its summary ends on the same line as the
             rows that have one. */
          <span className="xp-toggle-gap" aria-hidden="true" data-print="hide" />
        )}
      </div>
      {panel ? (
        <div id={panelId} className="xp-panel" inert={!open}>
          <div className="xp-panel-inner">{panel}</div>
        </div>
      ) : null}
    </div>
  );
}

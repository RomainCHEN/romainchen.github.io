'use client';

import { useId, useState, type ReactNode } from 'react';
import '@/components/cv/entry.css';

/**
 * A text button that opens a panel below it with the CV rows' height and
 * opacity transition. Used for the degree cards' full course lists and the
 * body passages' full text.
 */
export function Disclosure({
  more,
  less,
  children,
  className = '',
}: {
  more: string;
  less: string;
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`xp ${className}`} data-open={String(open)}>
      <div className="xp-panel" id={`dc-${id}`} inert={!open}>
        <div className="xp-panel-inner">{children}</div>
      </div>
      <button
        type="button"
        className="about-more"
        aria-expanded={open}
        aria-controls={`dc-${id}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{open ? less : more}</span>
        <span className="xp-plus" aria-hidden="true" />
      </button>
    </div>
  );
}

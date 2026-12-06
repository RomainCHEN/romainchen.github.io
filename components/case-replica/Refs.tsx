'use client';

import { useState } from 'react';
import { EC } from './strings';
import type { Locale } from '@/content/types';

/** How many references stay open before the rest fold away. */
const SHOWN = 4;

/**
 * A case page's selected references. The first few stay open, so the page
 * still shows what its claims rest on; the rest sit behind one button for the
 * reader who wants the full list.
 */
export function Refs({ items, locale }: { items: { text: string; href?: string }[]; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const shown = open ? items : items.slice(0, SHOWN);
  return (
    <div className="ec-refs-block" data-reveal>
      <ol className="ec-refs">
        {shown.map((item) => (
          <li key={item.text}>
            {item.href ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.text}
              </a>
            ) : (
              item.text
            )}
          </li>
        ))}
      </ol>
      {items.length > SHOWN ? (
        <button
          type="button"
          className="ec-refs-more"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? EC.refsLess[locale] : EC.refsMore[locale]}
          <span aria-hidden="true">{open ? '−' : '+'}</span>
        </button>
      ) : null}
    </div>
  );
}

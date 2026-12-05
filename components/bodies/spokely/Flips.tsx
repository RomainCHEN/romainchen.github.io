'use client';

import { useState } from 'react';
import { inline } from '@/lib/inline';
import type { Locale } from '@/content/types';
import { STRINGS } from './strings';

/**
 * One card per counter-finding: the finding on the front, the design change
 * it produced on the back, both quoted from the case's table.
 *
 * The cards sit in one row of equal height on a wide screen. Each turns about
 * its vertical axis, like a card held up and flipped; the two faces are the
 * same size and both in the markup, so the row never moves. The whole card is
 * the button, so a keyboard reaches it and a screen reader hears which face
 * it is on.
 */
export function Flips({ rows, locale }: { rows: { en: string; zh: string }[][]; locale: Locale }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="spb-flips">
      {rows.map((row, i) => {
        const finding = row[0]?.[locale] ?? '';
        const change = row[1]?.[locale] ?? '';
        // "Author (2025): sentence" — the citation leads the card in small type.
        const at = finding.search(/[:：]/);
        const cite = at > 0 ? finding.slice(0, at) : '';
        const claim = at > 0 ? finding.slice(at + 1).trim() : finding;
        const flipped = open === i;
        return (
          <li key={i} data-open={flipped ? 'true' : undefined}>
            <button type="button" aria-pressed={flipped} onClick={() => setOpen(flipped ? null : i)}>
              <span className="spb-flip-inner">
                <span className="spb-flip-face cb-card" aria-hidden={flipped ? 'true' : undefined}>
                  <span className="spb-flip-tag cb-pill">{STRINGS.finding[locale]}</span>
                  {cite ? <span className="spb-flip-cite">{inline(cite)}</span> : null}
                  <span className="spb-flip-claim">{inline(claim)}</span>
                  <span className="spb-flip-hint" aria-hidden="true">
                    {STRINGS.turn[locale]}
                  </span>
                </span>
                <span className="spb-flip-face spb-flip-back cb-card" data-accent="top" aria-hidden={flipped ? undefined : 'true'}>
                  <span className="spb-flip-tag cb-pill" data-quiet="true">{STRINGS.change[locale]}</span>
                  <span className="spb-flip-claim">{inline(change)}</span>
                  <span className="spb-flip-hint" aria-hidden="true">
                    {STRINGS.turn[locale]}
                  </span>
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

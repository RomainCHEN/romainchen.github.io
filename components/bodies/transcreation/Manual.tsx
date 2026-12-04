'use client';

import { useState } from 'react';
import { inline } from '@/lib/inline';
import type { Locale, Section } from '@/content/types';
import { STRINGS } from './strings';

type Table = Extract<Section, { kind: 'table' }>;

/**
 * The coding manual as a deck of four cards, one showing at a time: tier
 * three's operation, the cognitive demand it carries and the tier-one codes
 * that record it. Cards can be turned with the buttons or picked from the
 * row of numbers, and the next card's edge shows under the top one.
 */
export function Manual({ section, locale }: { section: Table; locale: Locale }) {
  const [at, setAt] = useState(0);
  const cards = section.rows;
  const turn = (step: number) => setAt((at + step + cards.length) % cards.length);

  return (
    <div className="tcb-deck">
      <div className="tcb-deck-stack">
        {/* The cards under the top one show only their edges; their text is
            never painted, so nothing is read behind the card in front. */}
        {cards.slice(at + 1).map((row, i) => (
          <div
            key={`edge-${row[0].en}`}
            className="tcb-deck-edge"
            data-i={i + 1}
            style={{ '--edge': i + 1 } as React.CSSProperties}
            aria-hidden="true"
          />
        ))}
        {cards.map((row, i) => (
          <article key={row[0].en} className="tcb-deck-card" data-on={i === at ? 'true' : 'false'} hidden={i !== at}>
            <p className="tcb-deck-k">
              {locale === 'zh' ? `${STRINGS.tier.zh} ${i + 1} ${STRINGS.tierSuffix.zh}` : `${STRINGS.tier.en} ${i + 1}`}
            </p>
            <h3 className="tcb-deck-title">{row[0][locale]}</h3>
            <p className="tcb-deck-load">{row[1][locale]}</p>
            <p className="tcb-deck-codes">{inline(row[2][locale])}</p>
          </article>
        ))}
      </div>
      <div className="tcb-deck-nav">
        <button type="button" onClick={() => turn(-1)} aria-label={STRINGS.previous[locale]}>
          ←
        </button>
        <ol className="tcb-deck-dots" aria-label={STRINGS.pickCard[locale]}>
          {cards.map((row, i) => (
            <li key={row[0].en}>
              <button type="button" aria-pressed={i === at} aria-label={row[0][locale]} onClick={() => setAt(i)}>
                {i + 1}
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => turn(1)} aria-label={STRINGS.next[locale]}>
          →
        </button>
        <p className="tcb-deck-count">
          {at + 1} {STRINGS.of[locale]} {cards.length}
        </p>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { inline } from '@/lib/inline';
import type { Locale } from '@/content/types';
import { STRINGS } from './strings';

export interface Card {
  title: string;
  load: string;
  codes: string;
}

/** The coding manual as one card at a time, the rest of the deck behind it. */
export function Deck({ cards, locale }: { cards: Card[]; locale: Locale }) {
  const [at, setAt] = useState(0);
  const card = cards[at];

  return (
    <div className="tb-deck">
      <article className="tb-plate tb-deck-card" data-on="true">
        <p className="tb-kicker">
          {locale === 'zh'
            ? `${STRINGS.card.zh} ${at + 1} ${STRINGS.cardSuffix.zh}`
            : `${STRINGS.card.en} ${at + 1}`}
        </p>
        <h3>{card.title}</h3>
        <p>{card.load}</p>
        <p>{inline(card.codes)}</p>
      </article>
      <div className="tb-deck-nav">
        <button
          type="button"
          onClick={() => setAt((at - 1 + cards.length) % cards.length)}
          aria-label={STRINGS.previous[locale]}
        >
          ←
        </button>
        <span className="tb-deck-count">
          {at + 1} {STRINGS.of[locale]} {cards.length}
        </span>
        <button type="button" onClick={() => setAt((at + 1) % cards.length)} aria-label={STRINGS.next[locale]}>
          →
        </button>
      </div>
    </div>
  );
}

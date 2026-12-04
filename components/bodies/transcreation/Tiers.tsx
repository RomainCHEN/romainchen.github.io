'use client';

import { useState } from 'react';
import { inline } from '@/lib/inline';
import type { Locale } from '@/content/types';
import { STRINGS } from './strings';

export interface Tier {
  name: string;
  text: string;
  source: string;
  rendering: string;
}

/** The three tiers. Opening one shows its text and its title; the rest stay shut. */
export function Tiers({ tiers, locale }: { tiers: Tier[]; locale: Locale }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="tb-tiers" role="group" aria-label={STRINGS.openTier[locale]}>
      {tiers.map((tier, i) => (
        <article key={tier.name} className="tb-plate tb-tier" data-open={i === open ? 'true' : 'false'}>
          <h3>
            <button type="button" className="tb-tier-bar" aria-expanded={i === open} onClick={() => setOpen(i)}>
              <span className="tb-tier-n">
                {locale === 'zh'
                  ? `${STRINGS.tier.zh} ${i + 1} ${STRINGS.tierSuffix.zh}`
                  : `${STRINGS.tier.en} ${i + 1}`}
              </span>
              <span className="tb-tier-name">{tier.name}</span>
            </button>
          </h3>
          <div className="tb-tier-body">
            <div className="tb-tier-inner">
              <p className="tb-prose">{inline(tier.text)}</p>
              <p className="tb-tier-example">
                <span lang={han(tier.source) ? 'zh-Hans' : 'en'}>{tier.source}</span>
                <span aria-hidden="true">→</span>
                <b lang={han(tier.rendering) ? 'zh-Hans' : 'en'}>{tier.rendering}</b>
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function han(text: string): boolean {
  return /[一-鿿]/.test(text);
}

'use client';

import { useState } from 'react';
import { inline } from '@/lib/inline';
import type { L, Locale } from '@/content/types';
import './transcreation-manual.css';

export interface ManualTier {
  /** Roman numeral key ("I" | "II" | "III" | "IV"). */
  roman: string;
  operation: string;
  demand: string;
  codes: string;
  /** Cognitive load, 1 (lowest) to 4 (highest). */
  load: number;
}

const COPY = {
  filterLabel: { en: 'Filter coding manual by schema operation', zh: '按图式操作筛选编码手册' },
  orderLabel: { en: 'Order of tiers', zh: '排列方式' },
  all: { en: 'All 4', zh: '全部 4 档' },
  manualOrder: { en: 'Manual I–IV', zh: '手册顺序 I–IV' },
  loadOrder: { en: 'By load 1 → 4', zh: '按负荷 1 → 4' },
  loadUnit: { en: 'Cognitive load', zh: '认知负荷' },
} satisfies Record<string, L>;

/** Parse "`LT` literal · `T` transliteration" into structured code + gloss items. */
function parseCodes(raw: string): { code: string; gloss: string }[] {
  return raw
    .split(/\s*·\s*/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const match = part.match(/^`([^`]+)`\s*(.*)$/);
      if (match) return { code: match[1].trim(), gloss: match[2].trim() };
      return { code: part, gloss: '' };
    });
}

/** Extract the lead demand word ("Lowest.", "最低。") and remaining explanation. */
function splitDemand(text: string): { tag: string; rest: string } {
  const match = text.match(/^([^.。]+)[.。]\s*(.*)$/);
  if (!match) return { tag: '', rest: text };
  return { tag: match[1].trim(), rest: match[2].trim() };
}

/**
 * Transcreation's four-tier cultural-schema coding manual.
 * Echoes the cognitive-load step meter from `TranscreationAxis` right above it,
 * turning the flat Tier 1 strategy code string into scannable lexicographic
 * chips and letting readers switch between manual order (I–IV) and cognitive
 * load order (1 → 4).
 */
export function TranscreationManual({
  title,
  head,
  tiers,
  locale,
}: {
  title?: string;
  head: [string, string, string];
  tiers: ManualTier[];
  locale: Locale;
}) {
  const [selected, setSelected] = useState<string>('all');
  const [byLoad, setByLoad] = useState(false);

  const ordered = byLoad ? [...tiers].sort((a, b) => a.load - b.load) : tiers;
  const visible = selected === 'all' ? ordered : ordered.filter((t) => t.roman === selected);

  return (
    <div className="tm-wrap">
      <div className="tm-top">
        {title ? <h3 className="ec-h3">{inline(title)}</h3> : null}

        <div className="tm-controls">
          <div className="tm-group" role="group" aria-label={COPY.filterLabel[locale]}>
            <button
              type="button"
              className="tm-pill"
              aria-pressed={selected === 'all'}
              onClick={() => setSelected('all')}
            >
              {COPY.all[locale]}
            </button>
            {tiers.map((tier) => (
              <button
                key={tier.roman}
                type="button"
                className="tm-pill"
                aria-pressed={selected === tier.roman}
                onClick={() => setSelected(tier.roman)}
              >
                {tier.roman}
              </button>
            ))}
          </div>

          <div className="tm-group" role="group" aria-label={COPY.orderLabel[locale]}>
            <button
              type="button"
              className="tm-pill"
              aria-pressed={!byLoad}
              onClick={() => setByLoad(false)}
            >
              {COPY.manualOrder[locale]}
            </button>
            <button
              type="button"
              className="tm-pill"
              aria-pressed={byLoad}
              onClick={() => setByLoad(true)}
            >
              {COPY.loadOrder[locale]}
            </button>
          </div>
        </div>
      </div>

      <ol className="tm-grid" aria-label={head.join(' · ')}>
        {visible.map((tier) => {
          const { tag, rest } = splitDemand(tier.demand);
          const codes = parseCodes(tier.codes);
          return (
            <li key={tier.roman} className="tm-card" data-load={tier.load}>
              <div className="tm-card-head">
                <div className="tm-op-wrap">
                  <span className="tm-tier-label">{head[0]}</span>
                  <h4>{inline(tier.operation)}</h4>
                </div>
                <div className="tm-load-meta">
                  <span className="tm-bars" aria-label={`${COPY.loadUnit[locale]} ${tier.load} / 4`}>
                    {[1, 2, 3, 4].map((step) => (
                      <i
                        key={step}
                        aria-hidden="true"
                        data-on={step <= tier.load ? 'true' : 'false'}
                        style={{ height: `${5 + step * 3}px` }}
                      />
                    ))}
                  </span>
                  {tag ? <span className="tm-demand-tag">{tag}</span> : null}
                </div>
              </div>

              <p className="tm-demand">{inline(rest || tier.demand)}</p>

              <div className="tm-codes-wrap">
                <span className="tm-codes-label">{head[2]}</span>
                <ul className="tm-codes">
                  {codes.map((item) => (
                    <li key={`${item.code}-${item.gloss}`} className="tm-code-chip">
                      <code lang="en">{item.code}</code>
                      {item.gloss ? <span>{item.gloss}</span> : null}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

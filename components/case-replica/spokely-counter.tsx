'use client';

import { inline } from '@/lib/inline';
import './spokely-counter.css';

export interface CounterRow {
  finding: string;
  change: string;
}

/** Split "Author (Year): finding" or "Author（Year）：结论" into citation + body. */
function splitFinding(text: string): { citation: string; detail: string; stat?: string } {
  const idx = text.search(/[:：]/);
  const citation = idx > 0 ? text.slice(0, idx).trim() : '';
  const detail = idx > 0 ? text.slice(idx + 1).trim() : text;
  const statMatch = detail.match(/\b(d\s*=\s*[\d.]+|[\d.]+%)/);
  return { citation, detail, stat: statMatch?.[1] };
}

/**
 * Spokely's five counter-findings as literature-to-product trace cards.
 * Separates the scholarly citation and effect figure on the left from the
 * concrete UI and claim boundary it forced on the right.
 */
export function SpokelyCounterCards({
  title,
  head,
  rows,
}: {
  title?: string;
  head: [string, string];
  rows: CounterRow[];
}) {
  return (
    <div className="spc-wrap">
      {title ? <h3 className="ec-h3">{inline(title)}</h3> : null}
      <ol className="spc-list" aria-label={head.join(' · ')}>
        {rows.map((row, i) => {
          const { citation, detail, stat } = splitFinding(row.finding);
          return (
            <li key={row.finding} className="spc-card">
              <div className="spc-source">
                <div className="spc-source-head">
                  <span className="spc-num">{String(i + 1).padStart(2, '0')}</span>
                  {citation ? <cite className="spc-cite">{citation}</cite> : null}
                  {stat ? <span className="spc-stat">{stat}</span> : null}
                </div>
                <p className="spc-finding">{inline(detail)}</p>
              </div>

              <span className="spc-bridge" aria-hidden="true">
                →
              </span>

              <div className="spc-change">
                <span className="spc-change-label">{head[1]}</span>
                <p>{inline(row.change)}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { inline } from '@/lib/inline';
import type { Locale, Section } from '@/content/types';
import { Reading } from './Body';
import { STRINGS } from './strings';

type Table = Extract<Section, { kind: 'table' }>;

/**
 * The harness as a chain of four modules between the input (a text-free
 * poster and synopsis) and the candidate title. The candidate carries one
 * basis per module, the translation habit the table pairs it with. Taking a
 * module out, as its ablation does, drops it from the chain and strikes its
 * basis from the candidate. Module 4 is kept in every condition, so it
 * cannot be taken out. Structure only: no output is shown.
 */
export function Harness({
  section,
  id,
  table,
  tableId,
  locale,
}: {
  section: Extract<Section, { kind: 'prose' }>;
  id: string | null;
  table: Table;
  tableId: string | null;
  locale: Locale;
}) {
  const [out, setOut] = useState<number | null>(null);
  const rows = table.rows;
  const last = rows.length - 1;

  return (
    <section className="gt-band">
      <div className="canvas field">
        <div className="col-body">
          <Reading heading={section.heading?.[locale]} id={id} paragraphs={section.body[locale]} />
        </div>
        <div className="col-wide gt-harness">
          <h3 id={tableId ?? undefined} className="gt-h3">
            {table.heading?.[locale]}
          </h3>
          <p className="gt-caption">{STRINGS.harness.hint[locale]}</p>

          <div className="gt-chain">
            <p className="gt-chip">{STRINGS.harness.input[locale]}</p>
            <ol className="gt-modules">
              {rows.map((row, i) => {
                const fixed = i === last;
                const removed = out === i;
                return (
                  <li key={row[0].en} className="gt-module" data-out={removed}>
                    <button
                      type="button"
                      className="gt-panel gt-module-card"
                      aria-pressed={removed}
                      disabled={fixed}
                      onClick={() => setOut(removed ? null : i)}
                    >
                      <span className="gt-module-name">{inline(row[0][locale])}</span>
                      <span className="gt-module-role">{inline(row[2][locale])}</span>
                      <span className="gt-module-act">
                        {fixed
                          ? STRINGS.harness.kept[locale]
                          : removed
                            ? STRINGS.harness.restore[locale]
                            : STRINGS.harness.remove[locale]}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="gt-panel gt-output">
              <p className="gt-output-name">{STRINGS.harness.output[locale]}</p>
              <ul className="gt-bases">
                {rows.map((row, i) => (
                  <li key={row[1].en} data-out={out === i}>
                    {inline(row[1][locale])}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="gt-readout" aria-live="polite">
            {out === null ? (
              STRINGS.harness.full[locale]
            ) : (
              <>
                <b>{STRINGS.harness.lost[locale]}</b> {inline(rows[out][1][locale])}
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

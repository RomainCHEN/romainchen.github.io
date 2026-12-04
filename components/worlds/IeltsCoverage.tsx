'use client';

import { useRef, useState } from 'react';
import { UI } from '@/content/site';
import { IE_BANK, IE_DONE, IE_HUB, IE_SECTIONS, type BankTopic } from '@/lib/worlds/ielts';
import type { Locale } from '@/content/types';
import './ielts.css';
import './ielts-site.css';

type Cell = BankTopic & { section: string; mainland: boolean; done: boolean; order: number };

/** Every topic of the season's bank, in the coverage review's order. */
const CELLS: Cell[] = (() => {
  let doneOrder = 0;
  return IE_SECTIONS.flatMap((s) => {
    const section = IE_BANK.sections.find((b) => b.key === s.key);
    if (!section) throw new Error(`IELTS bank has no section "${s.key}"`);
    return section.topics.map((t) => {
      const done = IE_DONE.has(`${s.key}:${t.id}`);
      return { ...t, section: s.key, mainland: s.mainland, done, order: done ? ++doneOrder : 0 };
    });
  });
})();

/**
 * The season's coverage map: one cell per speaking topic, pink for a
 * mainland topic not yet prepared, teal once prepared, grey for a topic set
 * only outside the mainland. Colours from the generated review page.
 *
 * `lit` is how many of the prepared topics show as prepared, so a stage run
 * can light them one by one. Compact, it is the phone's grid of the 88
 * mainland topics, 11 by 8, with one line under it: 85 pink, 3 green. Operable, it is the review page's sections, each with
 * its count, and pointing at or focusing a cell names the topic in the line
 * under the map. The cells are one tab stop; the arrow keys move between them.
 */
export function IeltsCoverage({ lit, operable, locale }: { lit: number; operable: boolean; locale: Locale }) {
  const [at, setAt] = useState<number | null>(null);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const isLit = (c: Cell) => c.done && c.order <= lit;

  if (!operable) {
    return (
      <div className="ie-cov ie-cov-compact" aria-hidden="true">
        <div className="ie-grid">
          {CELLS.filter((c) => c.mainland).map((c) => (
            <i key={`${c.section}:${c.id}`} data-tone={isLit(c) ? 'done' : 'todo'} />
          ))}
        </div>
        <p className="ie-grid-k">{IE_HUB.grid}</p>
      </div>
    );
  }

  const move = (to: number) => {
    const next = Math.max(0, Math.min(CELLS.length - 1, to));
    setAt(next);
    cells.current[next]?.focus();
  };
  const focusable = at ?? 0;
  const shown = at === null ? null : CELLS[at];
  const sectionLabel = (key: string) => IE_SECTIONS.find((s) => s.key === key)?.label[locale] ?? key;

  return (
    <div className="ie-cov ie-cov-full">
      <div
        role="group"
        aria-label={UI.ieCoverage[locale]}
        onKeyDown={(e) => {
          const i = at ?? 0;
          const keys: Record<string, number> = {
            ArrowRight: i + 1,
            ArrowDown: i + 1,
            ArrowLeft: i - 1,
            ArrowUp: i - 1,
            Home: 0,
            End: CELLS.length - 1,
          };
          if (!(e.key in keys)) return;
          e.preventDefault();
          move(keys[e.key]);
        }}
        onPointerLeave={() => setAt(null)}
      >
        {IE_SECTIONS.map((s) => {
          const own = CELLS.map((c, i) => ({ c, i })).filter(({ c }) => c.section === s.key);
          const done = own.filter(({ c }) => isLit(c)).length;
          return (
            <div key={s.key} className="ie-cov-sec" data-mainland={s.mainland ? 'true' : 'false'}>
              <p className="ie-cov-head">
                <span>{s.label[locale]}</span>
                <span className="tnum">
                  {s.mainland ? `${done}/${own.length}` : own.length}
                </span>
              </p>
              <div className="ie-cov-cells">
                {own.map(({ c, i }) => (
                  <button
                    key={c.id}
                    ref={(n) => {
                      cells.current[i] = n;
                    }}
                    type="button"
                    tabIndex={i === focusable ? 0 : -1}
                    data-tone={isLit(c) ? 'done' : c.mainland ? 'todo' : 'off'}
                    data-at={i === at ? 'true' : undefined}
                    aria-label={`${c.zh} · ${c.en}, ${isLit(c) ? UI.iePrepared[locale] : UI.ieNotPrepared[locale]}`}
                    onPointerEnter={() => setAt(i)}
                    onFocus={() => setAt(i)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <p className="ie-cov-name" aria-hidden="true">
        {shown ? (
          <>
            <b>{shown.zh}</b> · {shown.en}
            <span className="ie-cov-meta">
              {sectionLabel(shown.section)} · {isLit(shown) ? UI.iePrepared[locale] : UI.ieNotPrepared[locale]}
            </span>
          </>
        ) : (
          UI.ieCoverageHint[locale]
        )}
      </p>
    </div>
  );
}

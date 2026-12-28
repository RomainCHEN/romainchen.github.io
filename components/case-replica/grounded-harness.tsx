'use client';

import { useState } from 'react';
import './grounded-harness.css';

/**
 * The four-step monitor harness as a chain: each module sits on one line with
 * the translation practice it stands for and the ablation that removes it.
 * The last module is retained, so its mark stays lit. Picking an ablation
 * takes its module out of the chain, which is what the study does to it. The
 * fourth ablation removes no module: it withholds the text-free poster, shown
 * as the chain's compact input strip just above it.
 */
export function GroundedHarness({
  title,
  head,
  rows,
  poster,
  full,
  ablations,
  removed: removedWord,
}: {
  title?: string;
  head: string[];
  rows: string[][];
  poster?: string[];
  full: string;
  ablations: string[];
  removed: string;
}) {
  const [ablation, setAblation] = useState<number | null>(null);
  // Ablations 1–3 take a module row out; ablation 4 withholds the poster.
  const removed = ablation !== null && ablation !== 4 ? rows[ablation - 1] : null;
  const posterWithheld = ablation === 4 && poster ? poster : null;

  return (
    <div className="ec-harness-block">
      {title ? <h3 className="ec-h3">{title}</h3> : null}
      <div className="ec-harness-modes" role="group" aria-label={title}>
        <button type="button" aria-pressed={ablation === null} onClick={() => setAblation(null)}>
          {full}
        </button>
        {ablations.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={ablation === i + 1}
            onClick={() => setAblation(ablation === i + 1 ? null : i + 1)}
          >
            {label}
          </button>
        ))}
      </div>
      {poster ? (
        <p
          className="ec-harness-poster"
          data-removed={ablation === 4 ? 'true' : undefined}
          data-removed-label={removedWord}
        >
          <span className="ec-harness-poster-label">{poster[0]}</span>
          <span>{poster[1]}</span>
        </p>
      ) : null}
      <ol className="ec-harness" aria-label={head.join(' · ')} data-ablation={ablation ?? undefined}>
        {rows.map((row, i) => {
          const retained = /retained|保留/i.test(row[2] ?? '');
          return (
            <li
              key={row[0]}
              className="ec-harness-step"
              data-retained={retained ? 'true' : undefined}
              data-removed={ablation !== null && !retained && ablation === i + 1 ? 'true' : undefined}
            >
              <span className="ec-harness-dot" aria-hidden="true">
                {i + 1}
              </span>
              <h4 data-removed-label={removedWord}>
                <span className="ec-harness-name">{row[0]}</span>
              </h4>
              <p>
                <span>{head[1]}</span>
                {row[1]}
              </p>
              <p>
                <span>{head[2]}</span>
                {row[2]}
              </p>
            </li>
          );
        })}
      </ol>
      <p className="ec-harness-state" aria-live="polite">
        {removed ? (
          <>
            <b>{removed[0]}</b> {removed[1]} · {removed[2]}
          </>
        ) : posterWithheld ? (
          <b>{posterWithheld[2]}</b>
        ) : null}
      </p>
    </div>
  );
}

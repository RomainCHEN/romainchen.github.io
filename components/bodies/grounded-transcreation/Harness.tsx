'use client';

import { useState, type ReactNode } from 'react';

/** What the section says around its modules. */
export interface HarnessCopy {
  heading: ReactNode;
  hint: ReactNode;
  input: ReactNode;
  output: ReactNode;
  remove: ReactNode;
  restore: ReactNode;
  kept: ReactNode;
  lost: ReactNode;
}

/** One module of the chain: its name, the translation habit it stands for, the basis it gives the candidate. */
export interface HarnessModule {
  name: ReactNode;
  role: ReactNode;
  basis: ReactNode;
}

/**
 * The harness as a chain of four modules between the input (a text-free
 * poster and synopsis) and the candidate title. The candidate carries one
 * basis per module. Taking a module out, as its ablation does, drops it
 * from the chain and strikes its basis from the candidate. Module 4 is kept
 * in every condition, so it cannot be taken out. Structure only: no output
 * is shown.
 *
 * The prose, the copy and the modules' text come rendered from the body.
 */
export function Harness({
  tableId,
  prose,
  copy,
  modules,
}: {
  tableId: string | null;
  prose: ReactNode;
  copy: HarnessCopy;
  modules: HarnessModule[];
}) {
  const [out, setOut] = useState<number | null>(null);
  const last = modules.length - 1;

  return (
    <section className="cb-band" data-tone="tint">
      <div className="canvas field">
        <div className="col-body">{prose}</div>
        <div className="col-wide gt-harness">
          <h3 id={tableId ?? undefined} className="cb-lead gt-h3">
            {copy.heading}
          </h3>
          <p className="cb-small gt-caption">{copy.hint}</p>

          <div className="gt-chain">
            <p className="cb-pill gt-chip" data-quiet="true">
              {copy.input}
            </p>
            <ol className="gt-modules">
              {modules.map((module, i) => {
                const fixed = i === last;
                const removed = out === i;
                return (
                  <li key={i} className="gt-module" data-out={removed}>
                    <button
                      type="button"
                      className="cb-card gt-module-card"
                      aria-pressed={removed}
                      disabled={fixed}
                      onClick={() => setOut(removed ? null : i)}
                    >
                      <span className="cb-small gt-module-name">{module.name}</span>
                      <span className="cb-small gt-module-role">{module.role}</span>
                      <span className="cb-small gt-module-act">
                        {fixed ? copy.kept : removed ? copy.restore : copy.remove}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="cb-card gt-output">
              <p className="cb-small gt-output-name">{copy.output}</p>
              <ul className="cb-small gt-bases">
                {modules.map((module, i) => (
                  <li key={i} data-out={out === i}>
                    {module.basis}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div aria-live="polite">
            {out === null ? null : (
              <p className="cb-small gt-readout">
                <b>{copy.lost}</b> {modules[out].basis}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

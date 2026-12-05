'use client';

import { useState } from 'react';
import { Stage, playing, useSteps } from '../Stage';
import { PcBadges, PcOptions, PcPassage, PcTick } from './PaperCraftParts';
import { UI } from '@/content/site';
import { PC_CHECKS, PC_DRAFT, PC_RULE, PC_TRACE } from '@/lib/worlds/papercraft';
import type { Locale } from '@/content/types';
import './papercraft.css';

/**
 * PaperCraft's stage: the review workspace, rebuilt from the product's own
 * tokens (src/app/globals.css in the PaperCraft repo) and copy.
 *
 * One run is the teacher loop in miniature: the four program checks tick in
 * the trace, the teacher strikes option C "visit" and writes "drive", the
 * edit log slides out, and the rule learned from such edits arrives. The
 * home page ends on the pilot teacher's acceptance, named as hers; the
 * reader there is watching, not deciding.
 *
 * At the head of the case study the stage is operable: the run stops at the
 * proposal, and the reader decides, accepting, declining, or changing the
 * decision afterwards. "Run the checks again" replays the run.
 */

/** ms before each step: 1-4 the ticks, 5 the edit, 6 the proposal, 7 the press, 8 in force. */
const HOME = [420, 260, 260, 260, 620, 1050, 1150, 160] as const;
/** The same run, stopping at the proposal for the reader to decide. */
const OPERABLE = HOME.slice(0, 6);

export function PaperCraftStage({
  label,
  locale,
  operable = false,
}: {
  label: string;
  locale: Locale;
  operable?: boolean;
}) {
  return (
    <Stage label={label} operable={operable} className="pc-stage-wrap">
      {({ run, still, replay }) => (
        <Workspace run={run} still={still} replay={replay} operable={operable} locale={locale} />
      )}
    </Stage>
  );
}

function Workspace({
  run,
  still,
  replay,
  operable,
  locale,
}: {
  run: number;
  still: boolean;
  replay: () => void;
  operable: boolean;
  locale: Locale;
}) {
  const delays = operable ? OPERABLE : HOME;
  const step = useSteps(run, still, delays);
  // The reader's own decision on the operable stage, kept with the run it was
  // made in, so a new run starts undecided.
  const [decision, setDecision] = useState<{ run: number; accept: boolean } | null>(null);
  const decided = operable && decision?.run === run && step >= 6 ? decision : null;
  // The home sequence ends on the pilot teacher's acceptance, never on a
  // reader's press: this stage is a recording, not the reader's decision.
  const accepted = decided?.accept === true || (!operable && step >= 8);
  const declined = decided?.accept === false;
  const inForce = accepted;
  const awaiting = !accepted && !declined;
  const title = accepted
    ? operable
      ? PC_RULE.accepted
      : PC_RULE.pilot
    : declined
      ? PC_RULE.declined
      : operable
        ? PC_RULE.awaiting
        : PC_RULE.pending;
  // Inside a still image nothing is reachable; on the operable stage the controls are.
  const hidden = operable ? {} : ({ 'aria-hidden': true } as const);

  return (
    <div
      className="pc-stage"
      {...playing(step, delays)}
      data-step={step}
      data-edited={step >= 5 ? 'true' : 'false'}
      data-proposed={step >= 6 ? 'true' : 'false'}
      data-in-force={inForce ? 'true' : 'false'}
      data-refused={declined ? 'true' : undefined}
      data-operable={operable ? 'true' : 'false'}
      {...hidden}
    >
      {/* The operable stage tilts less: it is a tool to use, not a view. */}
      <div
        className="stage-layer"
        style={(operable ? { '--rx': '1.5deg', '--ry': '-2.5deg' } : { '--rx': '3deg', '--ry': '-6deg' }) as React.CSSProperties}
      >
        <div className="pc-window frame-browser" data-depth style={{ '--depth': 8 } as React.CSSProperties}>
          <div className="frame-chrome" aria-hidden="true">
            <i />
            <i />
            <i />
            <span data-truncate title={PC_DRAFT.window}>
              {PC_DRAFT.window}
            </span>
          </div>
          <div className="pc-body">
            <article className="pc-card pc-draft">
              <PcBadges draft={PC_DRAFT.draft} />
              <PcPassage />
              <PcOptions edited={step >= 5} />
              <p className="pc-log">
                <span>{PC_DRAFT.editLog.when}</span>
                {PC_DRAFT.editLog.what} {PC_DRAFT.editLog.from} → {PC_DRAFT.editLog.to}
              </p>
            </article>
            <aside className="pc-card pc-trace">
              <p className="pc-trace-h">{PC_TRACE}</p>
              <ul>
                {PC_CHECKS.map((check, i) => (
                  <li key={check.name} data-ok={step >= i + 1 ? 'true' : 'false'}>
                    <PcTick />
                    <b>{check.name}</b>
                    <em>{check.detail}</em>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
          <div className="pc-rule" data-depth style={{ '--depth': -6 } as React.CSSProperties}>
            <p className="pc-rule-h" aria-live={operable ? 'polite' : undefined}>
              {PC_RULE.lead} · {title}
            </p>
            <p className="pc-rule-t">{PC_RULE.text}</p>
            {inForce ? <p className="pc-rule-s">{PC_RULE.source}</p> : null}
            {operable ? (
              <div className="pc-rule-a">
                {awaiting ? (
                  <>
                    <button
                      type="button"
                      className="pc-btn pc-btn-green"
                      aria-pressed={accepted}
                      disabled={step < 6}
                      onClick={() => setDecision({ run, accept: true })}
                    >
                      {PC_RULE.accept}
                    </button>
                    <button
                      type="button"
                      className="pc-btn"
                      aria-pressed={declined}
                      disabled={step < 6}
                      onClick={() => setDecision({ run, accept: false })}
                    >
                      {PC_RULE.refuse}
                    </button>
                  </>
                ) : (
                  <button type="button" className="pc-btn" onClick={() => setDecision(null)}>
                    {PC_RULE.change}
                  </button>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
      {operable ? (
        <div className="pc-replay">
          <button
            type="button"
            className="pc-replay-btn"
            onClick={() => {
              setDecision(null);
              replay();
            }}
          >
            {UI.pcRunChecks[locale]}
          </button>
        </div>
      ) : null}
    </div>
  );
}

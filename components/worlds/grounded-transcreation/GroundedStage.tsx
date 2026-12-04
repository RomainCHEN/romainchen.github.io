'use client';

import { useState } from 'react';
import { Stage, playing, useSteps } from '@/components/Stage';
import type { Locale } from '@/content/types';
import { COLS, COPY, OVERLAP, ROWS, TITLES, field } from './data';
import './grounded.css';

/**
 * Grounded Transcreation's stage: a subtitle card over the corpus.
 *
 * The card turns a Chinese title into its English release title. On a run it
 * starts on 白日焰火: DeepL's literal rendering comes up, is struck out, and
 * the release title takes its place while, behind the card, the 55% of films
 * whose release title shares no literal word with the original light up.
 * Then the series and the micro-drama, and back to the film, which is how
 * the card rests. The card is the subject and sits in front; the field is
 * the ground behind it. The three titles' switches sit at the card's foot and
 * follow the run.
 *
 * Operable (the case-study head), the switches are the reader's to press;
 * each pick plays its own change.
 */

/** Chapter run: 0 film source · 1 literal · 2 struck · 3 released, field lit ·
 *  4 series · 5 its release title · 6 micro-drama · 7 its release title · 8 the film at rest. */
const DELAYS = [600, 700, 650, 2200, 650, 1700, 650, 2000] as const;
/** A pick: 0 source · 1 literal · 2 struck · 3 released (one step for titles with no literal). */
const PICK = [320, 620, 560] as const;

interface View {
  index: number;
  /** Which phase of the change the card shows. */
  phase: 0 | 1 | 2 | 3;
  lit: boolean;
  /** Bumps when the card changes title, so the new one enters. */
  pane: number;
}

function chapterView(step: number): View {
  if (step <= 3) return { index: 0, phase: step as View['phase'], lit: step >= 3, pane: 0 };
  if (step <= 5) return { index: 1, phase: step === 4 ? 0 : 3, lit: true, pane: 1 };
  if (step <= 7) return { index: 2, phase: step === 6 ? 0 : 3, lit: true, pane: 2 };
  return { index: 0, phase: 3, lit: true, pane: 3 };
}

const TIERS = field();

export function GroundedStage({ locale, operable = false }: { locale: Locale; operable?: boolean }) {
  return (
    <Stage label={(operable ? COPY.group : COPY.label)[locale]} operable={operable}>
      {({ run, still }) => <Card locale={locale} run={run} still={still} operable={operable} />}
    </Stage>
  );
}

function Card({ locale, run, still, operable }: { locale: Locale; run: number; still: boolean; operable: boolean }) {
  const step = useSteps(run, still, DELAYS);
  const [pick, setPick] = useState({ index: 0, n: 0 });
  const pickStep = useSteps(pick.n, still, PICK);

  let view: View = chapterView(step);
  if (pick.n > 0) {
    const hasLiteral = Boolean(TITLES[pick.index].literal);
    const phase = (hasLiteral ? pickStep : pickStep === 0 ? 0 : 3) as View['phase'];
    view = { index: pick.index, phase, lit: true, pane: 100 + pick.n };
  }
  const title = TITLES[view.index];
  const hidden = operable ? undefined : true;

  return (
    <div
      className="gt-stage"
      data-operable={operable ? 'true' : 'false'}
      {...(step < DELAYS.length || pickStep < PICK.length ? { 'data-playing': 'true' } : {})}
    >
      <div
        className="stage-layer"
        style={(operable ? {} : { '--ry': '-6deg', '--rx': '3deg' }) as React.CSSProperties}
      >
        <figure className="gt-screen" data-depth style={{ '--depth': 5 } as React.CSSProperties} aria-hidden="true">
          <p className="gt-caption">{COPY.legend[locale]}</p>
          <figcaption className="gt-legend">
            <span className="gt-share">
              <b>{Math.round(OVERLAP.none * 100)}%</b> {COPY.tiers.none[locale]}
            </span>
            <span className="gt-key" data-tier="some">
              {Math.round(OVERLAP.some * 100)}% {COPY.tiers.some[locale]}
            </span>
            <span className="gt-key" data-tier="all">
              {Math.round(OVERLAP.all * 100)}% {COPY.tiers.all[locale]}
            </span>
          </figcaption>
          <svg className="gt-field" viewBox={`0 0 ${COLS * 10} ${ROWS * 10}`} data-lit={view.lit ? 'true' : 'false'}>
            {TIERS.map((tier, i) => (
              <circle
                key={i}
                cx={(i % COLS) * 10 + 5}
                cy={Math.floor(i / COLS) * 10 + 5}
                r={3}
                data-tier={tier}
                style={{ '--k': (i * 37) % TIERS.length } as React.CSSProperties}
              />
            ))}
          </svg>
        </figure>

        <div className="gt-card" data-depth style={{ '--depth': 12 } as React.CSSProperties}>
          <div key={view.pane} className="gt-pane" data-phase={view.phase} data-literal={title.literal ? 'true' : undefined} aria-hidden={hidden}>
            <span className="gt-medium">{title.medium[locale]}</span>
            <p className="gt-source" lang="zh-Hans">
              {title.source}
            </p>
            {title.literal ? (
              <p className="gt-literal">
                <span className="gt-label">{COPY.literal[locale]}</span>
                <span className="gt-literal-text" lang="en">
                  {title.literal}
                  <i className="gt-strike" aria-hidden="true" />
                </span>
                {operable ? <span className="sr-only">({COPY.struck[locale]})</span> : null}
              </p>
            ) : null}
            <p className="gt-released">
              <span className="gt-label">{COPY.released[locale]}</span>
              <em lang="en">{title.released}</em>
            </p>
          </div>

          <div
            className="gt-picks"
            role={operable ? 'group' : undefined}
            aria-label={operable ? COPY.choose[locale] : undefined}
            aria-hidden={hidden}
          >
            {TITLES.map((t, i) => (
              <button
                key={t.source}
                type="button"
                tabIndex={operable ? undefined : -1}
                aria-pressed={view.index === i}
                onClick={operable ? () => setPick((p) => ({ index: i, n: p.n + 1 })) : undefined}
              >
                <span lang="zh-Hans">{t.source}</span>
                <span className="gt-pick-medium">{t.medium[locale]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

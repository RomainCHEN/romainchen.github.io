'use client';

import { useState } from 'react';
import { Stage, playing, useSteps } from '@/components/Stage';
import { WORLD_FONTS } from '@/lib/fonts';
import type { Locale } from '@/content/types';
import { LAYERS, LAYER_COPY, SCORE, STAGE_COPY, STUDIO_COPY, type Layer } from './data';
import { ScoreView } from './ScoreView';
import './spokely.css';

/**
 * Spokely's stage: the studio's score card for its demo script.
 *
 * On a run the score builds the way the product layers it: the plain script,
 * then one line per sentence with faint bars at its pauses, then weak forms shrink, the nuclei turn
 * bold, their tone contours are drawn, and the declared links and chunk ties
 * join the words. The layer switches under the score follow along. Behind the
 * card, one of the lines sits on the dark rehearsal stage, which shows only
 * along the card's foot.
 *
 * Operable (the case-study head), the switches, the Score / Plain tabs and
 * Rehearse are the reader's. The score still builds once on entry; the first
 * press takes over from it.
 *
 * Flush, the stage is drawn for a window that frames it already (the case
 * study's hero): the card keeps its paper and its controls and drops its own
 * edge and shadow, so the window is the only frame.
 */
const DELAYS = [420, 560, 560, 560, 820] as const;

/** The layers on at a step of the build. Step 0 is the Plain tab. */
function layersAt(step: number): Record<Layer, boolean> {
  return {
    pauses: step >= 1,
    weak: step >= 2,
    focus: step >= 3,
    tones: step >= 4,
    links: step >= 5,
    chunks: step >= 5,
  };
}

/** The rehearsal line behind the card: "The hard part is the delivery." */
const REHEARSAL = [SCORE[1].slice(1, 2)];

export function SpokelyStage({
  locale,
  operable = false,
  flush = false,
}: {
  locale: Locale;
  operable?: boolean;
  /** The stage sits in a window frame of its own, so the card draws no edge or shadow. */
  flush?: boolean;
}) {
  return (
    <Stage label={(operable ? STAGE_COPY.group : STAGE_COPY.label)[locale]} operable={operable}>
      {({ run, still }) => <Studio locale={locale} run={run} still={still} operable={operable} flush={flush} />}
    </Stage>
  );
}

interface Own {
  layers: Record<Layer, boolean>;
  plain: boolean;
  rehearse: boolean;
}

function Studio({
  locale,
  run,
  still,
  operable,
  flush,
}: {
  locale: Locale;
  run: number;
  still: boolean;
  operable: boolean;
  flush: boolean;
}) {
  const step = useSteps(run, still, DELAYS);
  const [own, setOwn] = useState<Own | null>(null);
  const shown: Own = own ?? { layers: layersAt(step), plain: step === 0, rehearse: false };
  const take = (change: Partial<Own>) => setOwn({ ...shown, ...change });
  const hidden = operable ? undefined : true;
  const focusable = operable ? undefined : -1;

  return (
    <div
      className={`sp-stage ${WORLD_FONTS.spokely}${flush ? ' sp-stage-flush' : ''}`}
      data-operable={operable ? 'true' : 'false'}
      {...playing(step, DELAYS)}
    >
      <div className="stage-layer">
        <div className="sp-card" data-rehearse={shown.rehearse ? 'true' : undefined}>
          <div className="sp-card-top" aria-hidden={hidden}>
            <div className="sp-tabs" role={operable ? 'group' : undefined} aria-label={operable ? STUDIO_COPY.scoreTab[locale] : undefined}>
              <button type="button" tabIndex={focusable} aria-pressed={!shown.plain} onClick={() => take({ plain: false })}>
                {STUDIO_COPY.scoreTab[locale]}
              </button>
              <button type="button" tabIndex={focusable} aria-pressed={shown.plain} onClick={() => take({ plain: true })}>
                {STUDIO_COPY.plainTab[locale]}
              </button>
            </div>
            <span className="sp-meta">{shown.rehearse ? STUDIO_COPY.rehearsal[locale] : STUDIO_COPY.meta[locale]}</span>
            {operable ? (
              <button
                type="button"
                className="sp-rehearse"
                aria-pressed={shown.rehearse}
                onClick={() => take({ rehearse: !shown.rehearse })}
              >
                {STUDIO_COPY.rehearse[locale]}
              </button>
            ) : null}
          </div>

          <div aria-hidden={hidden}>
            <ScoreView paragraphs={SCORE} layers={shown.layers} plain={shown.plain} />
            {operable && shown.plain ? <span className="sr-only">{STAGE_COPY.plainText[locale]}</span> : null}
          </div>

          <div className="sp-layers" role={operable ? 'group' : undefined} aria-label={operable ? STUDIO_COPY.layerGroup[locale] : undefined} aria-hidden={hidden}>
            {LAYERS.map((layer) => (
              <button
                key={layer}
                type="button"
                tabIndex={focusable}
                aria-pressed={shown.layers[layer]}
                disabled={operable && shown.plain}
                onClick={() => take({ layers: { ...shown.layers, [layer]: !shown.layers[layer] } })}
              >
                <span aria-hidden="true">{LAYER_COPY[layer].glyph}</span>
                {LAYER_COPY[layer].label[locale]}
              </button>
            ))}
          </div>
        </div>

        {operable ? null : (
          <div className="sp-rehearsal" aria-hidden="true">
            <span className="sp-rehearsal-label">{STUDIO_COPY.rehearsal[locale]}</span>
            <ScoreView paragraphs={REHEARSAL} layers={shown.layers} plain={shown.plain} className="sp-score-stage" />
          </div>
        )}
      </div>
    </div>
  );
}

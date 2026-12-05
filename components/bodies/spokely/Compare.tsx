'use client';

import { Fragment, useId, useState } from 'react';
import { JOIN_PATH, LINK_PATH, SCORE, TONE_PATHS } from '@/components/worlds/spokely/data';
import type { Locale } from '@/content/types';
import { STRINGS } from './strings';

/**
 * "On paper" against "spoken": the whole demo script, twice, in one plate.
 *
 * The left is the script as a dictionary prints it: every word at full
 * weight, one space apart. The right is the script as the studio scores it,
 * all six layers on. Both sides are the same markup at the same size, and
 * each word box is as wide as the wider of its two forms, so every word sits
 * exactly under itself across the divider and sliding it changes each word
 * where it stands rather than swapping two pictures.
 *
 * The divider starts at the left edge, on the full score, and dragging it
 * right uncovers the script. It is a range input over the whole plate:
 * dragging, clicking and the arrow keys all move it, and it carries the
 * label a screen reader reads. Its thumb is the size of the handle drawn on
 * the divider, so the line stands where the thumb's centre is: the
 * stylesheet turns the value into that position, and the line stays under
 * the pointer at both ends.
 */
export function Compare({ locale }: { locale: Locale }) {
  const [at, setAt] = useState(0);
  const id = useId();

  return (
    <figure className="spb-compare" style={{ '--v': at / 100 } as React.CSSProperties}>
      <div className="spb-compare-stage cb-card">
        <div className="spb-compare-layer spb-compare-paper" lang="en">
          <span className="spb-compare-tag cb-pill" data-quiet="true" aria-hidden="true">
            {STRINGS.paper[locale]}
          </span>
          <Script />
        </div>
        <div className="spb-compare-layer spb-compare-spoken" aria-hidden="true">
          <span className="spb-compare-tag cb-pill" data-quiet="true">{STRINGS.spoken[locale]}</span>
          <Script />
        </div>
        <span className="spb-compare-line" aria-hidden="true">
          <span className="spb-compare-knob" />
        </span>
        <input
          id={id}
          className="spb-compare-range"
          type="range"
          min={0}
          max={100}
          value={at}
          aria-label={STRINGS.compareLabel[locale]}
          onChange={(event) => setAt(Number(event.target.value))}
        />
      </div>
      <figcaption className="spb-caption cb-small">{STRINGS.compareHint[locale]}</figcaption>
    </figure>
  );
}

/**
 * The script, with all six layers on. It is drawn twice, once under each
 * side's class: the two sides differ only in which of each word's two forms
 * shows, so their boxes, lines and paragraph breaks are the same.
 */
function Script() {
  return (
    <div
      className="sp-score"
      data-focus="true"
      data-weak="true"
      data-chunks="true"
      data-links="true"
      data-tones="true"
      data-pauses="true"
    >
      {SCORE.map((groups, p) => (
        <div key={p} className="sp-para">
          {groups.map((group, g) => (
            <div key={g} className="sp-line" data-pause={group.pause}>
              {group.tokens.map((token, i) => {
                const next = group.tokens[i + 1];
                return (
                  <Fragment key={i}>
                    <span className="spb-compare-word">
                      {token.join ? (
                        <span className="sp-join" aria-hidden="true">
                          <svg viewBox="0 0 16 10" fill="none">
                            <path d={JOIN_PATH} pathLength={1} />
                          </svg>
                        </span>
                      ) : null}
                      <span className="spb-compare-pair">
                        <span className="spb-compare-plain">{token.t}</span>
                        <span
                          className="sp-t spb-compare-mark"
                          data-weak={token.weak ? 'true' : undefined}
                          data-nucleus={token.nucleus ? 'true' : undefined}
                          data-anchor={token.anchor ? 'true' : undefined}
                          data-joined={token.join ? 'true' : undefined}
                        >
                          <Peaked text={token.t} peak={token.peak} />
                          {token.nucleus ? (
                            <span className="sp-contour" data-tone={group.tone} aria-hidden="true">
                              <svg viewBox="0 0 100 20" preserveAspectRatio="none" fill="none">
                                <path d={TONE_PATHS[group.tone]} pathLength={1} />
                              </svg>
                            </span>
                          ) : null}
                        </span>
                      </span>
                    </span>
                    {token.link ? (
                      <span className="sp-link" data-kind={token.link} aria-hidden="true">
                        <svg viewBox="0 0 40 16" fill="none">
                          <path d={LINK_PATH} pathLength={1} />
                        </svg>
                      </span>
                    ) : null}
                    {next ? (
                      // A linked pair and the last two words never break apart
                      // (Spokely's score-run--linked and score-tail).
                      <span className={next.join ? 'sp-gap sp-gap-join' : 'sp-gap'}>
                        {token.link || i === group.tokens.length - 2 ? '\u00A0' : ' '}
                      </span>
                    ) : null}
                  </Fragment>
                );
              })}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** A word with its stressed syllable tinted, when the score names one. */
function Peaked({ text, peak }: { text: string; peak?: string }) {
  if (!peak) return <>{text}</>;
  const at = text.toLowerCase().indexOf(peak.toLowerCase());
  if (at === -1) throw new Error(`Peak "${peak}" is not in "${text}"`);
  return (
    <>
      {text.slice(0, at)}
      <span className="sp-peak">{text.slice(at, at + peak.length)}</span>
      {text.slice(at + peak.length)}
    </>
  );
}

import { Fragment } from 'react';
import { JOIN_PATH, LINK_PATH, TONE_PATHS, type Group, type Layer } from './data';

/**
 * The score, drawn with Spokely's own encodings (docs/visual-grammar.md):
 * one line per thought group, weak forms smaller and lighter, the nucleus
 * bold with its tone contour under it (or an accent underline with tones
 * off), the anchor semibold with a hollow dot, the stressed syllable tinted,
 * an arc under each declared link and a tie before each joined word.
 *
 * Every mark is always in the markup; a layer switches its marks on through
 * a data attribute on the score, so turning a layer on draws its marks in
 * place (a contour is stroked, an arc is drawn) rather than mounting them.
 */
export function ScoreView({
  paragraphs,
  layers,
  plain = false,
  className = '',
}: {
  paragraphs: Group[][];
  layers: Record<Layer, boolean>;
  /** The studio's Plain tab: the script as written, without marks or breaks. */
  plain?: boolean;
  className?: string;
}) {
  let n = 0;
  return (
    <div
      lang="en"
      className={`sp-score ${className}`.trim()}
      data-plain={plain ? 'true' : undefined}
      data-focus={layers.focus && !plain ? 'true' : undefined}
      data-weak={layers.weak && !plain ? 'true' : undefined}
      data-chunks={layers.chunks && !plain ? 'true' : undefined}
      data-links={layers.links && !plain ? 'true' : undefined}
      data-tones={layers.tones && !plain ? 'true' : undefined}
      data-pauses={layers.pauses && !plain ? 'true' : undefined}
    >
      {paragraphs.map((groups, p) => (
        <div key={p} className="sp-para">
          {groups.map((group, g) => {
            const index = n++;
            return (
              <div
                key={g}
                className="sp-line"
                data-pause={group.pause}
                style={{ '--n': index } as React.CSSProperties}
              >
                {group.tokens.map((token, i) => {
                  const next = group.tokens[i + 1];
                  return (
                    <Fragment key={i}>
                      {token.join ? (
                        <span className="sp-join" aria-hidden="true">
                          <svg viewBox="0 0 16 10" fill="none">
                            <path d={JOIN_PATH} pathLength={1} />
                          </svg>
                        </span>
                      ) : null}
                      <span
                        className="sp-t"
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
                          {token.link || i === group.tokens.length - 2 ? ' ' : ' '}
                        </span>
                      ) : null}
                    </Fragment>
                  );
                })}{' '}
              </div>
            );
          })}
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

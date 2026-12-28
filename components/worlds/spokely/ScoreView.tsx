'use client';

import { Fragment, useEffect, useRef } from 'react';
import { PROSODY_BOX, prosodyArc, screenLength } from '@/lib/ink';
import { runSpring } from '@/lib/motion';
import { JOIN_PATH, LINK_PATH, PAUSE_BARS, TONE_PATHS, sentenceLines, type Group, type Layer, type Pause } from './data';

/**
 * The score, drawn with Spokely's own encodings (docs/visual-grammar.md):
 * one line per sentence (or `;`/`:` clause), faint bars between the thought
 * groups of a line for their pause, weak forms smaller and lighter, the
 * nucleus bold with its tone contour under it (or an accent underline with
 * tones off), the anchor semibold with a hollow dot, the stressed syllable
 * tinted, an arc under each declared link and a tie before each joined word.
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
          {sentenceLines(groups).map((line, l) => (
            <div key={l} className="sp-line" data-pause={line[line.length - 1].pause}>
              {line.map((group, g) => (
                <Fragment key={g}>
                  {g > 0 ? (
                    // The studio's separator between two groups of a line: a
                    // break opportunity, with the bars as the visible space.
                    <span className="sp-gsep"> </span>
                  ) : null}
                  <GroupText
                    group={group}
                    gapAfter={g < line.length - 1 ? group.pause : undefined}
                    tonesOn={layers.tones && !plain}
                  />
                </Fragment>
              ))}{' '}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** One thought group's words, and the bars after it when another group of its line follows. */
function GroupText({ group, gapAfter, tonesOn }: { group: Group; gapAfter?: Pause; tonesOn: boolean }) {
  return (
    <span className="sp-group">
      {group.tokens.map((token, i) => {
        const next = group.tokens[i + 1];
        const word = (
          <span
            className="sp-t"
            data-weak={token.weak ? 'true' : undefined}
            data-nucleus={token.nucleus ? 'true' : undefined}
            data-anchor={token.anchor ? 'true' : undefined}
            data-joined={token.join ? 'true' : undefined}
          >
            <Peaked text={token.t} peak={token.peak} />
            {token.nucleus ? (
              <>
                <ToneArc tone={group.tone} on={tonesOn} />
                <span className="sp-contour" data-tone={group.tone} aria-hidden="true">
                  <svg viewBox="0 0 100 20" preserveAspectRatio="none" fill="none">
                    <path d={TONE_PATHS[group.tone]} pathLength={1} />
                  </svg>
                </span>
              </>
            ) : null}
          </span>
        );
        return (
          <Fragment key={i}>
            {token.join ? (
              <span className="sp-join" aria-hidden="true">
                <svg viewBox="0 0 16 10" fill="none">
                  <path d={JOIN_PATH} pathLength={1} />
                </svg>
              </span>
            ) : null}
            {next || !gapAfter ? (
              word
            ) : (
              // The bars sit in the last word's no-wrap tail, so a wrap never
              // moves them to the next line (Spokely's score-tail).
              <span className="sp-tail">
                {word}
                <GroupGap pause={gapAfter} />
              </span>
            )}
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
                {token.link || i === group.tokens.length - 2 ? ' ' : ' '}
              </span>
            ) : null}
          </Fragment>
        );
      })}
    </span>
  );
}

/** The space after a thought group: one to three faint bars for its pause (score-view.tsx, GroupGap). */
function GroupGap({ pause }: { pause: Pause }) {
  return (
    <span className="sp-pause" data-pause={pause} aria-hidden="true">
      {Array.from({ length: PAUSE_BARS[pause] }, (_, index) => (
        <i key={index} />
      ))}
    </span>
  );
}

/**
 * The hand-drawn pitch line above a nucleus, open and thin, drawn once by a
 * light spring when the tone layer comes on. The server renders the finished
 * score, so a server-state arc is shown whole; only a real change of layers
 * animates it. Without scripting, or with reduced motion, the CSS final frame
 * stands and the spring is skipped.
 */
function ToneArc({ tone, on }: { tone: Group['tone']; on: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const cancel = useRef<(() => void) | null>(null);
  const value = useRef(0);
  const first = useRef(true);

  useEffect(() => {
    const svg = ref.current;
    const path = svg?.querySelector('path');
    if (!svg || !path) return;

    cancel.current?.();
    cancel.current = null;
    if (first.current) {
      // The server renders the finished score; show the arc whole until a real
      // layer change calls for drawing it.
      first.current = false;
      value.current = on ? 1 : 0;
      path.style.strokeDasharray = 'none';
      path.style.strokeDashoffset = '0';
      svg.style.opacity = on ? '1' : '0';
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      value.current = on ? 1 : 0;
      path.style.strokeDasharray = 'none';
      path.style.strokeDashoffset = '0';
      svg.style.opacity = on ? '1' : '0';
      return;
    }

    const length = screenLength(path);
    path.style.strokeDasharray = `${length} ${length + 12}`;
    const paint = (v: number) => {
      const c = Math.min(1, Math.max(0, v));
      value.current = c;
      path.style.strokeDashoffset = String(length * (1 - c));
      svg.style.opacity = String(Math.min(1, c * 2));
    };
    cancel.current = runSpring({
      from: value.current,
      to: on ? 1 : 0,
      stiffness: 230,
      damping: 24,
      mass: 0.8,
      onUpdate: paint,
      onDone: () => {
        paint(on ? 1 : 0);
        if (on) {
          path.style.strokeDasharray = 'none';
          path.style.strokeDashoffset = '0';
        }
      },
    });
    return () => {
      cancel.current?.();
      cancel.current = null;
    };
  }, [on]);

  return (
    <span className="sp-tone-arc" aria-hidden="true">
      <svg ref={ref} viewBox={PROSODY_BOX} preserveAspectRatio="none" fill="none" focusable="false">
        <path d={prosodyArc(tone)} vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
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

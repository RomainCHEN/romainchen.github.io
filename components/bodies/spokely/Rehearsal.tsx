'use client';

import { useEffect, useRef, useState } from 'react';
import { ScoreView } from '@/components/worlds/spokely/ScoreView';
import type { Layer } from '@/components/worlds/spokely/data';
import type { Locale } from '@/content/types';
import { REHEARSAL, lineSeconds } from './data';
import { STRINGS } from './strings';

/**
 * The rehearsal stage: the demo script on the studio's dark teleprompter,
 * with one line current at a time as the simulated voice reaches it.
 *
 * The timing is the studio's own estimate (src/lib/score/assemble.ts): the
 * words of the line at 2.45 a second, then that line's pause. The bars are a
 * waveform drawn from the same line lengths, so the playhead and the
 * highlight cannot drift apart. The current line takes the studio's treatment
 * (docs/visual-grammar.md, "Current line"): an accent tint and a ring, the
 * rule at 3px, and `aria-current` on that line only.
 *
 * The server draws the first line current, so a reader without scripting, or
 * with reduced motion, sees the stage at rest rather than an empty one.
 */
const ALL: Record<Layer, boolean> = { focus: true, weak: true, chunks: true, links: true, tones: true, pauses: true };
const LINES = REHEARSAL.flat();
const DURATION = LINES.reduce((total, line) => {
  const { speak, pause } = lineSeconds(line);
  return total + speak + pause;
}, 0);
const BARS = LINES.map((line) => 2 + line.tokens.length * 2);

export function Rehearsal({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let start = 0;
    let frame = 0;
    let running = false;
    const starts: number[] = [];
    let clock = 0;
    for (const item of LINES) {
      starts.push(clock);
      const { speak, pause } = lineSeconds(item);
      clock += speak + pause;
    }

    const tick = (now: number) => {
      if (!start) start = now;
      const elapsed = ((now - start) / 1000) % DURATION;
      const index = starts.findLastIndex((s) => elapsed >= s);
      setLine(Math.max(0, index));
      node.style.setProperty('--play', `${(elapsed / DURATION) * 100}%`);
      frame = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver((entries) => {
      const visible = entries.some((entry) => entry.isIntersecting);
      if (visible && !running) {
        running = true;
        start = 0;
        frame = window.requestAnimationFrame(tick);
      } else if (!visible && running) {
        running = false;
        window.cancelAnimationFrame(frame);
      }
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.querySelectorAll('.sp-line').forEach((el, i) => {
      if (i === line) el.setAttribute('aria-current', 'true');
      else el.removeAttribute('aria-current');
    });
  }, [line]);

  return (
    <div
      ref={ref}
      className="spb-stage cb-card"
      data-line={line}
      role="group"
      aria-label={STRINGS.rehearsalLabel[locale]}
    >
      <p className="spb-stage-label">{STRINGS.rehearsal[locale]}</p>
      <div className="spb-stage-wave" aria-hidden="true">
        {BARS.map((count, i) =>
          Array.from({ length: count }, (_, j) => (
            <i
              key={`${i}-${j}`}
              data-line={i}
              style={{ '--h': `${0.32 + 0.62 * Math.abs(Math.sin((i * 13 + j * 7) * 0.9))}` } as React.CSSProperties}
            />
          )),
        )}
        <span className="spb-stage-play" />
      </div>
      <div className="spb-stage-score">
        <ScoreView paragraphs={REHEARSAL} layers={ALL} className="sp-score-stage" />
      </div>
    </div>
  );
}

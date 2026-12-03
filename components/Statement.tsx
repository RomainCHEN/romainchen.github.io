'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { GlossWord } from './GlossWord';
import { MarkLayer, type MarkSpec } from './MarkLayer';
import { STATEMENT } from '@/content/site';
import type { Locale } from '@/content/types';

/**
 * The marks on the opening statement.
 *
 * Four marks, one of each kind the site owns, each on the word that earns it: a
 * red pen under the word the sentence lands on, a breath bar in the gap where a
 * reader would take one, a linking arc across the two words that run together,
 * and a fall contour under "machine", where the voice falls at the end of the
 * clause. They are graphics and carry no labels; the sentence is there to read.
 *
 * The red pen and the breath bar are drawn on arrival, on a timer, so the
 * first screen is never an unmarked page and the breath gap is never an empty
 * hole in the line. The arc and the contour are drawn by the opening scene's
 * scroll progress, over the first half of it, and undrawn on the way back up.
 *
 * The contour sits under the stressed syllable rather than the whole word:
 * ma-CHINE falls on its second syllable, and a fall drawn under the full width
 * of a display word flattens into something that reads as an underline. 机器
 * has no stressed syllable to pick out, so in Chinese it spans the word.
 */
export function statementMarks(locale: Locale): MarkSpec[] {
  return [
    { kind: 'correction', on: 'people', delay: 420 },
    { kind: 'breath', on: 'breath', delay: 820 },
    { kind: 'link', from: 'language', to: 'into', scrub: [0.06, 0.24] },
    {
      kind: 'contour',
      on: 'machine',
      tone: 'fall',
      span: locale === 'en' ? [0.34, 0.92] : [0.08, 0.92],
      scrub: [0.24, 0.44],
    },
  ];
}

/**
 * The opening statement, set as large as it reads comfortably.
 *
 * The first frame shows the sentence in full at final size and final colour:
 * this is the page's largest contentful paint and it is text, so it is never
 * animated from opacity 0 and never waits for a script. The entrance is a clip
 * reveal per line, which composites and leaves the text itself untouched, and
 * it only runs where `.js` is present.
 */
export function Statement({ locale }: { locale: Locale }) {
  const runs = STATEMENT[locale];
  // Stable per locale, because the mark layer re-measures whenever its list
  // changes identity.
  const marks = useMemo(() => statementMarks(locale), [locale]);
  const [entered, setEntered] = useState(false);
  const [swapped, setSwapped] = useState<string[]>([]);

  useEffect(() => {
    // One frame, so the browser has painted the covered state before it is
    // uncovered. Without it the transition is skipped and the lines snap in.
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const onSwap = useCallback((word: string | undefined, on: boolean) => {
    if (!word) return;
    setSwapped((list) => (on ? [...list.filter((w) => w !== word), word] : list.filter((w) => w !== word)));
  }, []);

  // Break the runs into display lines, so each line can be clipped on its own.
  const lines: (typeof runs)[] = [[]];
  for (const run of runs) {
    lines[lines.length - 1].push(run);
    if (run.br) lines.push([]);
  }
  if (lines[lines.length - 1].length === 0) lines.pop();

  return (
    <div className="statement relative" data-entered={entered ? 'true' : 'false'}>
      <h1 className={`statement-type text-ink ${locale === 'zh' ? 'statement-type-zh' : ''}`}>
        {lines.map((line, i) => (
          <span key={i} className="statement-line" style={{ '--line': i } as React.CSSProperties}>
            <span className="statement-line-inner">
              {line.map((run, j) => {
                if (run.breath) {
                  // A gap wide enough to hold the breath bar. Hidden from
                  // assistive technology because it is punctuation of the
                  // setting, not of the sentence.
                  return (
                    <span
                      key={j}
                      aria-hidden="true"
                      data-word={run.mark}
                      className="statement-breath"
                    />
                  );
                }
                if (run.gloss) {
                  const word = (
                    <GlossWord
                      key={j}
                      gloss={run.gloss}
                      word={run.mark}
                      locale={locale}
                      onSwap={onSwap}
                    >
                      {run.text}
                    </GlossWord>
                  );
                  return run.em ? <em key={j}>{word}</em> : word;
                }
                const Tag = run.em ? 'em' : 'span';
                return (
                  <Tag key={j} data-word={run.mark}>
                    {run.text}
                  </Tag>
                );
              })}
            </span>
          </span>
        ))}
      </h1>
      <MarkLayer marks={marks} hidden={swapped} />
    </div>
  );
}

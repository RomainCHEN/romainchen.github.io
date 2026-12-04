'use client';

import { useCallback, useMemo, useState } from 'react';
import { GlossWord } from './GlossWord';
import { MarkLayer, type MarkSpec } from './MarkLayer';
import { STATEMENT, UI, statementText } from '@/content/site';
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
 * Two layers. The heading is the plain sentence, for assistive technology,
 * search and the tab title's neighbours; it is visually hidden. The setting a
 * sighted reader sees is a group whose words are hidden from assistive
 * technology, because the heading already says them, and whose glossed words
 * are toggle buttons named by the word and its translation. Nothing focusable
 * is ever inside an aria-hidden subtree.
 *
 * The first frame shows the sentence at final size and final colour: this is
 * the page's largest contentful paint and it is text, so it never starts at
 * opacity 0 and never waits for a script. The entrance is a CSS animation per
 * line, a clip and a rise, which starts with the first paint and composites.
 */
export function Statement({ locale }: { locale: Locale }) {
  const runs = STATEMENT[locale];
  // Stable per locale, because the mark layer re-measures whenever its list
  // changes identity.
  const marks = useMemo(() => statementMarks(locale), [locale]);
  const [swapped, setSwapped] = useState<string[]>([]);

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

  const render = (run: (typeof runs)[number], j: number) => {
    if (run.breath) {
      // A gap wide enough to hold the breath bar. It holds the space it was
      // opened out of, so copying the line copies the sentence.
      return (
        <span key={j} aria-hidden="true" data-word={run.mark} className="statement-breath">
          {locale === 'en' ? ' ' : ''}
        </span>
      );
    }
    if (run.gloss) {
      const word = (
        <GlossWord
          key={j}
          gloss={run.gloss}
          word={run.mark}
          label={`${run.text.replace(/[.,，。]/g, '')} · ${run.gloss}`}
          onSwap={onSwap}
        >
          {run.text}
        </GlossWord>
      );
      return run.em ? <em key={j}>{word}</em> : word;
    }
    const Tag = run.em ? 'em' : 'span';
    return (
      <Tag key={j} data-word={run.mark} aria-hidden="true">
        {run.text}
      </Tag>
    );
  };

  /** A line's runs, with each `keep` run bound to the one after it. */
  const setLine = (line: typeof runs) => {
    const out: React.ReactNode[] = [];
    for (let j = 0; j < line.length; j += 1) {
      if (line[j].keep && j + 1 < line.length) {
        out.push(
          <span key={`k${j}`} className="statement-keep">
            {render(line[j], j)}
            {render(line[j + 1], j + 1)}
          </span>,
        );
        j += 1;
      } else {
        out.push(render(line[j], j));
      }
    }
    return out;
  };

  return (
    <div className="statement relative">
      <h1 className="sr-only">{statementText(locale)}</h1>
      <div
        role="group"
        aria-label={UI.glossGroup[locale]}
        className={`statement-type text-ink ${locale === 'zh' ? 'statement-type-zh' : ''}`}
      >
        {lines.map((line, i) => (
          <span key={i} className="statement-line" style={{ '--line': i } as React.CSSProperties}>
            <span className="statement-line-inner">{setLine(line)}</span>
          </span>
        ))}
      </div>
      <MarkLayer marks={marks} hidden={swapped} />
    </div>
  );
}

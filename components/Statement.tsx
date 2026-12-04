'use client';

import { useCallback, useMemo, useState } from 'react';
import { GlossWord } from './GlossWord';
import { MarkLayer, type MarkSpec } from './MarkLayer';
import { UI } from '@/content/site';
import type { Locale } from '@/content/types';
import { lineEm, parseStatement, type StatementToken } from '@/lib/statement';

/** When each kind of mark is drawn: on arrival, or by the opening scene's scroll. */
const TIMING: Record<string, Pick<MarkSpec, 'delay' | 'scrub'>> = {
  correction: { delay: 420 },
  breath: { delay: 820 },
  link: { scrub: [0.06, 0.24] },
  contour: { scrub: [0.24, 0.44] },
};

/**
 * The opening statement, set as large as its longest line allows.
 *
 * Every word, line and mark comes from content/site.ts through
 * lib/statement.ts; this component only sets them. The display size is the
 * largest at which the longest line fits the column, worked out in CSS from an
 * estimate of the line's width in em, so a rewritten statement is sized for
 * its own copy. On a narrow screen a line that still does not fit wraps, and
 * every row keeps the same leading.
 *
 * Two layers. The heading is the plain sentence, for assistive technology and
 * search; it is visually hidden. The setting a sighted reader sees is a group
 * whose words are hidden from assistive technology, because the heading
 * already says them, and whose glossed words are toggle buttons named by the
 * word and its translation. Nothing focusable is ever inside an aria-hidden
 * subtree.
 *
 * The red pen and the breath bar are drawn on arrival, on a timer, so the
 * first screen is never an unmarked page. Links and contours are drawn by the
 * opening scene's scroll progress and undrawn on the way back up.
 *
 * The first frame shows the sentence at final size and final colour: it is
 * the page's largest contentful paint, so it never starts at opacity 0 and
 * never waits for a script. The entrance is a CSS animation per line.
 */
export function Statement({ locale }: { locale: Locale }) {
  const parsed = useMemo(() => parseStatement(locale), [locale]);
  // Stable per locale, because the mark layer re-measures whenever its list
  // changes identity.
  const marks = useMemo<MarkSpec[]>(
    () => parsed.marks.map((mark) => ({ ...mark, ...TIMING[mark.kind] }) as MarkSpec),
    [parsed],
  );
  const widest = useMemo(() => Math.max(...parsed.lines.map((line) => lineEm(line, locale))), [parsed, locale]);
  const [swapped, setSwapped] = useState<string[]>([]);

  const onSwap = useCallback((word: string | undefined, on: boolean) => {
    if (!word) return;
    setSwapped((list) => (on ? [...list.filter((w) => w !== word), word] : list.filter((w) => w !== word)));
  }, []);

  const render = (token: StatementToken, key: string) => {
    if (token.kind === 'breath') {
      // A gap wide enough to hold the breath bar. It holds the space it was
      // opened out of, so copying the line copies the sentence.
      return (
        <span key={key} aria-hidden="true" data-word={token.word} className="statement-breath">
          {locale === 'en' ? ' ' : ''}
        </span>
      );
    }
    if (token.kind === 'gloss') {
      const word = (
        <GlossWord
          key={key}
          gloss={token.gloss}
          word={token.word}
          label={`${token.text} · ${token.gloss}`}
          onSwap={onSwap}
        >
          {token.text}
        </GlossWord>
      );
      return token.em ? <em key={key}>{word}</em> : word;
    }
    const Tag = token.em ? 'em' : 'span';
    return (
      <Tag key={key} data-word={token.word} aria-hidden="true">
        {token.text}
      </Tag>
    );
  };

  return (
    <div className="statement relative">
      <h1 className="sr-only">{parsed.text}</h1>
      <div
        role="group"
        aria-label={UI.glossGroup[locale]}
        className={`statement-type text-ink ${locale === 'zh' ? 'statement-type-zh' : ''}`}
        style={{ '--line-em': widest.toFixed(2) } as React.CSSProperties}
      >
        {parsed.lines.map((line, i) => (
          <span key={i} className="statement-line" style={{ '--line': i } as React.CSSProperties}>
            <span className="statement-line-inner">
              {line.map((piece, j) =>
                Array.isArray(piece) ? (
                  <span key={j} className="statement-keep">
                    {piece.map((token, k) => render(token, `${j}.${k}`))}
                  </span>
                ) : (
                  render(piece, `${j}`)
                ),
              )}
            </span>
          </span>
        ))}
      </div>
      <MarkLayer marks={marks} hidden={swapped} />
    </div>
  );
}

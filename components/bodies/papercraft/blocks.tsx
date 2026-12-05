import { Fragment } from 'react';
import { inline } from '@/lib/inline';
import type { L, Locale } from '@/content/types';

/** A run of prose paragraphs, in the case study's own words. */
export function Paragraphs({ body, className = '' }: { body: string[]; className?: string }) {
  return (
    <div className={`pcb-prose cb-prose ${className}`.trim()}>
      {body.map((p, i) => (
        <p key={i}>{inline(p)}</p>
      ))}
    </div>
  );
}

/** Punctuation that must not start a line, and punctuation that must not end one. */
const CLOSING = /^[，。、；：？！）」』】》〉”’%,.!?:;)\]}]/;
const OPENING = /[（「『【《〈“‘(\[{]$/;

/**
 * A section heading. Chinese may break a line between any two characters,
 * which splits words, so a Chinese heading may break only where the
 * segmenter finds a word boundary, and never before closing punctuation or
 * after opening punctuation.
 */
export function Heading({
  level,
  text,
  locale,
  id,
}: {
  level: 2 | 3;
  text: string;
  locale: Locale;
  id?: string;
}) {
  const Tag = level === 2 ? 'h2' : 'h3';
  const className = level === 2 ? 'pcb-h pcb-h2 cb-h2' : 'pcb-h pcb-h3';
  if (locale !== 'zh') {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    );
  }
  const words = [...new Intl.Segmenter('zh', { granularity: 'word' }).segment(text)].map((s) => s.segment);
  return (
    <Tag id={id} className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && !CLOSING.test(word) && !OPENING.test(words[i - 1]) ? <wbr /> : null}
          {word}
        </Fragment>
      ))}
    </Tag>
  );
}

export function Caption({ children }: { children: React.ReactNode }) {
  return <p className="pcb-caption cb-small">{children}</p>;
}

/**
 * A table from the content. The first cell of each row is its row header, so
 * a reader on a narrow screen still knows which check or rule a figure
 * belongs to. Every other cell carries its column's name, which the narrow
 * layout prints as the cell's label when the columns give way to cards.
 */
export function Table({
  head,
  rows,
  caption,
  locale,
}: {
  head: L[];
  rows: L[][];
  caption?: L;
  locale: Locale;
}) {
  return (
    <div className="pcb-table-wrap cb-card">
      {/* Only the table scrolls sideways on a narrow screen; the caption
          stays in the card, at the card's width. */}
      <div
        className="pcb-table-scroll"
        tabIndex={0}
        role="region"
        aria-label={head.map((h) => h[locale]).join(' · ')}
      >
        <table className="pcb-table">
          <thead>
            <tr>
              {head.map((cell, j) => (
                <th key={j} scope="col">
                  {cell[locale]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, j) =>
                  j === 0 ? (
                    <th key={j} scope="row">
                      {inline(cell[locale])}
                    </th>
                  ) : (
                    <td key={j} data-label={head[j]?.[locale]}>
                      {inline(cell[locale])}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption ? <Caption>{inline(caption[locale])}</Caption> : null}
    </div>
  );
}

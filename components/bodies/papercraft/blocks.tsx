import { cloneElement, Fragment, isValidElement, type ReactNode } from 'react';
import { inline } from '@/lib/inline';
import type { L, Locale } from '@/content/types';

/** Punctuation that must not start a line, and punctuation that must not end one. */
const CLOSING = /^[，。、；：？！）」』】》〉”’%,.!?:;)\]}]/;
const OPENING = /[（「『【《〈“‘(\[{]$/;
const HAN = /[一-鿿]/;

/**
 * A run of Chinese as its words, with a break opportunity between them, and
 * never before closing punctuation or after opening punctuation. Chinese may
 * break a line between any two characters, which splits words; with
 * `word-break: keep-all` on the element, these are the only places it breaks.
 */
function words(text: string): ReactNode[] {
  const parts = [...new Intl.Segmenter('zh', { granularity: 'word' }).segment(text)].map((s) => s.segment);
  return parts.map((word, i) => (
    <Fragment key={i}>
      {/* A space, the no-break one included, is a break opportunity or a
          barrier already, so no mark goes beside it. */}
      {i > 0 && !CLOSING.test(word) && !OPENING.test(parts[i - 1]) && !/^\s/.test(word) && !/\s$/.test(parts[i - 1]) ? (
        <wbr />
      ) : null}
      {word}
    </Fragment>
  ));
}

/**
 * Marks the word boundaries in a Chinese run, wherever it sits in a tree of
 * elements: a string is marked in place, and an element's children are marked
 * in turn. Text without Han characters is left as it is. A list of nodes is
 * returned as one span, so it stays one item in a flex container.
 */
export function zhBreaks(node: ReactNode): ReactNode {
  if (typeof node === 'string') return HAN.test(node) ? words(node) : node;
  if (Array.isArray(node)) {
    return (
      <span>
        {node.map((child, i) => (
          <Fragment key={i}>{zhBreaks(child)}</Fragment>
        ))}
      </span>
    );
  }
  if (isValidElement(node)) {
    const { children, className } = node.props as { children?: ReactNode; className?: string };
    if (children === undefined || children === null) return node;
    // A run that must stay on one line has no break to mark, and a mark
    // inside it would give it one.
    if (typeof className === 'string' && className.split(/\s+/).includes('whitespace-nowrap')) return node;
    return cloneElement(node, undefined, zhBreaks(children));
  }
  return node;
}

/** A run of prose paragraphs, in the case study's own words. */
export function Paragraphs({ body, className = '' }: { body: string[]; className?: string }) {
  return (
    <div className={`pcb-prose cb-prose ${className}`.trim()}>
      {body.map((p, i) => (
        <p key={i}>{zhBreaks(inline(p))}</p>
      ))}
    </div>
  );
}

/** A section heading, which breaks only at word boundaries in Chinese. */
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
  return (
    <Tag id={id} className={className}>
      {locale === 'zh' ? words(text) : text}
    </Tag>
  );
}

export function Caption({ children }: { children: ReactNode }) {
  return (
    <p className="pcb-caption cb-small">
      {zhBreaks(children)}
    </p>
  );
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
                      {zhBreaks(inline(cell[locale]))}
                    </th>
                  ) : (
                    <td key={j} data-label={head[j]?.[locale]}>
                      {zhBreaks(inline(cell[locale]))}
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

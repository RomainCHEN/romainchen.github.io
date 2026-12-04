import { inline } from '@/lib/inline';
import type { L, Locale } from '@/content/types';

/** A section's own heading, with the id the capsule navigation points at. */
export function Heading({
  id,
  children,
  size = 'h2',
  className = '',
}: {
  id?: string;
  children: React.ReactNode;
  size?: 'h2' | 'h3';
  className?: string;
}) {
  const Tag = size;
  return (
    <Tag id={id || undefined} className={`pcb-h pcb-${size} ${className}`.trim()}>
      {children}
    </Tag>
  );
}

/** A run of prose paragraphs, in the case study's own words. */
export function Paragraphs({ body, className = '' }: { body: string[]; className?: string }) {
  return (
    <div className={`pcb-prose ${className}`.trim()}>
      {body.map((p, i) => (
        <p key={i}>{inline(p)}</p>
      ))}
    </div>
  );
}

export function Caption({ children }: { children: React.ReactNode }) {
  return <p className="pcb-caption">{children}</p>;
}

/**
 * A table from the content. The first cell of each row is its row header, so
 * a reader on a narrow screen still knows which check or rule a figure
 * belongs to.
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
    <div className="pcb-table-wrap" tabIndex={0} role="region" aria-label={head.map((h) => h[locale]).join(' · ')}>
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
                  <td key={j}>{inline(cell[locale])}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {caption ? <Caption>{inline(caption[locale])}</Caption> : null}
    </div>
  );
}

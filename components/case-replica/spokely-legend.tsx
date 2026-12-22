import './spokely-legend.css';

/** One specimen per mark, in the order the table gives them. */
function Specimen({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <span className="sl-word">
          <b>delivery</b>
          <svg className="sl-contour" viewBox="0 0 120 8" aria-hidden="true">
            <path d="M2 6c18-5 34-5 52-1s32 3 64-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
      );
    case 1:
      return (
        <span className="sl-word sl-hollow">
          de<span>liv</span>ery
        </span>
      );
    case 2:
      return (
        <span className="sl-word">
          <span className="sl-small">the</span> <b>words</b>
        </span>
      );
    case 3:
      return (
        <span className="sl-word">
          I’m a
          <svg className="sl-arc" viewBox="0 0 70 12" aria-hidden="true">
            <path d="M3 10C17 2 35 1 67 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      );
    case 4:
      // The same faint bar the score draws between two thought groups (the studio's legend).
      return (
        <span className="sl-word">
          word
          <span className="sl-bar" aria-hidden="true">
            <i />
          </span>
          word
        </span>
      );
    case 5:
      return (
        <span className="sl-word">
          <span className="sl-small">?</span> <b>shape</b> <span className="sl-small">!</span>
        </span>
      );
    default:
      return null;
  }
}

/**
 * Spokely's six score marks as a notation specimen: each row shows the mark
 * itself beside what it does to speech and the code that guards it. The
 * samples are drawn in the page's type, so the legend reads as a score, not
 * as a table of terms.
 */
export function SpokelyLegend({
  title,
  head,
  rows,
}: {
  title?: string;
  head: string[];
  rows: string[][];
}) {
  if (rows.length !== 6) throw new Error(`spokely legend: ${rows.length} rows, six marks expected`);
  return (
    <div className="ec-sl-block">
      {title ? <h3 className="ec-h3">{title}</h3> : null}
      <div className="ec-sl" role="table" aria-label={head.join(' · ')}>
        <div className="ec-sl-row ec-sl-head" role="row">
          {head.map((cell, i) => (
            <span key={cell} role="columnheader" className={i === 0 ? 'ec-sl-sample-head' : undefined}>
              {cell}
            </span>
          ))}
        </div>
        {rows.map((row, i) => (
          <div className="ec-sl-row" role="row" key={row[0]}>
            <span className="ec-sl-sample" role="cell" aria-label={row[0]}>
              <Specimen index={i} />
            </span>
            <span role="cell">{row[1]}</span>
            <span role="cell">{row[2]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

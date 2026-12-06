import './grounded-harness.css';

/**
 * The four-step monitor harness as a chain: each module sits on one line with
 * the translation practice it stands for and the ablation that removes it.
 * The last module is retained, so its mark stays lit.
 */
export function GroundedHarness({
  title,
  head,
  rows,
}: {
  title?: string;
  head: string[];
  rows: string[][];
}) {
  return (
    <div className="ec-harness-block">
      {title ? <h3 className="ec-h3">{title}</h3> : null}
      <ol className="ec-harness" aria-label={head.join(' · ')}>
        {rows.map((row, i) => {
          const retained = /retained|保留/i.test(row[2] ?? '');
          return (
            <li key={row[0]} className="ec-harness-step" data-retained={retained ? 'true' : undefined}>
              <span className="ec-harness-dot" aria-hidden="true">
                {i + 1}
              </span>
              <h4>{row[0]}</h4>
              <p>
                <span>{head[1]}</span>
                {row[1]}
              </p>
              <p>
                <span>{head[2]}</span>
                {row[2]}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

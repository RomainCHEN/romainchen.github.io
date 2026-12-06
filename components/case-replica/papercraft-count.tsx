import './papercraft-count.css';

/**
 * The same items under two checks, one cell per item. A filled cell is one the
 * code check still flags; an outlined cell is one only the rule in the prompt
 * flags; a pale cell is one neither flags. The outlined cells are the
 * difference between the two counts, so the figure needs no handle: the
 * change is the cells that changed.
 */
export function PaperCraftCount({
  title,
  before,
  after,
  total,
  unit,
  note,
  afterLabel,
  onlyBeforeLabel,
  neitherLabel,
}: {
  title: string;
  before: number;
  after: number;
  total: number;
  unit: string;
  note?: string;
  afterLabel: string;
  onlyBeforeLabel: string;
  neitherLabel: string;
}) {
  if (after > before || before > total) {
    throw new Error(`case replica: the length-cue counts do not fit ${total} items (${before} → ${after})`);
  }
  const cells = Array.from({ length: total }, (_, i) =>
    i < after ? 'kept' : i < before ? 'cleared' : 'none',
  );
  const count = (state: string) => cells.filter((cell) => cell === state).length;

  return (
    <figure className="pc-count">
      <figcaption className="pc-count-head">
        <p className="pc-count-title">{title}</p>
        <p className="pc-count-num">
          <b>{before}</b>
          <span aria-hidden="true">→</span>
          <b>{after}</b>
          <small>{unit}</small>
        </p>
      </figcaption>
      <div className="pc-count-grid" role="img" aria-label={`${before} → ${after} ${unit}`}>
        {cells.map((state, i) => (
          <i key={i} data-state={state} />
        ))}
      </div>
      <ul className="pc-count-legend">
        {(['kept', 'cleared', 'none'] as const).map((state) => (
          <li key={state}>
            <i data-state={state} />
            <b>{count(state)}</b>
            {state === 'kept' ? afterLabel : state === 'cleared' ? onlyBeforeLabel : neitherLabel}
          </li>
        ))}
      </ul>
      {note ? <p className="pc-count-note">{note}</p> : null}
    </figure>
  );
}

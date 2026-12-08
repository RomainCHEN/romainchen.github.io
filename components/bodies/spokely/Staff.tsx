import { UI } from '@/content/site';
import type { Evidence, Locale } from '@/content/types';

/**
 * The evidence ledger, read as a staff.
 *
 * Five items, five notes, one line of music: each item sits on the staff at
 * the height its state has reached, and the note it is drawn as says how far
 * that is. A filled note head with a stem is in use (shipped); a half-filled
 * head, a small-scale result (piloted); an open head, designed but not run;
 * a hollow head with a cross, planned. The state's own label from the site's
 * vocabulary sits under each note, so nothing here needs a legend of its own,
 * and every detail line is the case's.
 *
 * Vertical position and note shape say the same thing twice, which is the
 * studio's rule for its own marks (docs/visual-grammar.md, R1) and this
 * site's rule for the ledger: never shape or colour alone.
 */
const NOTE: Record<Evidence, { y: number; kind: 'filled' | 'half' | 'open' | 'cross' }> = {
  shipped: { y: 8, kind: 'filled' },
  piloted: { y: 20, kind: 'half' },
  instrumented: { y: 32, kind: 'open' },
  collecting: { y: 32, kind: 'open' },
  designed: { y: 32, kind: 'open' },
  planned: { y: 44, kind: 'cross' },
};

const TOP = 6;
const STEP = 9;

export function Staff({
  items,
  locale,
}: {
  items: { label: { en: string; zh: string }; state: Evidence; detail: { en: string; zh: string } }[];
  locale: Locale;
}) {
  return (
    <ol className="spb-staff">
      {items.map((item) => {
        const note = NOTE[item.state];
        return (
          <li key={item.label.en} data-state={item.state} style={{ '--y': `${note.y}px` } as React.CSSProperties}>
            <div className="spb-staff-bar" aria-hidden="true">
              <svg viewBox="0 0 44 56" role="presentation">
                {[0, 1, 2, 3, 4].map((line) => (
                  <line key={line} x1="0" x2="44" y1={TOP + line * STEP} y2={TOP + line * STEP} className="spb-staff-line" />
                ))}
                {note.kind === 'filled' ? (
                  <g className="spb-note-head">
                    <ellipse cx="16" cy={note.y} rx="5.4" ry="4" transform={`rotate(-18 16 ${note.y})`} />
                    <line x1="20.6" x2="20.6" y1={note.y - 1} y2={note.y - 26} className="spb-note-stem" />
                  </g>
                ) : null}
                {note.kind === 'half' ? (
                  <g className="spb-note-head" data-fill="half">
                    <ellipse cx="16" cy={note.y} rx="5.4" ry="4" transform={`rotate(-18 16 ${note.y})`} />
                    <line x1="20.6" x2="20.6" y1={note.y - 1} y2={note.y - 26} className="spb-note-stem" />
                  </g>
                ) : null}
                {note.kind === 'open' ? (
                  <g className="spb-note-head" data-fill="open">
                    <ellipse cx="16" cy={note.y} rx="5.4" ry="4" transform={`rotate(-18 16 ${note.y})`} />
                  </g>
                ) : null}
                {note.kind === 'cross' ? (
                  <g className="spb-note-head" data-fill="open">
                    <ellipse cx="16" cy={note.y} rx="5.4" ry="4" />
                    <path d={`M12 ${note.y - 4} L20 ${note.y + 4} M20 ${note.y - 4} L12 ${note.y + 4}`} className="spb-note-stem" />
                  </g>
                ) : null}
              </svg>
            </div>
            <div className="spb-staff-text">
              <b>{item.label[locale]}</b>
              <small className="cb-pill" data-quiet="true">{UI.evidenceStates[item.state][locale]}</small>
              <span>{item.detail[locale]}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

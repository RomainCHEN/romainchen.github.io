import { inline } from '@/lib/inline';
import { UI } from '@/content/site';
import type { Locale, Section } from '@/content/types';
import { APPROVED, DEFENCE, MONTHS, SPANS } from './field';
import { STRINGS, months } from './strings';
import { words } from './words';

/**
 * A Gantt chart from October 2026 to April 2027: one row per evidence item,
 * its bar over the months it covers, coloured by its evidence state, and two
 * milestones, the approved proposal and the defence. A row opens in place to
 * show the item's detail. The text sits to the right of the chart.
 */
export function Timeline({
  section,
  id,
  locale,
}: {
  section: Extract<Section, { kind: 'evidence' }>;
  id: string | null;
  locale: Locale;
}) {
  const labels = months(locale);
  const at = (m: number) => ({ '--at': m / MONTHS } as React.CSSProperties);

  return (
    <section className="cb-band">
      <div className="canvas field gt-split">
        <h2 id={id ?? undefined} className="cb-h2 gt-split-h">
          {words(section.heading[locale])}
        </h2>
        <div className="gt-split-text">
          <div className="cb-prose gt-prose">
            {section.intro[locale].map((p, i) => (
              <p key={i}>{words(inline(p))}</p>
            ))}
          </div>
        </div>

        <figure className="cb-card gt-split-plate gt-gantt" aria-label={STRINGS.timeline.aria[locale]}>
          <ol className="cb-small gt-gantt-months" aria-hidden="true">
            {labels.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ol>
          <div className="gt-gantt-miles" aria-hidden="true">
            <span className="cb-small gt-gantt-mile" style={at(APPROVED + 0.5)}>
              {STRINGS.timeline.approved[locale]}
            </span>
            <span className="cb-small gt-gantt-mile" data-end="true" style={at(DEFENCE + 0.5)}>
              {STRINGS.timeline.defence[locale]}
            </span>
          </div>
          <div className="gt-gantt-rows">
            {section.items.map((item, i) => {
              const [from, to] = SPANS[i];
              return (
                <details key={item.label.en} className="gt-gantt-row" data-state={item.state}>
                  <summary>
                    <span className="cb-small gt-gantt-label">{words(inline(item.label[locale]))}</span>
                    <span className="cb-pill gt-gantt-state" data-quiet="true">
                      <span className="cb-pill-dot" />
                      {UI.evidenceStates[item.state][locale]}
                    </span>
                    <span
                      className="gt-gantt-track"
                      aria-hidden="true"
                      style={{ '--m1': (APPROVED + 0.5) / MONTHS, '--m2': (DEFENCE + 0.5) / MONTHS } as React.CSSProperties}
                    >
                      <span
                        className="gt-gantt-bar"
                        style={{ '--from': from / MONTHS, '--to': to / MONTHS } as React.CSSProperties}
                      />
                    </span>
                  </summary>
                  <p className="cb-small gt-gantt-detail">{words(inline(item.detail[locale]))}</p>
                </details>
              );
            })}
          </div>
        </figure>
      </div>
    </section>
  );
}

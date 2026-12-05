import { inline } from '@/lib/inline';
import type { Locale, Section } from '@/content/types';
import { STRINGS } from './strings';
import { words } from './words';

const BARS = [
  { key: 'films', hit: 8, of: 8 },
  { key: 'releases', hit: 5, of: 12 },
  { key: 'micros', hit: 0, of: 30 },
] as const;

/**
 * The recall probe: the figure on the left, the text on the right. Three
 * bars, one per probe set, each drawn as one cell per work so the sample
 * size reads off the bar; cells a model recalled are lit. The bars grow in
 * turn as the figure enters the screen. Counts from the project's facts.
 */
export function Probe({
  section,
  id,
  locale,
}: {
  section: Extract<Section, { kind: 'prose' }>;
  id: string | null;
  locale: Locale;
}) {
  const [context, finding] = section.body[locale];

  return (
    <section className="cb-band">
      <div className="canvas field gt-split">
        {section.heading ? (
          <h2 id={id ?? undefined} className="cb-h2 gt-split-h">
            {words(section.heading[locale])}
          </h2>
        ) : null}
        <div className="gt-split-text">
          <div className="cb-prose gt-prose">
            <p>{words(inline(finding))}</p>
            <p className="cb-small gt-caption">{words(inline(context))}</p>
          </div>
        </div>
        <figure className="cb-card gt-split-plate gt-probe">
          {BARS.map((bar, i) => (
            <div key={bar.key} className="gt-bar" style={{ '--i': i } as React.CSSProperties}>
              <p className="cb-small gt-bar-name">{STRINGS.probe[bar.key][locale]}</p>
              <p className="cb-small gt-bar-count">
                <b className="cb-lead">
                  {bar.hit} / {bar.of}
                </b>{' '}
                {STRINGS.probe.recalled[locale]}
              </p>
              <span className="gt-bar-cells" aria-hidden="true" style={{ '--of': bar.of } as React.CSSProperties}>
                {Array.from({ length: bar.of }, (_, k) => (
                  <i key={k} data-hit={k < bar.hit} style={{ '--k': k } as React.CSSProperties} />
                ))}
              </span>
            </div>
          ))}
        </figure>
      </div>
    </section>
  );
}

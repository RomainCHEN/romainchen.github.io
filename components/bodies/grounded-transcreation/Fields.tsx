import { inline } from '@/lib/inline';
import type { Locale, Section } from '@/content/types';
import { COLS, FILMS, SERIES, type Shares, type Tier, percent, waffle } from './field';
import { Reading } from './Body';
import { STRINGS } from './strings';

const TIERS: Tier[] = ['none', 'some', 'all'];

/**
 * Three equal panels across the canvas, one per corpus layer. Each is a
 * 20 × 10 field, one dot per half percent, coloured by literal overlap. The
 * micro-drama layer has no screening yet, so its field is drawn as outlines.
 * The dots light column by column as the panel crosses the screen.
 */
export function Fields({
  section,
  id,
  locale,
}: {
  section: Extract<Section, { kind: 'prose' }>;
  id: string | null;
  locale: Locale;
}) {
  const layers: { name: string; shares: Shares | null }[] = [
    { name: STRINGS.field.films[locale], shares: FILMS },
    { name: STRINGS.field.series[locale], shares: SERIES },
    { name: STRINGS.field.micro[locale], shares: null },
  ];

  return (
    <section className="cb-band" data-tone="tint">
      <div className="canvas field">
        <div className="col-body">
          <Reading heading={section.heading?.[locale]} id={id} paragraphs={section.body[locale]} />
        </div>
        <div className="col-wide gt-fields" role="img" aria-label={STRINGS.field.aria[locale]}>
          {layers.map((layer) => (
            <figure key={layer.name} className="cb-card gt-layer" data-accent="top">
              <figcaption className="cb-lead gt-layer-name">{layer.name}</figcaption>
              <Waffle shares={layer.shares} />
              {layer.shares ? (
                <p className="cb-small gt-layer-lead">
                  <b>{percent(layer.shares.none)}</b> {STRINGS.field.none[locale]}
                </p>
              ) : (
                <p className="cb-small gt-layer-lead gt-layer-empty">{STRINGS.field.unscreened[locale]}</p>
              )}
            </figure>
          ))}
        </div>
        <ul className="col-wide gt-tiers" aria-hidden="true">
          {TIERS.map((tier) => (
            <li key={tier} className="cb-pill" data-quiet="true" data-tier={tier}>
              <span className="cb-pill-dot" />
              <span>{inline(STRINGS.field[tier][locale])}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Waffle({ shares }: { shares: Shares | null }) {
  const tiers = waffle(shares ?? { none: 0, some: 1, all: 0 });
  const step = 10;
  const rows = tiers.length / COLS;

  return (
    <svg
      className="gt-waffle"
      data-empty={shares ? undefined : 'true'}
      viewBox={`0 0 ${COLS * step} ${rows * step}`}
      aria-hidden="true"
    >
      {tiers.map((tier, i) => {
        const col = Math.floor(i / rows);
        const row = i % rows;
        return (
          <circle
            key={i}
            data-tier={shares ? tier : 'empty'}
            cx={col * step + step / 2}
            cy={row * step + step / 2}
            r="3.4"
            style={{ '--c': col } as React.CSSProperties}
          />
        );
      })}
    </svg>
  );
}

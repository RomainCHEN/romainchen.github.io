'use client';

import { RollingValue } from '@/components/case/RollingValue';
import type { Locale } from '@/content/types';
import { STRINGS } from './strings';

/**
 * The four measured checks as the channels of a mixing desk: each figure
 * rolls in over its own meter. No meter states a claim the case does not
 * make. Six of six is six cells, one per run. The latency is a band placed
 * on a stated 0–4 s axis. A pair of counts draws each count against the same
 * ceiling, so the reader sees how the two parts compare to each other, not to
 * an invented total. The first figure is this screen's one large number.
 */
type Item = {
  value: string;
  unit?: { en: string; zh: string };
  label: { en: string; zh: string };
  note?: { en: string; zh: string };
};

/** The axis the latency band sits on, in seconds. */
const AXIS = 4;
/** The ceiling the two counts share when drawn against each other. */
const PAIR: Record<string, number> = { '136 + 29': 200, '176 + 40': 250 };

export function Meters({ items, locale }: { items: Item[]; locale: Locale }) {
  const [lead, ...rest] = items;
  if (!lead) throw new Error('spokely body: metrics has no items');
  return (
    <div className="spb-meters">
      <div className="spb-meter spb-meter-lead w-panel">
        <Value item={lead} locale={locale} lead />
        <span className="spb-meter-cells" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <i key={i} style={{ '--i': i } as React.CSSProperties} />
          ))}
        </span>
        <p className="spb-meter-label">{lead.label[locale]}</p>
        {lead.note ? <p className="spb-meter-note">{lead.note[locale]}</p> : null}
      </div>
      {rest.map((item) => (
        <div key={item.value} className="spb-meter w-panel">
          <Value item={item} locale={locale} />
          <Meter value={item.value} locale={locale} />
          <p className="spb-meter-label">{item.label[locale]}</p>
          {item.note ? <p className="spb-meter-note">{item.note[locale]}</p> : null}
        </div>
      ))}
    </div>
  );
}

function Value({ item, locale, lead = false }: { item: Item; locale: Locale; lead?: boolean }) {
  return (
    <p className="spb-meter-value" data-lead={lead ? 'true' : undefined}>
      <RollingValue value={item.value} />
      {item.unit ? <small>{item.unit[locale]}</small> : null}
    </p>
  );
}

/** The meter under a figure other than the lead's. */
function Meter({ value, locale }: { value: string; locale: Locale }) {
  const span = value.match(/^([\d.]+)[–—]([\d.]+)$/);
  const pair = value.match(/^(\d+)\s*\+\s*(\d+)$/);
  if (span) {
    const from = (Number(span[1]) / AXIS) * 100;
    const to = (Number(span[2]) / AXIS) * 100;
    return (
      <span className="spb-meter-axis" aria-hidden="true">
        <i style={{ '--from': `${from}%`, '--to': `${to}%` } as React.CSSProperties} />
        <b style={{ '--at': '0%' } as React.CSSProperties}>0</b>
        <b style={{ '--at': '100%' } as React.CSSProperties}>
          {AXIS} {STRINGS.seconds[locale]}
        </b>
      </span>
    );
  }
  if (pair) {
    const ceiling = PAIR[value];
    if (!ceiling) throw new Error(`spokely body: no ceiling for ${value}`);
    const a = (Number(pair[1]) / ceiling) * 100;
    const b = (Number(pair[2]) / ceiling) * 100;
    return (
      <span className="spb-meter-pair" aria-hidden="true">
        <i style={{ '--to': `${a}%` } as React.CSSProperties} />
        <i style={{ '--to': `${b}%`, '--from': `${a}%` } as React.CSSProperties} />
      </span>
    );
  }
  return null;
}

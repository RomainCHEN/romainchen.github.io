'use client';

import { RollingValue } from '@/components/case/RollingValue';
import type { Locale } from '@/content/types';

/**
 * The four measured checks, one figure a card.
 *
 * Each card states its number, its unit and the one scope line that says
 * what the number counts. The four cards share a width and a height, so the
 * figures read as one set rather than as four drawings: no bar, no axis and
 * no cell grid stands in for a scale the case does not state.
 */
type Item = {
  value: string;
  unit?: { en: string; zh: string };
  label: { en: string; zh: string };
  note?: { en: string; zh: string };
};

export function Meters({ items, locale }: { items: Item[]; locale: Locale }) {
  return (
    <div className="spb-meters">
      {items.map((item) => (
        <div key={item.value} className="spb-meter cb-card">
          <p className="spb-meter-value cb-num">
            <RollingValue value={item.value} />
            {item.unit ? <small>{item.unit[locale]}</small> : null}
          </p>
          <p className="spb-meter-note cb-small">
            {item.note ? `${item.label[locale]} · ${item.note[locale]}` : item.label[locale]}
          </p>
        </div>
      ))}
    </div>
  );
}

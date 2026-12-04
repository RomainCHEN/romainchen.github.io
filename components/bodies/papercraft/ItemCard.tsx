'use client';

import { useState } from 'react';
import { PC_DRAFT } from '@/lib/worlds/papercraft';
import { STR } from './strings';
import type { Locale } from '@/content/types';

/**
 * The A2 Key swim-club notice, rebuilt from the published 4 pm example
 * (content/projects/papercraft.ts: a 4 pm swim notice keyed to "bring your
 * swimsuit" where "in the afternoon" also holds). The reader picks an option;
 * the red pen then rings the option that also fits.
 */
export function ItemCard({ locale, verdict }: { locale: Locale; verdict: string }) {
  const [picked, setPicked] = useState<string | null>(null);

  const options = [
    { letter: 'A', text: 'bring your swimsuit', key: true },
    { letter: 'B', text: 'come by bus' },
    { letter: 'C', text: 'in the afternoon', also: true },
  ];

  return (
    <div className="pcb-item" data-picked={picked ? 'true' : 'false'}>
      <p className="pcb-item-kicker">{STR.tryIt[locale]}</p>
      <div className="pcb-item-card">
        <header className="pcb-item-head">
          <span className="pcb-chip pcb-chip-blue">{PC_DRAFT.exam}</span>
          <span className="pcb-chip pcb-chip-orange">Reading Part 4</span>
          <span className="pcb-item-window">{PC_DRAFT.window}</span>
        </header>
        <p className="pcb-notice">
          <b>Swim club</b>
          <span>The swim club meets every Friday at 4 pm. Please (1) before you come.</span>
        </p>
        <ul className="pcb-choices">
          {options.map((option) => {
            const on = picked === option.letter;
            return (
              <li key={option.letter}>
                <button
                  type="button"
                  className="pcb-choice"
                  data-on={on ? 'true' : 'false'}
                  data-key={option.key ? 'true' : 'false'}
                  data-also={option.also ? 'true' : 'false'}
                  aria-pressed={on}
                  onClick={() => setPicked(option.letter)}
                >
                  <span className="pcb-choice-letter">{option.letter}</span>
                  <span>{option.text}</span>
                  {option.key && picked ? <span className="pcb-choice-mark pcb-choice-key">{STR.key[locale]}</span> : null}
                  {option.also && picked ? <span className="pcb-choice-mark pcb-choice-also">{STR.also[locale]}</span> : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="pcb-verdict" data-show={picked ? 'true' : 'false'}>
        {verdict}
      </p>
    </div>
  );
}

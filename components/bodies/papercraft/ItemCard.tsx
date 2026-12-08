'use client';

import { useState } from 'react';
import { STR } from './strings';
import { zhBreaks } from './blocks';
import type { Locale } from '@/content/types';

/**
 * The swimming-club notice, as the published presentation shows it: a Friday
 * 4 pm meeting at the swim club, keyed to "bring your swimsuit" while "the
 * meeting is in the afternoon" also holds (public/work/papercraft/final/
 * presentation.html, slide 1). The reader picks one statement; the key and
 * the rival answer are then marked.
 */
const OPTIONS = [
  { letter: 'A', text: 'The swimming club meets every Friday.' },
  { letter: 'B', text: 'You need a swimsuit for the meeting.', key: true },
  { letter: 'C', text: 'The meeting is in the afternoon.', also: true },
] as const;

export function ItemCard({ locale }: { locale: Locale }) {
  const [picked, setPicked] = useState<string | null>(null);
  const shown = picked !== null;

  return (
    <div className="pcb-item cb-card" data-shown={shown ? 'true' : 'false'}>
      <p className="pcb-prompt">{STR.instruction[locale]}</p>
      <div className="pcb-notice">
        <p className="pcb-notice-k" lang="en">
          Swim club
        </p>
        <p className="pcb-notice-text" lang="en">
          Swimming club meeting on <b>Friday at 4 pm</b>. <span className="pcb-mark">Bring your swimsuit.</span>
        </p>
      </div>
      <ul className="pcb-choices" aria-label={STR.instruction[locale]}>
        {OPTIONS.map((option) => {
          const isPick = picked === option.letter;
          return (
            <li key={option.letter}>
              <button
                type="button"
                className="pcb-choice"
                data-key={'key' in option ? 'true' : 'false'}
                data-also={'also' in option ? 'true' : 'false'}
                data-pick={isPick ? 'true' : 'false'}
                aria-pressed={isPick}
                onClick={() => setPicked(option.letter)}
              >
                <span className="pcb-letter">{option.letter}</span>
                <span className="pcb-choice-text" lang="en">
                  {option.text}
                </span>
                {'key' in option ? (
                  <span className="pcb-tag pcb-tag-key">{STR.key[locale]}</span>
                ) : null}
                {'also' in option ? (
                  <span className="pcb-tag pcb-tag-also">
                    <svg viewBox="0 0 220 56" aria-hidden="true" preserveAspectRatio="none">
                      <ellipse cx="110" cy="28" rx="104" ry="22" pathLength="1" />
                    </svg>
                    <span>{STR.alsoTrue[locale]}</span>
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="pcb-verdict" data-shown={shown ? 'true' : 'false'} aria-live="polite">
        <span className="pcb-verdict-mark" aria-hidden="true">
          ✓
        </span>
        {zhBreaks(STR.verdict[locale])}
      </p>
    </div>
  );
}

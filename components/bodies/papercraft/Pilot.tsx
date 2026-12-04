import { inline } from '@/lib/inline';
import { STR } from './strings';
import type { Locale } from '@/content/types';

/**
 * The October pilot as a horizontal timeline: three rounds, one card each,
 * the two teachers named on the rounds they worked.
 */
export function Pilot({ locale, rounds }: { locale: Locale; rounds: string[] }) {
  const who = [STR.teacherA[locale], STR.teacherB[locale]];
  return (
    <ol className="pcb-pilot">
      {rounds.map((round, i) => (
        <li key={i} className="pcb-pilot-card" style={{ '--i': i } as React.CSSProperties}>
          <span className="pcb-pilot-n">{String(i + 1).padStart(2, '0')}</span>
          <span className="pcb-pilot-who">{who[i % who.length]}</span>
          <p>{inline(round)}</p>
        </li>
      ))}
    </ol>
  );
}

import { STR } from './strings';
import type { L, Locale } from '@/content/types';

/**
 * The October pilot as three rounds on one time line. Each card holds only a
 * session's own facts: the dates and the paper each session worked on are the
 * final report's account of the pilot (paper/03_final_report, "The Teacher
 * Pilot": S1 and S2 on 14 October 2026, S3 on 15 October). What came of the
 * sessions stays in the section's prose, in the case study's own words.
 */
const ROUNDS: { id: string; date: L; part: L }[] = [
  {
    id: 'S1',
    date: { en: '14 October 2026', zh: '2026 年 10 月 14 日' },
    part: { en: 'B1 Reading Part 5', zh: 'B1 阅读第 5 部分' },
  },
  {
    id: 'S2',
    date: { en: '14 October 2026', zh: '2026 年 10 月 14 日' },
    part: { en: 'A2 Key Reading and Writing Part 4', zh: 'A2 Key 读写第 4 部分' },
  },
  {
    id: 'S3',
    date: { en: '15 October 2026', zh: '2026 年 10 月 15 日' },
    part: { en: 'A2 Key Reading Part 5, open cloze', zh: 'A2 Key 阅读第 5 部分，开放式完形' },
  },
];

/** The pilot's three sessions, one equal-height card each, on one line. */
export function Pilot({ locale }: { locale: Locale }) {
  return (
    <ol className="pcb-pilot">
      {ROUNDS.map((round, i) => (
        <li key={round.id} className="pcb-pilot-card cb-card" style={{ '--i': i } as React.CSSProperties}>
          <span className="pcb-pilot-dot" aria-hidden="true" />
          <p className="pcb-pilot-id tnum">
            {STR.session[locale]} {i + 1}
            {STR.sessionTail[locale]}
          </p>
          <p className="pcb-pilot-date">{round.date[locale]}</p>
          <p className="pcb-pilot-part">{round.part[locale]}</p>
        </li>
      ))}
    </ol>
  );
}

import { OVERLAP } from '@/components/worlds/grounded-transcreation/data';

/**
 * The corpus fields: one dot per half percent, 20 by 10.
 *
 * Films: GDUFS_FYP/corpus/pilot/literal_overlap.csv, the shares the stage
 * already uses (OVERLAP). Series: GDUFS_FYP/workflow/findings.jsonl F019,
 * 1,453 scoreable series from the same CC-CEDICT check, 55.5% / 32.2% /
 * 12.3%. In both, a tier is the share of the English release title's content
 * words traceable to the Chinese title's literal gloss: none, some, all.
 * Micro-dramas have not been screened for literal overlap, so their field is
 * drawn empty.
 */

export const COLS = 20;
export const ROWS = 10;

export type Tier = 'none' | 'some' | 'all';

export interface Shares {
  none: number;
  some: number;
  all: number;
}

export const FILMS: Shares = OVERLAP;
export const SERIES: Shares = { none: 0.555, some: 0.322, all: 0.123 };

/** Each dot's tier, filled column by column: none, then some, then all. */
export function waffle(shares: Shares): Tier[] {
  const total = COLS * ROWS;
  const none = Math.round(total * shares.none);
  const all = Math.round(total * shares.all);
  return Array.from({ length: total }, (_, i) =>
    i < none ? 'none' : i < total - all ? 'some' : 'all',
  );
}

/** Percent with one decimal, as the screening reports it. */
export function percent(share: number): string {
  return `${(share * 100).toFixed(1)}%`;
}

/**
 * The schedule, in months from October 2026 (0) to April 2027 (6).
 *
 * Screening and probes ran 28 October to 10 November 2026 (findings F013 to
 * F024); the proposal was approved in November 2026; coding and experiments
 * are scheduled for December 2026 to January 2027; the defence is in April
 * 2027 (content, the evidence section and the period).
 */
export const MONTHS = 7;
export const SPANS: [number, number][] = [
  [0, 2],
  [0, 2],
  [2, 4],
];
export const APPROVED = 1;
export const DEFENCE = 6;

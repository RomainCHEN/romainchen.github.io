/**
 * The dot field shared by the three corpus panels.
 *
 * Shares only, from the screened films (lib/worlds/grounded-transcreation/
 * data.ts): 55.0% share no literal word, 14.6% share every word, 30.4% sit
 * between. The dots are scattered by a fixed permutation so the server and
 * the client paint the same field.
 */

export const COLS = 25;
export const ROWS = 8;

export type Tier = 'none' | 'some' | 'all';

export const SHARES = { none: 0.55, all: 0.146 } as const;

export function dots(): Tier[] {
  const total = COLS * ROWS;
  const none = Math.round(total * SHARES.none);
  const all = Math.round(total * SHARES.all);
  const tiers: Tier[] = new Array(total);
  for (let rank = 0; rank < total; rank += 1) {
    const at = (rank * 113) % total;
    tiers[at] = rank < none ? 'none' : rank < none + all ? 'all' : 'some';
  }
  return tiers;
}

/**
 * The opening statement, parsed from its content.
 *
 * The statement is written in content/site.ts as display lines, one string per
 * line, with three marks of its own:
 *
 *   [word|gloss]   a word that carries its reading in the other language
 *   *text*         italic, the way a title is set
 *   ‖              a breath gap, where a breath bar is drawn
 *
 * A non-breaking space keeps two words on one line. The annotation marks are
 * listed beside the lines and name the word they sit on, so the copy can be
 * rewritten without touching a component: change a marked word and the test
 * that resolves every mark fails until the mark is moved with it.
 */
import { STATEMENT, STATEMENT_MARKS } from '@/content/site';
import type { Locale, StatementMark, StatementTone } from '@/content/types';

export type StatementToken =
  | { kind: 'text'; text: string; em?: boolean; word?: string }
  | { kind: 'gloss'; text: string; gloss: string; em?: boolean; word: string }
  | { kind: 'breath'; word: string };

export type ResolvedMark =
  | { kind: 'correction'; on: string }
  | { kind: 'link'; from: string; to: string }
  | { kind: 'contour'; on: string; tone: StatementTone; span?: [number, number] }
  | { kind: 'breath'; on: string };

const PIECE = /(\*[^*]+\*|\[[^\]|]+\|[^\]]+\]|‖)/;
const GLOSS = /^\[([^\]|]+)\|([^\]]+)\]$/;

/** One display line into tokens, before any mark has split a text run. */
function tokenise(line: string, em = false): StatementToken[] {
  const out: StatementToken[] = [];
  for (const part of line.split(PIECE)) {
    if (!part) continue;
    if (part === '‖') {
      out.push({ kind: 'breath', word: '' });
      continue;
    }
    const gloss = GLOSS.exec(part);
    if (gloss) {
      out.push({ kind: 'gloss', text: gloss[1], gloss: gloss[2], em, word: '' });
      continue;
    }
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
      out.push(...tokenise(part.slice(1, -1), true));
      continue;
    }
    if (/[[\]|*]/.test(part)) {
      throw new Error(`Statement line has unbalanced markup: "${line}"`);
    }
    out.push({ kind: 'text', text: part, em });
  }
  return out;
}

const plainOf = (token: StatementToken) => (token.kind === 'breath' ? '' : token.text);

/** Where `needle` occurs in `hay`, nth time, as a whole word if it is Latin. */
function find(hay: string, needle: string, nth: number, from = 0): number {
  const latin = /^[A-Za-z]/.test(needle);
  let at = from - 1;
  for (let seen = 0; seen < nth; ) {
    at = hay.indexOf(needle, at + 1);
    if (at === -1) return -1;
    const before = hay[at - 1] ?? ' ';
    const after = hay[at + needle.length] ?? ' ';
    const whole = !latin || (!/[A-Za-z0-9'’]/.test(before) && !/[A-Za-z0-9'’]/.test(after));
    if (whole) seen += 1;
  }
  return at;
}

export interface ParsedStatement {
  /** Display lines. A nested array is a group that never breaks inside. */
  lines: (StatementToken | StatementToken[])[][];
  marks: ResolvedMark[];
  /** The plain sentence: the heading, the page description. */
  text: string;
}

/**
 * Parse a locale's statement and resolve its marks to the words they name.
 * Throws if a mark names a word the statement does not contain, or one that
 * straddles two pieces of markup: a mark that silently draws nothing is the
 * failure this is here to prevent.
 */
export function parseStatement(locale: Locale): ParsedStatement {
  const lines = STATEMENT[locale].map((line) => tokenise(line));
  const flat = lines.flat();
  const plain = flat.map(plainOf).join('');

  // Character offset of every token in the concatenated plain text.
  const starts: number[] = [];
  flat.reduce((offset, token) => {
    starts.push(offset);
    return offset + plainOf(token).length;
  }, 0);

  // Each target is a range of the plain text; it becomes its own token.
  const targets = new Map<number, { end: number; id: string }>();
  const target = (needle: string, nth: number, from = 0) => {
    const at = find(plain, needle, nth, from);
    if (at === -1) throw new Error(`Statement mark: "${needle}" (${nth}) is not in the ${locale} statement`);
    const id = `w${at}`;
    targets.set(at, { end: at + needle.length, id });
    return { id, end: at + needle.length };
  };

  const marks: ResolvedMark[] = STATEMENT_MARKS[locale].map((mark: StatementMark) => {
    const nth = mark.nth ?? 1;
    if (mark.kind === 'link') {
      const from = target(mark.from, nth);
      const to = target(mark.to, 1, from.end);
      return { kind: 'link', from: from.id, to: to.id };
    }
    const on = target(mark.on, nth).id;
    return mark.kind === 'contour'
      ? { kind: 'contour', on, tone: mark.tone, span: mark.span }
      : { kind: 'correction', on };
  });

  // Split text runs at the targets and name glossed words.
  let breaths = 0;
  const split = lines.map((line) =>
    line.flatMap((token) => {
      const start = starts[flat.indexOf(token)];
      if (token.kind === 'breath') {
        const word = `b${(breaths += 1)}`;
        marks.push({ kind: 'breath', on: word });
        return [{ ...token, word }];
      }
      const end = start + token.text.length;
      if (token.kind === 'gloss') {
        const hit = targets.get(start);
        if (hit && hit.end !== end) throw new Error(`Statement mark: "${token.text}" is glossed as one word`);
        if (hit) targets.delete(start);
        return [{ ...token, word: hit?.id ?? `g${start}` }];
      }
      const pieces: StatementToken[] = [];
      let cursor = start;
      for (const [at, hit] of [...targets].sort((a, b) => a[0] - b[0])) {
        if (at < start || at >= end) continue;
        if (hit.end > end) throw new Error(`Statement mark: "${plain.slice(at, hit.end)}" runs across markup`);
        if (at > cursor) pieces.push({ kind: 'text', text: plain.slice(cursor, at), em: token.em });
        pieces.push({ kind: 'text', text: plain.slice(at, hit.end), em: token.em, word: hit.id });
        targets.delete(at);
        cursor = hit.end;
      }
      if (cursor < end) pieces.push({ kind: 'text', text: plain.slice(cursor, end), em: token.em });
      return pieces;
    }),
  );
  if (targets.size) throw new Error(`Statement mark: ${[...targets.values()].map((t) => t.id).join(', ')} unresolved`);

  // Punctuation after a glossed word never starts a line: the word is an
  // inline-block, and a line may break after one even before a comma.
  const bound = split.map((line) => {
    const out: (StatementToken | StatementToken[])[] = [];
    for (const token of line) {
      const prev = out[out.length - 1];
      const punct = token.kind === 'text' ? /^[，。、；：！？,.;:!?)）]+/.exec(token.text)?.[0] : undefined;
      if (punct && !token.word && prev && !Array.isArray(prev) && prev.kind === 'gloss' && token.kind === 'text') {
        out[out.length - 1] = [prev, { ...token, text: punct }];
        const rest = token.text.slice(punct.length);
        if (rest) out.push({ ...token, text: rest });
        continue;
      }
      out.push(token);
    }
    return out;
  });

  const joint = locale === 'en' ? ' ' : '';
  const text = split
    .map((line) => line.map(plainOf).join('').trim())
    .join(joint)
    .replace(/ /g, ' ');

  return { lines: bound, marks, text };
}

/** The statement as one plain sentence. */
export function statementText(locale: Locale): string {
  return parseStatement(locale).text;
}

/**
 * The width of a display line in em, estimated from its characters so the
 * statement can be sized to fit its longest line in CSS, before any font has
 * loaded and without measuring. A Han character or full-width mark is one em;
 * Latin is an average for the face the locale sets the statement in. Calibrated
 * against the rendered lines; it errs wide, and a line it underestimates wraps.
 */
export function lineEm(line: (StatementToken | StatementToken[])[], locale: Locale): number {
  const latin = locale === 'en' ? 0.49 : 0.58;
  let em = 0;
  for (const token of line.flat()) {
    if (token.kind === 'breath') {
      em += locale === 'en' ? 0.4 : 0.22;
      continue;
    }
    for (const ch of token.text) {
      if (/[　-〿一-鿿＀-￯]/.test(ch)) em += 1;
      else if (ch === ' ' || ch === ' ') em += locale === 'en' ? 0.24 : 0.26;
      else em += latin;
    }
  }
  return em;
}

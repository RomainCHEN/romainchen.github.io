import { Fragment, type ReactNode } from 'react';

const PATTERN = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
const HAN = /[一-鿿]/;

/** How many characters close a Chinese paragraph on one line, punctuation included. */
const TAIL = 4;

/**
 * Chinese line breaking, for a paragraph's own text (I9).
 *
 * A digit and the Han unit after it ("40 份", "3 轮") are joined by a
 * no-break space, so a number never ends one line and its unit starts the
 * next. The paragraph's last few characters are kept on one line, so it
 * never ends on one orphaned character. Only applied to text that contains
 * Han characters; English text is returned unchanged.
 */
function joinUnits(text: string): string {
  return text.replace(/(\d) (?=[一-鿿])/g, '$1 ');
}

function withTail(text: string, key: string): ReactNode {
  // Count characters, not UTF-16 units, and never split inside a Latin word.
  const chars = [...text];
  if (chars.length <= TAIL) return <span key={key} className="whitespace-nowrap">{text}</span>;
  let cut = chars.length - TAIL;
  while (cut > 0 && /[A-Za-z0-9]/.test(chars[cut - 1]) && /[A-Za-z0-9]/.test(chars[cut])) cut--;
  return (
    <Fragment key={key}>
      {chars.slice(0, cut).join('')}
      <span className="whitespace-nowrap">{chars.slice(cut).join('')}</span>
    </Fragment>
  );
}

/**
 * Content prose is authored with a sliver of Markdown, bold, italic and code,
 * because writing JSX inside content files makes them unreadable. Rather than
 * setting innerHTML, this turns the markers into real elements, so nothing in a
 * content string can ever inject markup.
 */
export function inline(text: string): ReactNode {
  const zh = HAN.test(text);
  const parts = text.split(PATTERN).filter((part) => part !== '');
  const last = parts.length - 1;

  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i}>{part.slice(1, -1)}</code>;
    }
    if (!zh) return <Fragment key={i}>{part}</Fragment>;
    const joined = joinUnits(part);
    return i === last ? withTail(joined, String(i)) : <Fragment key={i}>{joined}</Fragment>;
  });
}

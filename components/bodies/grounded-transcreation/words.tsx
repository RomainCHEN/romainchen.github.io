import { Fragment, cloneElement, isValidElement, type ReactNode } from 'react';

const HAN = /[㐀-鿿]/;
const segmenter = new Intl.Segmenter('zh', { granularity: 'word' });

/**
 * Chinese wraps between any two characters, so a word can end one line and
 * start the next. This sets each word in a span that does not wrap, which
 * leaves the browser to break between words. Text without Han characters is
 * returned as it is, and so is everything that is not text.
 *
 * It runs where the page is rendered, in Body and the other server
 * components, so the words a browser hydrates are the ones the server
 * segmented.
 */
export function words(node: ReactNode): ReactNode {
  if (typeof node === 'string') return HAN.test(node) ? inWords(node) : node;
  if (Array.isArray(node)) {
    return node.map((child, i) => <Fragment key={i}>{words(child)}</Fragment>);
  }
  if (isValidElement<{ children?: ReactNode }>(node) && node.props.children !== undefined) {
    return cloneElement(node, undefined, words(node.props.children));
  }
  return node;
}

function inWords(text: string): ReactNode {
  return [...segmenter.segment(text)].map((part, i) =>
    part.isWordLike && HAN.test(part.segment) ? (
      <span key={i} className="gt-word">
        {part.segment}
      </span>
    ) : (
      <Fragment key={i}>{part.segment}</Fragment>
    ),
  );
}

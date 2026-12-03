'use client';

import { MarkLayer, type MarkSpec } from './MarkLayer';

const MARKS: MarkSpec[] = [
  { kind: 'strike', on: 'wrong', delay: 380 },
  { kind: 'correction', on: 'right', delay: 900 },
];

/**
 * A 404 heading, corrected in red pen.
 *
 * The visible heading reads as a draft with a teacher's correction on it: the
 * wrong words are struck through, and the right ones are written in above them
 * and underlined. A screen reader hears only the correct title: the draft and
 * its correction are aria-hidden, and the title itself is visually hidden text
 * inside the element, which works for a heading and a paragraph alike.
 */
export function NotFoundMark({
  title,
  lead,
  draft,
  fix,
  lang,
  /** The page has one h1; a second-language counterpart is a paragraph. */
  as: Tag = 'h1',
  className = '',
}: {
  title: string;
  lead: string;
  draft: string;
  fix: string;
  lang: 'en' | 'zh-Hans';
  as?: 'h1' | 'p';
  className?: string;
}) {
  const zh = lang === 'zh-Hans';
  return (
    <div className="relative" lang={lang}>
      <Tag className={`${zh ? 'font-han' : 'font-display font-light'} leading-[1.5] text-ink ${className}`}>
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">
          {lead}
          {zh ? '' : ' '}
          <span className="relative inline-block">
            <span
              data-word="right"
              className={`nf-fix absolute bottom-[88%] left-0 whitespace-nowrap text-[0.52em] text-mark-red ${
                zh ? 'font-han' : 'font-display italic'
              }`}
            >
              {fix}
            </span>
            <span data-word="wrong">{draft}</span>
          </span>
        </span>
      </Tag>
      <MarkLayer marks={MARKS} />
    </div>
  );
}

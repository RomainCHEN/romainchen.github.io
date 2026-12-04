'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { SHEET, TABLE } from '@/components/worlds/transcreation/data';
import { inline } from '@/lib/inline';
import type { Locale } from '@/content/types';
import { STRINGS } from './strings';

/** One row of the corpus sheet, in sheet pixels, titles read off that row. */
export interface ScanRow {
  n: number;
  year: string;
  source: string;
  released: string;
  deepseek: string;
  gemini: string;
  top: number;
  bottom: number;
}

/** The table on the sheet, header included. */
const VIEW = {
  x: TABLE.left,
  y: TABLE.top,
  w: TABLE.right - TABLE.left,
  h: TABLE.bottom - TABLE.top,
};

/**
 * The corpus sheet with a scan line driven by scroll.
 *
 * The line travels from the first row to the last as the track scrolls, and
 * the card shows the row the line is crossing. Scrolling back up moves the
 * line back up, so the reading reverses.
 */
export function Scan({ rows, locale, lede }: { rows: ScanRow[]; locale: Locale; lede: string[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = node.getBoundingClientRect();
      const start = window.innerHeight * 0.78;
      const end = window.innerHeight * 0.22;
      const total = box.height - (start - end);
      setAt(Math.min(1, Math.max(0, (start - box.top) / total)));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', onScroll);
    return () => {
      document.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const first = rows[0].top;
  const span = rows[rows.length - 1].bottom - first;
  const y = first + at * span;
  const row = rows.find((r) => y < r.bottom) ?? rows[rows.length - 1];

  return (
    <div className="tb-scan" ref={track}>
      <div className="tb-prose tb-scan-head">
        {lede.map((paragraph, i) => (
          <p key={i}>{inline(paragraph)}</p>
        ))}
      </div>
      <div className="tb-scan-sticky">
        <figure className="tb-plate tb-sheet" aria-hidden="true">
          <div style={{ aspectRatio: `${VIEW.w} / ${VIEW.h}`, position: 'relative' }}>
            <Image
              src={SHEET.src}
              alt=""
              width={SHEET.w}
              height={SHEET.h}
              sizes="(min-width: 1024px) 46vw, 100vw"
              style={{
                width: `${(SHEET.w / VIEW.w) * 100}%`,
                left: `${(-VIEW.x / VIEW.w) * 100}%`,
                top: `${(-VIEW.y / VIEW.h) * 100}%`,
              }}
            />
            <span className="tb-scanline" style={{ top: `${((y - VIEW.y) / VIEW.h) * 100}%` }} />
          </div>
        </figure>

        <div className="tb-card" aria-live="polite">
          <p className="tb-card-head">
            <span className="tb-card-n">
              {locale === 'zh'
                ? `${STRINGS.row.zh} ${row.n} ${STRINGS.rowSuffix.zh}`
                : `${STRINGS.row.en} ${row.n}`}
            </span>
            <span lang="zh-Hans" className="tb-card-source">
              {row.source}
            </span>
            <span className="tb-card-year">{row.year}</span>
          </p>
          <dl>
            {(
              [
                [STRINGS.official, row.released],
                [STRINGS.deepseek, row.deepseek],
                [STRINGS.gemini, row.gemini],
              ] as const
            ).map(([label, text]) => (
              <div key={label.en} className="tb-card-row">
                <dt>{label[locale]}</dt>
                <dd lang="en">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Stage, playing, useSteps } from '@/components/Stage';
import type { Locale, Project } from '@/content/types';
import {
  COPY,
  FEATURED,
  ROWS,
  SCAN,
  SHEET,
  TABLE,
  WHOLE,
  pushedIn,
  rowAt,
  rowBottom,
  rowName,
  rowTop,
  scanView,
  viewHeight,
  type Row,
  type View,
} from './data';
import './transcreation.css';

/**
 * The corpus study's stage: its real corpus sheet.
 *
 * In the chapter it plays once: the view starts on the whole table, pushes
 * in on row 7 like a loupe, rules it in gold, and the row's three renderings
 * come up on a card one after another: the official release title, DeepSeek
 * R1 and Gemini 2.5 Pro.
 *
 * In the case head the page's scroll drives it. The view pushes in from the
 * whole table, then a gold line runs down the sheet row by row, the row
 * under it ruled, and the card on the right shows that row's three
 * renderings. Scrolling back runs the line back up. With motion reduced it
 * is the chapter's finished state.
 *
 * Only one image is ever rendered, the sheet, and the sheet keeps the
 * table's ratio, so the frame never changes height.
 */
const DELAYS = [700, 1300, 520, 460, 460] as const;

/** Share of the scroll spent pushing in before the line starts down. */
const PUSH = 0.14;
/** Where the line sits in the frame, as a share of its height. */
const LINE_AT = 0.22;

function transformOf(view: View): string {
  const s = WHOLE.w / view.w;
  return `scale(${s}) translate(${(-view.x / SHEET.w) * 100}%, ${(-view.y / SHEET.h) * 100}%)`;
}

function mix(a: View, b: View, t: number): View {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, w: a.w + (b.w - a.w) * t };
}

export function TranscreationStage({
  locale,
  operable = false,
}: {
  /** Passed by ChapterStage and CaseStage like every world's stage; the sheet needs nothing from it. */
  project: Project;
  locale: Locale;
  operable?: boolean;
}) {
  return (
    <Stage label={(operable ? COPY.group : COPY.label)[locale]} operable={operable}>
      {({ run, still }) =>
        operable ? <Scan locale={locale} still={still} /> : <Played locale={locale} run={run} still={still} />
      }
    </Stage>
  );
}

/** The chapter: one timed push-in on row 7. */
function Played({ locale, run, still }: { locale: Locale; run: number; still: boolean }) {
  const step = useSteps(run, still, DELAYS);
  const row = FEATURED;
  const view = step >= 1 ? pushedIn((rowTop(row) + rowBottom(row)) / 2, LINE_AT) : WHOLE;
  return (
    <div className="tc-stage" {...playing(step, DELAYS)}>
      <div className="stage-layer tc-layer" style={{ '--ry': '-6deg', '--rx': '3deg' } as React.CSSProperties}>
        <Sheet locale={locale} view={view} step={step} band={step >= 2 ? row : null} line={null} glide />
        <Card locale={locale} row={row} shown={step - 2} />
      </div>
    </div>
  );
}

/** The case head: the page's scroll pushes in, then runs the line down the rows. */
function Scan({ locale, still }: { locale: Locale; still: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState<number | null>(null);

  useEffect(() => {
    const node = track.current;
    if (!node || still) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = node.getBoundingClientRect();
      const span = box.height - window.innerHeight;
      setProgress(span > 0 ? Math.min(1, Math.max(0, -box.top / span)) : 1);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [still]);

  // Before the first measure, and with motion reduced: row 7, finished.
  const scanning = progress !== null && !still;
  let view: View;
  let row: Row;
  let line: number | null = null;
  if (!scanning) {
    row = FEATURED;
    view = pushedIn((rowTop(row) + rowBottom(row)) / 2, LINE_AT);
  } else if (progress < PUSH) {
    // Push in from the whole table to the head of row 1.
    row = ROWS[0];
    view = mix(WHOLE, scanView(SCAN.from, LINE_AT), progress / PUSH);
  } else {
    // The line crosses the table; the frame holds it at LINE_AT and the
    // sheet runs under it, so the card is always the row under the line.
    const along = (progress - PUSH) / (1 - PUSH);
    line = SCAN.from + along * (SCAN.to - SCAN.from);
    row = rowAt(line);
    view = scanView(line, LINE_AT);
  }

  return (
    <div ref={track} className="tc-track">
      <div className="tc-stage tc-pinned" data-operable="true">
        <div className="stage-layer tc-layer">
          <Sheet
            locale={locale}
            view={view}
            step={DELAYS.length}
            band={row}
            line={line}
            hint={COPY.scroll[locale]}
          />
          <Card locale={locale} row={row} shown={3} live />
        </div>
      </div>
    </div>
  );
}

function Sheet({
  locale,
  view,
  step,
  band,
  line,
  glide = false,
  hint,
}: {
  locale: Locale;
  view: View;
  step: number;
  /** The row ruled in gold, if any. */
  band: Row | null;
  /** The scan line's height on the sheet, in image pixels, if it is running. */
  line: number | null;
  /** Ease between views (the chapter's timed run); the scan follows the scroll. */
  glide?: boolean;
  hint?: string;
}) {
  const height = viewHeight(view);
  // The ruled span stops at the view's right edge, where the scan is
  // narrower than the table.
  const right = Math.min(TABLE.released, view.x + view.w);
  const across = {
    left: `${((TABLE.source - view.x) / view.w) * 100}%`,
    width: `${((right - TABLE.source) / view.w) * 100}%`,
  };
  return (
    <figure className="tc-frame" data-depth style={{ '--depth': 6 } as React.CSSProperties} aria-hidden="true">
      <figcaption className="tc-tab">
        <span>{COPY.sheet[locale]}</span>
        {hint ? <span className="tc-hint">{hint}</span> : null}
      </figcaption>
      <div
        className="tc-sheet"
        data-step={step}
        data-glide={glide ? 'true' : 'false'}
        style={
          {
            '--view': transformOf(view),
            '--whole': transformOf(WHOLE),
            aspectRatio: `${WHOLE.w} / ${viewHeight(WHOLE)}`,
          } as React.CSSProperties
        }
      >
        <Image
          src={SHEET.src}
          alt=""
          width={SHEET.w}
          height={SHEET.h}
          sizes="(min-width: 1024px) 60vw, 100vw"
          style={{ width: `${(SHEET.w / WHOLE.w) * 100}%` }}
        />
        {band ? (
          <span
            className="tc-band"
            data-on={step >= 2 ? 'true' : 'false'}
            style={{
              ...across,
              top: `${((rowTop(band) - view.y) / height) * 100}%`,
              height: `${((rowBottom(band) - rowTop(band)) / height) * 100}%`,
            }}
          />
        ) : null}
        {line !== null ? (
          <span className="tc-line" style={{ ...across, top: `${((line - view.y) / height) * 100}%` }} />
        ) : null}
      </div>
    </figure>
  );
}

function Card({ locale, row, shown, live = false }: { locale: Locale; row: Row; shown: number; live?: boolean }) {
  return (
    <div
      className="tc-card"
      data-depth
      style={{ '--depth': 14 } as React.CSSProperties}
      aria-live={live ? 'polite' : undefined}
    >
      <div key={row.n} className="tc-card-pane" aria-hidden={live ? undefined : true}>
        <p className="tc-row">
          <span className="tc-row-n">{rowName(row, locale)}</span>
          <span lang="zh-Hans" className="tc-row-source">
            {row.source}
          </span>
          <span className="tc-row-year">{row.year}</span>
        </p>
        <dl className="tc-renderings">
          {(
            [
              ['official', row.released],
              ['deepseek', row.deepseek],
              ['gemini', row.gemini],
            ] as const
          ).map(([who, text], i) => (
            <div key={who} className="tc-rendering" data-who={who} data-on={shown >= i ? 'true' : 'false'}>
              <dt>{COPY[who][locale]}</dt>
              <dd lang="en">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

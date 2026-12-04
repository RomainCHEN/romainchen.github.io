'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Stage, playing, useSteps } from '@/components/Stage';
import type { Locale, Project } from '@/content/types';
import { COPY, CROP, ROWS, ladder, rowName, type Row } from './data';
import { Ladder } from './Ladder';
import './transcreation.css';

/**
 * The corpus study's stage: its real corpus sheet.
 *
 * Still, it is a crop of the sheet's page 1 at the sheet's own pixels, the
 * header over two rows, with the first row ruled and its three renderings set
 * beside it on a card: the official release title, DeepSeek R1 and Gemini 2.5
 * Pro. On a run the crop settles in, the row is ruled, and the three
 * renderings come up one after another.
 *
 * Operable (the case-study head), the reader picks the row, and under it the
 * four schema operations stand as a ladder of cognitive load, each step a
 * case from the study.
 */
const DELAYS = [700, 700, 520, 460, 460] as const;

export function TranscreationStage({
  project,
  locale,
  operable = false,
}: {
  project: Project;
  locale: Locale;
  operable?: boolean;
}) {
  return (
    <Stage label={(operable ? COPY.group : COPY.label)[locale]} operable={operable}>
      {({ run, still }) => <Sheet project={project} locale={locale} run={run} still={still} operable={operable} />}
    </Stage>
  );
}

function Sheet({
  project,
  locale,
  run,
  still,
  operable,
}: {
  project: Project;
  locale: Locale;
  run: number;
  still: boolean;
  operable: boolean;
}) {
  const step = useSteps(run, still, DELAYS);
  const [picked, setPicked] = useState<number | null>(null);
  const row: Row = ROWS[picked ?? 0];
  const shown = picked === null ? step - 2 : 3;
  const hidden = operable ? undefined : true;

  const band = {
    top: `${(CROP.rowTop / CROP.h) * 100}%`,
    height: `${((CROP.rowBottom - CROP.rowTop) / CROP.h) * 100}%`,
  };

  return (
    <div className="tc-stage" data-operable={operable ? 'true' : 'false'} {...playing(step, DELAYS)}>
      <div
        className="stage-layer tc-layer"
        style={(operable ? {} : { '--ry': '-6deg', '--rx': '3deg' }) as React.CSSProperties}
      >
        <figure className="tc-frame" data-depth style={{ '--depth': 6 } as React.CSSProperties} aria-hidden="true">
          <figcaption className="tc-tab">{COPY.sheet[locale]}</figcaption>
          {/* One crop at a time: a new row replaces the crop by its key, and
              the sheet keeps the crop's ratio so its height never moves. */}
          <div
            className="tc-sheet"
            data-step={step}
            style={{ aspectRatio: `${CROP.w} / ${CROP.h}` }}
          >
            <Image key={`crop-${row.n}`} src={row.crop} alt="" width={CROP.w} height={CROP.h} sizes="(min-width: 1024px) 60vw, 100vw" />
            <span key={`band-${row.n}`} className="tc-band" data-on={step >= 2 ? 'true' : 'false'} style={band} />
          </div>
        </figure>

        <div className="tc-card" data-depth style={{ '--depth': 14 } as React.CSSProperties}>
          <div key={row.n} className="tc-card-pane" aria-hidden={hidden}>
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

          {operable ? (
            <div className="tc-picks" role="group" aria-label={COPY.chooseRow[locale]}>
              {ROWS.map((r, i) => (
                <button key={r.n} type="button" aria-pressed={row.n === r.n} onClick={() => setPicked(i)}>
                  <span lang="zh-Hans">{r.source}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {operable ? <Ladder cases={ladder(project)} locale={locale} /> : null}
    </div>
  );
}

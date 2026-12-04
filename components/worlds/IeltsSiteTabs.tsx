'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { IeltsCoverage } from './IeltsCoverage';
import { IeltsSession } from './IeltsSession';
import { UI } from '@/content/site';
import { IE_BANK, IE_SITE_PAGES, IE_SITE_SIZE } from '@/lib/worlds/ielts';
import { IE_SESSION_UI } from '@/lib/worlds/ielts-session';
import type { Locale } from '@/content/types';
import './ielts.css';

const TABS = [{ key: 'session', label: IE_SESSION_UI.tab }, ...IE_SITE_PAGES];

/**
 * IELTS Coach in use: the first tab replays a recorded session with the
 * agent; the others are the study site it generated for the demo learner, in
 * a browser frame with one tab per page. Three of those are screenshots of
 * the generated pages; the coverage review is rebuilt from the season's bank,
 * so each topic can be named on hover or focus.
 *
 * Tabs follow the WAI-ARIA tabs pattern: one tab stop, arrow keys move and
 * select. A screenshot keeps its width on a narrow screen and scrolls sideways
 * in its own region, so its type stays readable.
 */
export function IeltsSiteTabs({ locale }: { locale: Locale }) {
  const [at, setAt] = useState<string>('session');
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const page = IE_SITE_PAGES.find((p) => p.key === at);

  const select = (i: number) => {
    const n = (i + TABS.length) % TABS.length;
    setAt(TABS[n].key);
    tabs.current[n]?.focus();
  };

  return (
    <div className="ie-site">
      <div className="ie-site-tabs" role="tablist" aria-label={UI.ieSitePages[locale]}>
        {TABS.map((p, i) => (
          <button
            key={p.key}
            ref={(n) => {
              tabs.current[i] = n;
            }}
            type="button"
            role="tab"
            id={`ie-tab-${p.key}`}
            aria-selected={p.key === at}
            aria-controls="ie-site-panel"
            tabIndex={p.key === at ? 0 : -1}
            className="ie-site-tab"
            onClick={() => setAt(p.key)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') select(i + 1);
              else if (e.key === 'ArrowLeft') select(i - 1);
              else if (e.key === 'Home') select(0);
              else if (e.key === 'End') select(TABS.length - 1);
              else return;
              e.preventDefault();
            }}
          >
            {p.label[locale]}
          </button>
        ))}
      </div>
      {page ? (
        <div className="ie-site-frame frame-browser">
          <div className="frame-chrome" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{page.title}</span>
          </div>
          <div id="ie-site-panel" role="tabpanel" aria-labelledby={`ie-tab-${page.key}`} className="ie-site-panel">
            {page.key === 'review' ? (
              <div className="ie-review">
                <div className="ie-review-hero">
                  <p className="ie-review-t">备考复盘</p>
                  <p className="ie-review-s">{IE_BANK.season} 题库覆盖情况 · 未准备的话题 · 全部亮点表达</p>
                </div>
                <div className="ie-review-body">
                  <IeltsCoverage lit={3} operable locale={locale} />
                </div>
              </div>
            ) : (
              <div
                className="ie-site-shot"
                tabIndex={0}
                role="region"
                aria-label={`${page.title}. ${UI.ieShot[locale]}`}
              >
                <Image
                  src={page.src}
                  alt=""
                  width={IE_SITE_SIZE.w}
                  height={IE_SITE_SIZE.h}
                  sizes="(min-width: 1100px) 1088px, 760px"
                  className="ie-site-img"
                />
              </div>
            )}
          </div>
        </div>
      ) : (
        <div id="ie-site-panel" role="tabpanel" aria-labelledby="ie-tab-session">
          <IeltsSession locale={locale} />
        </div>
      )}
      <p className="ie-site-note">{UI.ieFictionNote[locale]}</p>
    </div>
  );
}

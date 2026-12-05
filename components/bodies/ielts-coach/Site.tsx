'use client';

import { useState } from 'react';
import { Device } from '@/components/Device';
import { IE_SITE_PAGES } from '@/lib/worlds/ielts';
import type { Locale } from '@/content/types';
import { S } from './strings';

/**
 * File sizes on disk, in source pixels. The phone shot is 402 wide at 2x. The
 * tablet card is the row of stat tiles cut from the 2360 x 1640 tablet shot
 * (site-tablet-<page>.webp) at these boxes, shown at half its pixels:
 *
 *   index   x 554  y 402  1252 x 214
 *   sprint  x 210  y 378  1940 x 374
 *   review  x 194  y 352  1972 x 214
 *   task2   x 210  y 358  1940 x 374
 */
const SHOTS: Record<string, { phone: [number, number]; tablet: [number, number] }> = {
  index: { phone: [804, 2418], tablet: [1252, 214] },
  sprint: { phone: [804, 4800], tablet: [1940, 374] },
  review: { phone: [804, 4800], tablet: [1972, 214] },
  task2: { phone: [804, 4800], tablet: [1940, 374] },
};

/**
 * The study site the season compiles into: a page's stat tiles as the tablet
 * lays them out, beside the same page on a phone. The tabs are the site's own
 * pages; the phone screen scrolls through its page the way the reader will in
 * the last week before the exam.
 */
function PhonePage({ shown, locale }: { shown: (typeof IE_SITE_PAGES)[number]; locale: Locale }) {
  return (
    <div className="ie-phone-scroll" tabIndex={0} role="region" aria-label={`${shown.title}. ${S.phoneScroll[locale]}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/work/ielts-coach/site-phone-${shown.key}.webp`}
        alt={`${shown.title} — ${S.phoneAlt[locale]}`}
        width={SHOTS[shown.key].phone[0]}
        height={SHOTS[shown.key].phone[1]}
      />
    </div>
  );
}

export function Site({ locale }: { locale: Locale }) {
  const [page, setPage] = useState<string>(IE_SITE_PAGES[0].key);
  const shown = IE_SITE_PAGES.find((p) => p.key === page);
  if (!shown) throw new Error(`IELTS site: unknown page "${page}"`);

  return (
    <div className="ie-site">
      <div className="ie-site-bar">
        <div className="ie-tabs" role="group" aria-label={S.sitePages[locale]}>
          {IE_SITE_PAGES.map((p) => (
            <button
              key={p.key}
              type="button"
              className="cb-pill ie-tab"
              data-quiet={p.key === page ? undefined : 'true'}
              aria-pressed={p.key === page}
              onClick={() => setPage(p.key)}
            >
              {p.label[locale]}
            </button>
          ))}
        </div>
      </div>

      <div className="cb-card ie-devices">
        <figure className="ie-tablet" style={{ '--shot-w': SHOTS[shown.key].tablet[0] } as React.CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/work/ielts-coach/site-tablet-${shown.key}-card.webp`}
            alt={`${shown.title} — ${S.tabletAlt[locale]}`}
            width={SHOTS[shown.key].tablet[0]}
            height={SHOTS[shown.key].tablet[1]}
          />
          <figcaption className="cb-small">
            {shown.label[locale]} · {S.tablet[locale]}
          </figcaption>
        </figure>

        <figure className="ie-phone-site">
          <Device kind="iphone" width={252} tone="light">
            <PhonePage shown={shown} locale={locale} />
          </Device>
          <figcaption className="cb-small">
            {shown.label[locale]} · {S.phone[locale]}
          </figcaption>
        </figure>
      </div>

      <p className="cb-small ie-site-note">{S.siteLive[locale]}</p>
    </div>
  );
}

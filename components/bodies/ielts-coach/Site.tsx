'use client';

import { useState } from 'react';
import { Device } from '@/components/Device';
import { IE_SITE_PAGES } from '@/lib/worlds/ielts';
import type { Locale } from '@/content/types';
import { S } from './strings';

/** File sizes on disk, in source pixels: the phone shot is 402 wide at 2x, the tablet shot one 1180 × 820 viewport. */
const SHOTS: Record<string, { phone: [number, number]; tablet: [number, number] }> = {
  index: { phone: [804, 2418], tablet: [2360, 1640] },
  sprint: { phone: [804, 4800], tablet: [2360, 1640] },
  review: { phone: [804, 4800], tablet: [2360, 1640] },
  task2: { phone: [804, 4800], tablet: [2360, 1640] },
};

/**
 * The study site the season compiles into: the same page on a tablet and a
 * phone, so the two layouts sit side by side. The tabs are the site's own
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
        <span className="ie-site-label">{S.sitePages[locale]}</span>
        <div className="ie-tabs" role="group" aria-label={S.sitePages[locale]}>
          {IE_SITE_PAGES.map((p) => (
            <button
              key={p.key}
              type="button"
              className="ie-tab"
              aria-pressed={p.key === page}
              onClick={() => setPage(p.key)}
            >
              {p.label[locale]}
            </button>
          ))}
        </div>
      </div>

      <div className="ie-devices">
        <figure className="ie-tablet">
          <div className="ie-tablet-frame">
            <div className="ie-tablet-screen">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/work/ielts-coach/site-tablet-${shown.key}.webp`}
                alt={`${shown.title} — ${S.tabletAlt[locale]}`}
                width={SHOTS[shown.key].tablet[0]}
                height={SHOTS[shown.key].tablet[1]}
              />
            </div>
          </div>
          <figcaption>{shown.title}</figcaption>
        </figure>

        <figure className="ie-phone-site">
          <Device kind="iphone" width={200} tone="light" className="ie-phone-wide">
            <PhonePage shown={shown} locale={locale} />
          </Device>
          <Device kind="iphone" width={252} tone="light" className="ie-phone-narrow">
            <PhonePage shown={shown} locale={locale} />
          </Device>
          <figcaption>{S.phoneAlt[locale]}</figcaption>
        </figure>
      </div>

      <p className="ie-site-note">{S.siteLive[locale]}</p>
    </div>
  );
}

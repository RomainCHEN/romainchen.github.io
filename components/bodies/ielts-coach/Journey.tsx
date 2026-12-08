'use client';

import { useEffect, useRef, useState } from 'react';
import { Device } from '@/components/Device';
import { IE_SESSION_MOMENTS } from '@/lib/worlds/ielts-session';
import type { Locale } from '@/content/types';
import { MOMENTS, clock } from './data';
import { Screen } from './Screen';
import { S } from './strings';

const PHONE = 286;

/**
 * The season as four moments. A path runs left to right across four nodes;
 * scrolling the cards beside it lights the node the reader has reached and
 * swaps the phone to that moment's recorded screen. Below 1024 the phone sits
 * inside each card, since a fixed picture on a narrow screen is just a picture.
 */
export function Journey({ locale }: { locale: Locale }) {
  const [at, setAt] = useState(0);
  const atRef = useRef(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const cards = list.current?.querySelectorAll<HTMLElement>('[data-step]');
    if (!cards?.length) return;
    const seen = new Map<Element, number>();
    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) seen.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
        let best = atRef.current;
        let ratio = 0;
        for (const [el, r] of seen) {
          if (r > ratio) {
            ratio = r;
            best = Number((el as HTMLElement).dataset.step);
          }
        }
        if (best !== atRef.current) {
          atRef.current = best;
          setAt(best);
        }
      },
      { rootMargin: '-30% 0px -30% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    cards.forEach((card) => watch.observe(card));
    return () => watch.disconnect();
  }, []);

  return (
    <section className="cb-band" data-tone="tint">
      <div className="canvas field">
        <div className="col-wide ie-in">
          <h2 className="cb-h2 ie-journey-h">
            {S.journey.en} · <span lang="zh">{S.journey.zh}</span>
          </h2>
          <div className="ie-journey" style={{ '--phone': `${PHONE}px` } as React.CSSProperties}>
            <div className="ie-stage">
              <ol className="ie-path" aria-label={S.steps[locale]}>
                {IE_SESSION_MOMENTS.map((moment, i) => (
                  <li key={moment.key} data-on={i <= at} title={moment.label[locale]}>
                    <span className="ie-node" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="ie-node-name">{moment.label[locale]}</span>
                  </li>
                ))}
                <span className="ie-path-fill" style={{ '--at': at } as React.CSSProperties} aria-hidden="true" />
              </ol>

              <div className="ie-phone">
                <Device kind="iphone" width={PHONE} tone={at === 1 ? 'light' : 'dark'}>
                  <div className="ie-screen">
                    <Screen index={at} locale={locale} where={S.stage[locale]} />
                  </div>
                </Device>
              </div>
            </div>

            <ol className="ie-steps" ref={list} aria-label={S.steps[locale]}>
              {MOMENTS.map((moment, i) => (
                <li className="cb-card" key={moment.key} data-step={i} data-on={i === at}>
                  <p className="ie-step-line">
                    {/* The card being read has a filled pill and the others an outlined one. */}
                    <span className="cb-pill" data-quiet={i === at ? undefined : 'true'}>
                      {i + 1} / 4
                    </span>
                    <span className="cb-pill" data-quiet="true">
                      <code>{moment.files}</code>
                    </span>
                    <span className="cb-small ie-step-time">
                      {clock(moment.seconds)} · {moment.tools} {moment.tools === 1 ? S.toolOne[locale] : S.tools[locale]}
                    </span>
                  </p>
                  <p className="ie-step-name">{IE_SESSION_MOMENTS[i].label[locale]}</p>
                  <p className="cb-small ie-step-did">{S.did[moment.key][locale]}</p>

                  <div className="ie-step-screen">
                    <Device kind="iphone" width={252} tone={i === 1 ? 'light' : 'dark'}>
                      <div className="ie-screen">
                        <Screen index={i} locale={locale} where={`${S.steps[locale]} ${i + 1}`} />
                      </div>
                    </Device>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

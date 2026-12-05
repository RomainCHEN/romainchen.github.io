'use client';

import { useEffect, useRef, useState } from 'react';
import { inline } from '@/lib/inline';
import type { L, Locale } from '@/content/types';
import { COPY, TITLES } from '@/components/worlds/grounded-transcreation/data';
import { STRINGS } from './strings';

const FILM = TITLES[0];

/**
 * The gravity well: a pinned stage beside four step cards. As each card
 * reaches the middle of the screen the title moves: it sits above the well,
 * falls to DeepL's literal rendering, the self-check fires, and it climbs out
 * to the release title. On narrow screens, and for readers who ask for less
 * motion, the stage shows the last state and the cards read as a list.
 */
export function Well({
  id,
  intro,
  check,
  locale,
}: {
  id: string | null;
  intro: string[];
  check: L[];
  locale: Locale;
}) {
  const [step, setStep] = useState(3);
  const cards = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const still =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(min-width: 1024px)').matches;
    if (still) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setStep(Number((entry.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    for (const card of cards.current) if (card) observer.observe(card);
    // The page opens with the title still above the well.
    const top = cards.current[0]?.getBoundingClientRect().top ?? 0;
    if (top > window.innerHeight * 0.5) setStep(0);
    return () => observer.disconnect();
  }, []);

  const steps = [
    { label: FILM.source, body: intro.map((p) => inline(p)) },
    { label: STRINGS.well.literal[locale], body: [<em key="t">{FILM.literal}</em>] },
    { label: inline(check[0][locale]), body: [inline(check[1][locale])] },
    { label: COPY.released[locale], body: [<em key="t">{FILM.released}</em>] },
  ];

  return (
    <section className="gt-band gt-well" id={id ?? undefined}>
      <div className="canvas field">
        <div className="gt-well-pin">
          <Stage step={step} locale={locale} />
        </div>
        <ol className="gt-well-steps">
          {steps.map((s, i) => (
            <li
              key={i}
              ref={(el) => {
                cards.current[i] = el;
              }}
              data-step={i}
              data-on={i === step}
              className="gt-well-step"
            >
              <p className="gt-well-label">{s.label}</p>
              {s.body.map((b, j) => (
                <p key={j} className="gt-well-text">
                  {b}
                </p>
              ))}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The well itself: rings narrowing to the literal default at the bottom. */
function Stage({ step, locale }: { step: number; locale: Locale }) {
  return (
    <figure className="gt-well-stage" data-step={step} role="img" aria-label={STRINGS.well.aria[locale]}>
      <p className="gt-stage-source" lang="zh">
        {FILM.source}
      </p>
      <svg className="gt-stage-rings" viewBox="0 0 600 340" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <ellipse
            key={r}
            cx="300"
            cy={90 + r * 38}
            rx={280 - r * 46}
            ry={52 - r * 7}
            className="gt-ring"
            style={{ '--r': r } as React.CSSProperties}
          />
        ))}
        <g className="gt-mark-g">
          <circle className="gt-mark-halo" cx="300" cy="280" r="22" />
          <circle className="gt-mark" cx="300" cy="280" r="9" />
        </g>
      </svg>
      <p className="gt-stage-literal">{FILM.literal}</p>
      <p className="gt-stage-released">{FILM.released}</p>
    </figure>
  );
}

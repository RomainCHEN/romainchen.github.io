'use client';

import { useId, useState } from 'react';
import { Disclosure } from './Disclosure';

export interface Passage {
  heading: string;
  /** The passage's first paragraph, already rendered. */
  quote: React.ReactNode;
  rest: React.ReactNode[];
}

/**
 * The body passages as tabs: one quote line at display size, the rest behind
 * "Read more". Every panel sits in the same grid cell, so the block keeps the
 * height of the longest quote and switching cross-fades in place instead of
 * moving the page.
 */
export function PassageTabs({
  passages,
  label,
  more,
  less,
}: {
  passages: Passage[];
  label: string;
  more: string;
  less: string;
}) {
  const [active, setActive] = useState(0);
  const id = useId();

  function onKey(e: React.KeyboardEvent) {
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (active + 1) % passages.length;
    else if (e.key === 'ArrowLeft') next = (active + passages.length - 1) % passages.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = passages.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <div className="about-tabs">
      <div role="tablist" aria-label={label} className="about-tablist" onKeyDown={onKey}>
        {passages.map((p, i) => (
          <button
            key={p.heading}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            className="about-tab"
            onClick={() => setActive(i)}
          >
            <span className="about-tab-n font-mono tnum" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>{p.heading}</span>
          </button>
        ))}
      </div>
      <div className="about-panels">
        {passages.map((p, i) => (
          <div
            key={p.heading}
            id={`${id}-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${i}`}
            className="about-panel"
            data-active={String(i === active)}
            inert={i !== active}
          >
            <h3 className="sr-only">{p.heading}</h3>
            <p className="about-quote">{p.quote}</p>
            {p.rest.length > 0 ? (
              <Disclosure more={more} less={less} className="mt-6">
                <div className="about-cols prose-body pb-8">
                  {p.rest.map((paragraph, j) => (
                    <p key={j}>{paragraph}</p>
                  ))}
                </div>
              </Disclosure>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import './grounded-figures.css';

/** A figure that sets `data-on` once it has come into view. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    // Without the observer the figure simply stands as built, already on.
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

/**
 * The memorisation probes as three rows of dots: one dot per title probed, a
 * filled dot for a title the model recalled. The recalled dots come in one
 * after another as the figure arrives, which is the recall being counted.
 */
export function RecallProbes({
  title,
  rows,
  recalled,
  missed,
}: {
  title: string;
  rows: { label: string; model: string; recalled: number; total: number }[];
  recalled: string;
  missed: string;
}) {
  const [ref, on] = useInView<HTMLElement>();
  return (
    <figure className="gt-fig" ref={ref} data-on={on ? 'true' : undefined}>
      <figcaption className="gt-fig-title">{title}</figcaption>
      <div className="gt-probes">
        {rows.map((row) => (
          <div className="gt-probe" key={row.label}>
            <div className="gt-probe-head">
              <span className="gt-probe-label">{row.label}</span>
              <span className="gt-probe-model">{row.model}</span>
            </div>
            <p className="gt-probe-count">
              <b>{row.recalled}</b>
              <span> / {row.total}</span>
            </p>
            <div className="gt-dots" role="img" aria-label={`${row.recalled} / ${row.total}`}>
              {Array.from({ length: row.total }, (_, i) => (
                <i
                  key={i}
                  className="gt-dot"
                  data-lit={i < row.recalled ? 'true' : undefined}
                  style={{ '--i': i } as CSSProperties}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="gt-legend">
        <span>
          <i className="gt-dot" data-lit="true" />
          {recalled}
        </span>
        <span>
          <i className="gt-dot" />
          {missed}
        </span>
      </p>
    </figure>
  );
}

/**
 * What the preliminary screening found: the two media it screened, as bars
 * against the larger, and the share of titles that share no content word
 * with their English title, as one cell per percent.
 */
export function CorpusLayers({
  title,
  bars,
  overlap,
  overlapLabel,
}: {
  title: string;
  bars: { label: string; value: number; text: string }[];
  overlap: number;
  overlapLabel: string;
}) {
  const [ref, on] = useInView<HTMLElement>();
  const max = Math.max(...bars.map((bar) => bar.value));
  return (
    <figure className="gt-fig" ref={ref} data-on={on ? 'true' : undefined}>
      <figcaption className="gt-fig-title">{title}</figcaption>
      <div className="gt-bars">
        {bars.map((bar) => (
          <div className="gt-bar" key={bar.label}>
            <span className="gt-bar-label">{bar.label}</span>
            <span className="gt-bar-track">
              <i style={{ '--w': `${(bar.value / max) * 100}%` } as CSSProperties} />
            </span>
            <span className="gt-bar-value">{bar.text}</span>
          </div>
        ))}
      </div>
      <div className="gt-overlap">
        <p className="gt-overlap-count">
          <b>{overlap}%</b>
          <span>{overlapLabel}</span>
        </p>
        <div className="gt-waffle" role="img" aria-label={`${overlap}%`}>
          {Array.from({ length: 100 }, (_, i) => (
            <i key={i} data-lit={i < overlap ? 'true' : undefined} style={{ '--i': i % 20 } as CSSProperties} />
          ))}
        </div>
      </div>
    </figure>
  );
}

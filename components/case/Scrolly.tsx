'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * A fixed plate beside steps that scroll past it (ref/estelle NOTES.md,
 * item 4). The step nearest the middle of the window is current: it is
 * marked aria-current="step", and every element in the plate carrying a
 * matching data-step is marked data-on, so the plate changes with it. Steps
 * are buttons too, so a reader can move through them by keyboard or click.
 * Below lg the plate sits above the steps and the steps are a plain list.
 */
export function Scrolly({
  plate,
  steps,
  label,
}: {
  plate: ReactNode;
  steps: { key: string; head: ReactNode; body: ReactNode }[];
  label: string;
}) {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const nodes = refs.current.filter(Boolean) as HTMLLIElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    root.current?.querySelectorAll<HTMLElement>('.scrolly-plate [data-step]').forEach((el) => {
      el.dataset.on = el.dataset.step === String(active) ? 'true' : 'false';
    });
  }, [active]);

  function go(i: number) {
    setActive(i);
    refs.current[i]?.scrollIntoView({
      block: 'center',
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }

  return (
    <div ref={root} className="scrolly" style={{ '--steps': steps.length } as React.CSSProperties}>
      <div className="scrolly-plate" data-active={active}>
        {plate}
      </div>
      <ol className="scrolly-steps" aria-label={label}>
        {steps.map((step, i) => (
          <li
            key={step.key}
            ref={(node) => {
              refs.current[i] = node;
            }}
            data-i={i}
            aria-current={i === active ? 'step' : undefined}
            className="scrolly-step w-panel"
          >
            <button type="button" className="scrolly-step-head" onClick={() => go(i)}>
              <span className="scrolly-n tnum" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>{step.head}</span>
            </button>
            {step.body ? <div className="scrolly-step-body">{step.body}</div> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Step } from './types';
import { StepFigure } from './views';

/** What a step shows: its own image in a window frame, or the device its `view` names. */
function StepPicture({ step }: { step: Step }) {
  if (!step.figure) return <StepFigure view={step.view} locale={step.locale} />;
  return (
    <div
      className="ec-window"
      style={step.figure.maxWidth ? { maxWidth: step.figure.maxWidth } : undefined}
    >
      <Image
        src={step.figure.src}
        alt={step.figure.alt}
        width={step.figure.w}
        height={step.figure.h}
        sizes="(min-width: 861px) calc((100vw - 8rem) * 0.6), 100vw"
      />
    </div>
  );
}

/**
 * One fixed figure and the steps that scroll past it. The step whose middle is
 * nearest the reading line is the current one, and the figure crossfades to
 * it. A narrow screen has no room for the fixed figure, so there every step
 * carries its own and nothing depends on the scroll position.
 */
export function Steps({ steps, label }: { steps: Step[]; label: string }) {
  const [current, setCurrent] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const nodes = refs.current.filter((node): node is HTMLLIElement => node !== null);
      if (nodes.length === 0) return;
      const line = window.innerHeight * 0.5;
      let best = 0;
      let distance = Infinity;
      nodes.forEach((node, i) => {
        const rect = node.getBoundingClientRect();
        const d = Math.abs(rect.top + rect.height / 2 - line);
        if (d < distance) {
          distance = d;
          best = i;
        }
      });
      setCurrent(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // The panel's own height, so the stylesheet can hold it on the reading line
  // without shifting it out of its column.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => el.style.setProperty('--stage-h', `${el.offsetHeight}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="ec-steps">
      <ol className="ec-steps-list" aria-label={label}>
        {steps.map((step, i) => (
          <li
            key={step.title}
            ref={(node) => {
              refs.current[i] = node;
            }}
            className="ec-step"
            data-hue={step.hue}
            data-on={i === current ? 'true' : 'false'}
          >
            <div className="ec-step-head">
              <span className="ec-step-num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="ec-step-tag">{step.tag}</span>
            </div>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            <div className="ec-step-figure pc-stage">
              <StepPicture step={step} />
            </div>
          </li>
        ))}
      </ol>
      <div className="ec-steps-stage pc-stage" aria-hidden="true" ref={stage}>
        <div className="ec-steps-stack">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="ec-steps-frame"
              data-on={i === current ? 'true' : 'false'}
              data-figure={step.figure ? 'true' : undefined}
            >
              <StepPicture step={step} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

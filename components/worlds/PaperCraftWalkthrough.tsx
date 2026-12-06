'use client';

import { useEffect, useRef, useState } from 'react';
import { PaperCraftLoopDevice, type LoopView } from './PaperCraftLoopDevice';
import { inline } from '@/lib/inline';
import type { L, Locale } from '@/content/types';
import './papercraft.css';
import './papercraft-walk.css';

type Step = {
  tag: L;
  tone: string;
  view: LoopView;
  title: L;
  body: L;
};

/**
 * The teacher loop, a step at a time: the steps scroll past one fixed device
 * that shows the same exercise at each step.
 *
 * On a wide screen the device is sticky beside the steps. The step whose
 * middle crosses the middle of the viewport is current (aria-current="step"),
 * and the device crossfades to it; the segments under the device move to a
 * step on click. On a narrow screen each step carries its own device under
 * its text, so nothing depends on the sticky one.
 *
 * The sticky device is a picture of the step already written beside it, so
 * it is hidden from assistive technology; the inline devices are what a
 * narrow screen and a screen reader read. With scripting off the first step
 * is current and every step is still on the page.
 */
export function PaperCraftWalkthrough({
  steps,
  locale,
  label,
}: {
  steps: Step[];
  locale: Locale;
  label: string;
}) {
  const [current, setCurrent] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const nodes = refs.current.filter((n): n is HTMLLIElement => n !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setCurrent(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const go = (i: number) => {
    const node = refs.current[i];
    if (!node) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    node.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'center' });
  };

  return (
    <div className="pc-walk" style={{ '--steps': steps.length } as React.CSSProperties}>
      <ol className="pc-walk-steps" aria-label={label}>
        {steps.map((step, i) => (
          <li
            key={step.view}
            ref={(node) => {
              refs.current[i] = node;
            }}
            data-index={i}
            data-tone={step.tone}
            aria-current={i === current ? 'step' : undefined}
            className="pc-walk-step"
          >
            <span className="pc-walk-dot" aria-hidden="true" />
            <span className="pc-walk-tag">{step.tag[locale]}</span>
            <h3 className="pc-walk-title">{step.title[locale]}</h3>
            <p className="pc-walk-body">{inline(step.body[locale])}</p>
            <div className="pc-walk-inline">
              <PaperCraftLoopDevice view={step.view} locale={locale} />
            </div>
          </li>
        ))}
      </ol>
      <div className="pc-walk-aside">
        <div className="pc-walk-sticky">
          <div className="pc-walk-stack" aria-hidden="true">
            {steps.map((step, i) => (
              <div key={step.view} className="pc-walk-frame" data-on={i === current ? 'true' : 'false'}>
                <PaperCraftLoopDevice view={step.view} locale={locale} />
              </div>
            ))}
          </div>
          <div className="pc-walk-progress">
            {steps.map((step, i) => (
              <button
                key={step.view}
                type="button"
                className="pc-walk-seg"
                data-on={i <= current ? 'true' : 'false'}
                aria-label={step.title[locale]}
                aria-current={i === current ? 'step' : undefined}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

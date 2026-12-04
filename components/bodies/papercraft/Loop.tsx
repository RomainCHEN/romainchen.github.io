'use client';

import { useEffect, useRef, useState } from 'react';
import { PaperCraftLoopDevice, type LoopView } from '@/components/worlds/PaperCraftLoopDevice';
import { inline } from '@/lib/inline';
import { STR } from './strings';
import type { L, Locale } from '@/content/types';

type Step = { tag: L; tone: string; view: LoopView; title: L; body: L };

/**
 * One PaperCraft window, fixed, while the six steps of the teacher loop scroll
 * past it. The window shows the same Part 4 item at each step. On a narrow
 * screen each step carries its own window, so the story does not depend on the
 * fixed one.
 */
export function Loop({ steps, locale, label }: { steps: Step[]; locale: Locale; label: string }) {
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
      { rootMargin: '-45% 0px -45% 0px' },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pcb-loop">
      <div className="pcb-loop-stage">
        <div className="pcb-loop-sticky">
          <div className="frame-browser" aria-hidden="true">
            <div className="frame-chrome">
              <i />
              <i />
              <i />
              <span>fyp.z-chen.dev</span>
            </div>
            <div className="pcb-loop-stack">
              {steps.map((step, i) => (
                <div key={step.view} className="pcb-loop-frame" data-on={i === current ? 'true' : 'false'}>
                  <PaperCraftLoopDevice view={step.view} />
                </div>
              ))}
            </div>
          </div>
          <p className="pcb-loop-count">
            {STR.stepOf[locale]} {current + 1} {STR.stepOfTail[locale]}
          </p>
        </div>
      </div>
      <ol className="pcb-loop-steps" aria-label={label}>
        {steps.map((step, i) => (
          <li
            key={step.view}
            ref={(node) => {
              refs.current[i] = node;
            }}
            data-index={i}
            data-tone={step.tone}
            aria-current={i === current ? 'step' : undefined}
            className="pcb-loop-step"
          >
            <span className="pcb-loop-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="pcb-loop-tag">{step.tag[locale]}</span>
            <h3 className="pcb-loop-title">{step.title[locale]}</h3>
            <p className="pcb-loop-body">{inline(step.body[locale])}</p>
            <div className="pcb-loop-inline frame-browser">
              <div className="frame-chrome">
                <i />
                <i />
                <i />
                <span>fyp.z-chen.dev</span>
              </div>
              <PaperCraftLoopDevice view={step.view} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

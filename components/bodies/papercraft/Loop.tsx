'use client';

import { useEffect, useRef, useState } from 'react';
import { PaperCraftLoopDevice, type LoopView } from '@/components/worlds/PaperCraftLoopDevice';
import { inline } from '@/lib/inline';
import { STR } from './strings';
import type { L, Locale } from '@/content/types';
import '@/components/worlds/papercraft.css';

type Step = { tag: L; tone: string; view: LoopView; title: L; body: L };

/**
 * One PaperCraft window, fixed at the left of the band, and the six steps of
 * the teacher loop scrolling past it at the right. The window shows the same
 * A2 Key Part 4 item at every step; the step whose middle crosses the middle
 * of the viewport is current, and the window crossfades to it.
 *
 * On a narrow screen the fixed window is gone and each step carries its own
 * window under its text, so nothing depends on the scroll position.
 */
export function Loop({ steps, locale }: { steps: Step[]; locale: Locale }) {
  const [current, setCurrent] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const nodes = refs.current.filter((n): n is HTMLLIElement => n !== null);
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

  return (
    <div className="pcb-loop">
      <ol className="pcb-loop-steps">
        {steps.map((step, i) => (
          <li
            key={step.view}
            ref={(node) => {
              refs.current[i] = node;
            }}
            data-index={i}
            data-tone={step.tone}
            data-on={i === current ? 'true' : 'false'}
            className="pcb-loop-step"
          >
            <span className="pcb-loop-n tnum" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="pcb-loop-tag">{step.tag[locale]}</span>
            <h3 className="pcb-loop-title">{step.title[locale]}</h3>
            <p className="pcb-loop-body">{inline(step.body[locale])}</p>
            <div className="pcb-loop-inline pc-stage">
              <PaperCraftLoopDevice view={step.view} />
            </div>
          </li>
        ))}
      </ol>
      <div className="pcb-loop-window pc-stage" aria-hidden="true">
        <div className="pcb-loop-sticky">
          <div className="pcb-loop-stack">
            {steps.map((step, i) => (
              <div key={step.view} className="pcb-loop-frame" data-on={i === current ? 'true' : 'false'}>
                <PaperCraftLoopDevice view={step.view} />
              </div>
            ))}
          </div>
          <p className="pcb-loop-count tnum">
            {STR.step[locale]} {current + 1} {STR.stepTail[locale]}
          </p>
        </div>
      </div>
    </div>
  );
}

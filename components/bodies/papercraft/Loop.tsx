'use client';

import { useEffect, useRef, useState } from 'react';
import { PaperCraftLoopDevice, type LoopView } from '@/components/worlds/PaperCraftLoopDevice';
import { inline } from '@/lib/inline';
import { zhBreaks } from './blocks';
import type { L, Locale } from '@/content/types';
import '@/components/worlds/papercraft.css';

type Step = { tag: L; tone: string; view: LoopView; title: L; body: L };

/**
 * The six steps of the teacher loop on a rail, and one PaperCraft window that
 * holds the same A2 Key Part 4 item at every step. The step whose middle is
 * nearest the reading line is current: the rail is filled up to its node, it
 * is the one card, and the window crossfades to it.
 *
 * On a wide screen the window stands beside the steps and a hairline joins
 * the current card to it. On a narrow screen the window is pinned under the
 * masthead, at half the viewport's height at most, and the steps scroll under
 * it. Without scripting, and on a viewport too short to hold the window at
 * that height, every step carries its own window instead, so nothing depends
 * on the scroll position.
 */
export function Loop({ steps, locale }: { steps: Step[]; locale: Locale }) {
  const [current, setCurrent] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const loop = useRef<HTMLDivElement>(null);
  const stack = useRef<HTMLDivElement>(null);

  // The window's height is the tallest of its six devices, and the stylesheet
  // centres it on the reading line from that height. On a narrow screen the
  // window is pinned only while it fits in half the viewport.
  useEffect(() => {
    const node = stack.current;
    const root = loop.current;
    if (!node || !root) return;
    const measure = () => {
      const height = node.offsetHeight;
      root.style.setProperty('--loop-stack-h', `${height}px`);
      root.dataset.pin = window.innerWidth >= 1024 || height <= window.innerHeight / 2 ? 'true' : 'false';
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const nodes = refs.current.filter((n): n is HTMLLIElement => n !== null);
      if (nodes.length === 0) return;
      const masthead = document.querySelector('.masthead')?.getBoundingClientRect().height ?? 0;
      const below = window.innerHeight - masthead;
      // A wide screen reads at the middle of what is under the masthead; a
      // narrow one with the window pinned reads in the lower half, under the
      // window.
      const pinned = window.innerWidth < 1024 && loop.current?.dataset.pin !== 'false';
      const line = masthead + below * (pinned ? 0.8 : 0.5);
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
    <div className="pcb-loop" ref={loop}>
      <div className="pcb-loop-window pc-stage" aria-hidden="true">
        <div className="pcb-loop-sticky">
          <div className="pcb-loop-stack cb-card" ref={stack}>
            {steps.map((step, i) => (
              <div key={step.view} className="pcb-loop-frame" data-on={i === current ? 'true' : 'false'}>
                <PaperCraftLoopDevice view={step.view} locale={locale} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <ol className="pcb-loop-steps">
        {steps.map((step, i) => {
          const on = i === current;
          return (
            <li
              key={step.view}
              ref={(node) => {
                refs.current[i] = node;
              }}
              data-index={i}
              data-tone={step.tone}
              data-on={on ? 'true' : 'false'}
              data-passed={i < current ? 'true' : 'false'}
              className="pcb-loop-step"
            >
              <div className={`pcb-loop-card${on ? ' cb-card' : ''}`}>
                <i className="pcb-loop-node" aria-hidden="true" />
                <span className={`pcb-loop-n tnum${on ? ' cb-num' : ''}`} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="pcb-loop-tag cb-pill" data-quiet={on ? undefined : 'true'}>
                  {step.tone === 'teacher' ? <i className="cb-pill-dot" aria-hidden="true" /> : null}
                  {step.tag[locale]}
                </span>
                <h3 className="pcb-loop-title">{step.title[locale]}</h3>
                <p className="pcb-loop-body cb-prose">{zhBreaks(inline(step.body[locale]))}</p>
              </div>
              <i className="pcb-loop-link" aria-hidden="true" />
              <div className="pcb-loop-inline pc-stage">
                <PaperCraftLoopDevice view={step.view} locale={locale} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

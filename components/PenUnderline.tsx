'use client';

import { useEffect, useRef } from 'react';
import { PEN_UNDERLINE, screenLength } from '@/lib/ink';
import { runSpring } from '@/lib/motion';

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/**
 * The red pen's underline under the word the opening sentence lands on.
 *
 * An inline SVG sized by the word it sits in, so the final frame is in the
 * server markup: without scripting, or with reduced motion, the stroke is
 * simply there. With scripting and motion allowed it starts undrawn and, the
 * first time the word enters the viewport, two spring-damped passes draw it
 * once and stop. It never loops or replays.
 */
export function PenUnderline() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const host = svg?.parentElement;
    if (!svg || !host) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const paths = svg.querySelectorAll<SVGPathElement>('path');
    const main = paths[0];
    const echo = paths[1];
    if (!main || !echo) return;

    let cancelMain: (() => void) | undefined;
    let cancelEcho: (() => void) | undefined;
    let timer = 0;
    let drawn = false;

    const draw = () => {
      if (drawn) return;
      drawn = true;
      const lengths = [screenLength(main), screenLength(echo)];
      [main, echo].forEach((path, i) => {
        const length = lengths[i];
        path.style.strokeDasharray = `${length} ${length + 16}`;
        path.style.strokeDashoffset = String(length);
      });
      // Hidden by CSS until the strokes are armed in their screen length.
      host.style.opacity = '1';

      const paint = (el: SVGPathElement, length: number, value: number) => {
        el.style.strokeDashoffset = String(length * (1 - clamp01(value)));
      };

      cancelMain = runSpring({
        from: 0,
        to: 1,
        stiffness: 120,
        damping: 18,
        mass: 1,
        onUpdate: (value) => paint(main, lengths[0], value),
        onDone: () => {
          main.style.strokeDasharray = 'none';
          main.style.strokeDashoffset = '0';
        },
      });
      timer = window.setTimeout(() => {
        cancelEcho = runSpring({
          from: 0,
          to: 1,
          stiffness: 145,
          damping: 19,
          mass: 1,
          onUpdate: (value) => paint(echo, lengths[1], value),
          onDone: () => {
            echo.style.strokeDasharray = 'none';
            echo.style.strokeDashoffset = '0';
          },
        });
      }, 110);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        draw();
      },
      { threshold: 0.35 },
    );
    observer.observe(svg);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      cancelMain?.();
      cancelEcho?.();
    };
  }, []);

  return (
    <span className="pen-mark pen-under" aria-hidden="true">
      <svg ref={ref} viewBox={PEN_UNDERLINE.viewBox} preserveAspectRatio="none" focusable="false">
        <path d={PEN_UNDERLINE.main} vectorEffect="non-scaling-stroke" />
        <path className="pen-under-echo" d={PEN_UNDERLINE.echo} vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}

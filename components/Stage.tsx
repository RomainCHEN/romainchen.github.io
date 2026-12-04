'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A chapter's stage: one real artefact set out with depth, which works once.
 *
 * Still, it is a finished composition. When its middle band reaches the
 * viewport it plays once; pointing at it with a mouse plays it again. It never
 * loops. The stage owns only timing: it counts plays, and hands the count to
 * its child as `run`. A world plays its artefact whenever `run` changes and
 * cancels a run in flight when it changes again, so a replay never
 * interleaves two runs. `run` is 0 before the first play.
 *
 * Depth is a small parallax on [data-depth] layers inside, written by CSS from
 * the stage's position in the viewport, so it costs no script. Where that is
 * unsupported, on a narrow screen, or with motion reduced, the layers sit at
 * rest, which is the same composition.
 *
 * Under reduced motion the stage never plays: the world shows its finished
 * state, which every world renders when `still` is true.
 */
export function Stage({
  label,
  operable = false,
  className = '',
  children,
}: {
  /** What the artefact is, for assistive technology. */
  label: string;
  /**
   * The stage holds controls a reader can use. It is then a labelled group
   * whose controls are reachable; otherwise it is one image, described by its
   * label, and nothing inside it is in the accessibility tree.
   */
  operable?: boolean;
  className?: string;
  children: (state: { run: number; still: boolean }) => React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) {
      // Read once at mount: the finished state is what the server rendered
      // only for worlds that render it at run 0, so say so explicitly.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStill(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        setRun((n) => n + 1);
      },
      // The middle band of the viewport, whatever the stage's height.
      { rootMargin: '-30% 0px -30% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role={operable ? 'group' : 'img'}
      aria-label={label}
      className={`stage ${className}`.trim()}
      data-run={run}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse' && run > 0 && !still) setRun((n) => n + 1);
      }}
    >
      {children({ run, still })}
    </div>
  );
}

/**
 * Plays a sequence of steps for a stage run: calls `apply(i)` for each step
 * after its delay, and stops if the run changes. Returns the cleanup for an
 * effect. Delays are milliseconds from the previous step.
 */
export function sequence(delays: number[], apply: (step: number) => void): () => void {
  const timers: number[] = [];
  let at = 0;
  delays.forEach((delay, i) => {
    at += delay;
    timers.push(window.setTimeout(() => apply(i + 1), at));
  });
  return () => timers.forEach((t) => window.clearTimeout(t));
}

'use client';

import { useEffect, useRef } from 'react';
import './scrub-scene.css';

/** How long the scene takes to play forward, and to rewind, in seconds. */
const FORWARD = 2.6;
const BACK = 1.4;

/** How long the figure waits in view before its frames are fetched, in ms. */
const IDLE = 1200;

/**
 * A scene that plays while the pointer is over it and rewinds when the
 * pointer leaves. Its frames are a keyed sequence drawn on a canvas, so the
 * scene has no ground of its own; they are fetched once the figure has been
 * in view for a moment, after the page's own pictures. The first frame
 * stands as a still for a reader without scripting or with reduced motion,
 * and until the frames have arrived.
 */
export function ScrubScene({
  base,
  count,
  label,
  w,
  h,
}: {
  base: string;
  count: number;
  label: string;
  w: number;
  h: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    el.width = Math.round(w * ratio);
    el.height = Math.round(h * ratio);
    const host = el.parentElement;

    const frames: (HTMLImageElement | undefined)[] = new Array(count);
    let shown = -1;
    let position = 0;
    let goal = 0;
    let playing = false;
    let raf = 0;
    let then = 0;

    const draw = (index: number) => {
      // The nearest frame that has arrived, so a slow connection still plays.
      let i = index;
      while (i >= 0 && !frames[i]) i--;
      if (i < 0 || i === shown) return;
      shown = i;
      ctx.clearRect(0, 0, el.width, el.height);
      ctx.drawImage(frames[i]!, 0, 0, el.width, el.height);
      // From the first frame drawn the canvas is the scene, and the still
      // under it would show through wherever the two poses differ.
      if (host) host.dataset.on = 'true';
    };

    const load = () => {
      for (let i = 0; i < count; i++) {
        const img = new Image();
        img.decoding = 'async';
        img.src = `${base}${String(i + 1).padStart(2, '0')}.webp`;
        img.onload = () => {
          frames[i] = img;
          if (playing) draw(Math.round(position * (count - 1)));
        };
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      if (goal > position) position = Math.min(goal, position + dt / FORWARD);
      else position = Math.max(goal, position - dt / BACK);
      draw(Math.round(position * (count - 1)));
      if (position !== goal) {
        raf = requestAnimationFrame(tick);
      } else {
        playing = false;
        raf = 0;
      }
    };

    const run = (to: number) => {
      goal = to;
      if (playing) return;
      playing = true;
      then = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const enter = () => run(1);
    const leave = () => run(0);
    host?.addEventListener('pointerenter', enter);
    host?.addEventListener('pointerleave', leave);

    let idle = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        io.disconnect();
        idle = window.setTimeout(load, IDLE);
      },
      { rootMargin: '120px' },
    );
    io.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      io.disconnect();
      host?.removeEventListener('pointerenter', enter);
      host?.removeEventListener('pointerleave', leave);
    };
  }, [base, count, w, h]);

  return (
    <div className="ec-scrub">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${base}01.webp`} alt={label} width={w} height={h} />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}

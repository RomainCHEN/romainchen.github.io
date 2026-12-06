'use client';

import { useRef } from 'react';
import type { PointerEvent } from 'react';
import './tilt-scene.css';

/**
 * A scene drawn as an object on the page: no frame and no ground of its own.
 * It turns a few degrees toward the pointer, as a model on a desk does when
 * it is looked at from one side, and settles back when the pointer leaves.
 */
export function TiltScene({ src, label, w, h }: { src: string; label: string; w: number; h: number }) {
  const scene = useRef<HTMLDivElement>(null);

  const turn = (event: PointerEvent<HTMLDivElement>) => {
    const el = scene.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
  };

  const settle = () => {
    const el = scene.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div className="ec-scene" ref={scene} onPointerMove={turn} onPointerLeave={settle}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={label} width={w} height={h} />
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import type { Locale } from '@/content/types';
import './spokely-prompter.css';

/** One pass over the script, in seconds: the target duration the prompter is set to. */
const PASS = 18;
/** How long the last line rests on the reading line before the script starts again. */
const HOLD = 2.2;
const FADE = 0.4;
const CYCLE = PASS + HOLD + FADE;

/** A key word with its pitch contour under it. */
function Key({ children }: { children: string }) {
  return (
    <span className="spp-word">
      <b>{children}</b>
      <svg className="spp-contour" viewBox="0 0 120 8" aria-hidden="true">
        <path d="M2 6c18-5 34-5 52-1s32 3 64-3" />
      </svg>
    </span>
  );
}

/** The learner's script, marked up as the score marks it. */
function Script() {
  return (
    <div className="spp-script">
      <p className="spp-line">
        Hi, I’m <Key>Maya,</Key>
      </p>
      <p className="spp-line">
        and{' '}
        <span className="spp-word">
          I’m a
          <svg className="spp-arc" viewBox="0 0 70 12" aria-hidden="true">
            <path d="M3 10C17 2 35 1 67 4" />
          </svg>
        </span>{' '}
        <Key>senior finance major at NYU.</Key>
      </p>
      <p className="spp-line">
        Most{' '}
        <span className="spp-word">
          of<i className="spp-dot" />
        </span>{' '}
        us can <Key>write</Key> the <Key>words.</Key>
      </p>
      <p className="spp-line">
        The <Key>hard</Key> part is the <Key>delivery.</Key>
      </p>
      <p className="spp-line">
        We’re not here to erase your <Key>accent;</Key>
      </p>
      <p className="spp-line">
        we’re here to <Key>shape</Key> the <Key>line.</Key>
      </p>
    </div>
  );
}

/**
 * Spokely's rehearsal teleprompter, running: the script moves up at the pace
 * its target duration sets, each line brightening as it crosses the reading
 * line, and the clock and bar under it count the same pass. It is the
 * product's own timed scroll, so what the figure shows is what the tool does.
 */
export function SpokelyPrompter({ alt, locale }: { alt: string; locale: Locale }) {
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const v = view.current;
    const t = track.current;
    const c = clock.current;
    const b = bar.current;
    if (!v || !t || !c || !b) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let start: number | null = null;
    let lines: HTMLElement[] = [];
    let travel = 0;
    let onScreen = true;

    const tick = (now: number) => {
      if (start === null) {
        start = now;
        lines = [...t.querySelectorAll<HTMLElement>('.spp-line')];
        // From the first line on the reading line to the last line on it.
        travel = lines.length > 1 ? lines[lines.length - 1].offsetTop - lines[0].offsetTop : 0;
      }
      const e = ((now - start) / 1000) % CYCLE;
      const pass = Math.min(e, PASS);
      t.style.transform = `translate3d(0, ${-(pass / PASS) * travel}px, 0)`;
      t.style.opacity = String(e > PASS + HOLD ? Math.max(0, 1 - (e - PASS - HOLD) / FADE) : Math.min(1, e / FADE));
      const mid = v.getBoundingClientRect().top + v.clientHeight / 2;
      for (const line of lines) {
        const rect = line.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - mid);
        line.style.opacity = String(Math.max(0.3, 1 - distance / 140));
      }
      c.textContent = `0:${String(Math.floor(pass)).padStart(2, '0')}`;
      b.style.transform = `scaleX(${pass / PASS})`;
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver((entries) => {
      onScreen = entries[0].isIntersecting;
      cancelAnimationFrame(raf);
      if (onScreen) {
        start = null;
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(v);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const time = (seconds: number) => `0:${String(seconds).padStart(2, '0')}`;

  return (
    <div className="spp-view" role="img" aria-label={alt} ref={view}>
      <div className="spp-lines">
        <div className="spp-track" ref={track}>
          <div className="spp-pad" />
          <Script />
          <div className="spp-pad" />
        </div>
      </div>
      <div className="spp-foot">
        <span className="spp-bar">
          <span ref={bar} />
        </span>
        <span className="spp-clock">
          <span ref={clock}>{time(0)}</span> / {time(PASS)}
        </span>
      </div>
      <span className="sr-only">{locale === 'zh' ? '提词器按目标时长滚动。' : 'The teleprompter scrolls to its target duration.'}</span>
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { ScoreView } from '@/components/worlds/spokely/ScoreView';
import type { Layer } from '@/components/worlds/spokely/data';
import type { Locale } from '@/content/types';
import { LEDE } from './data';
import { STRINGS } from './strings';

/**
 * The lede's second paragraph, set on the studio's own score.
 *
 * The page head sets the first paragraph of the lede; this draws the second
 * one the way Spokely draws a script, then turns its marks on the way the
 * studio turns its layers on: line breaks and pause spacing, weak forms, the
 * nucleus and anchor, tone contours, links. The section is tall and the score
 * is pinned inside it, so the marks are drawn by scroll, and scrolling back
 * up takes them off again.
 *
 * The server renders the finished score, so print, no scripting and reduced
 * motion all show every mark. Below `lg` the section is not tall and the
 * score is complete: two screens of scrolling to draw five marks on a phone
 * is a tax, not a pleasure.
 */
const ALL: Record<Layer, boolean> = { focus: true, weak: true, chunks: true, links: true, tones: true, pauses: true };
const NONE: Record<Layer, boolean> = { focus: false, weak: false, chunks: false, links: false, tones: false, pauses: false };

/** What turns on at each step of the scroll, in the studio's order. */
const STEPS: Layer[][] = [
  ['pauses'],
  ['pauses', 'weak'],
  ['pauses', 'weak', 'focus'],
  ['pauses', 'weak', 'focus', 'tones'],
  ['pauses', 'weak', 'focus', 'tones', 'links'],
];

const LABELS: { en: string; zh: string }[] = [
  { en: 'Line break and pause', zh: '换行与停顿' },
  { en: 'Weak form', zh: '弱读' },
  { en: 'Nucleus and anchor', zh: '调核与次峰' },
  { en: 'Tone contour', zh: '语调线' },
  { en: 'Link', zh: '连读' },
];

export function LedeScore({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(STEPS.length);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wide = window.matchMedia('(min-width: 1024px)');
    if (still.matches || !wide.matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const box = node.getBoundingClientRect();
      const span = box.height - window.innerHeight;
      const progress = span > 0 ? Math.min(1, Math.max(0, -box.top / span)) : 1;
      setStep(Math.ceil(progress * STEPS.length));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    // The first measurement waits a frame so it is a scroll-time update, not
    // a render-time one; the server's finished score therefore never flashes.
    frame = window.requestAnimationFrame(update);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // The server and a reader without scripting get every mark: the finished
  // score is the state at rest, and the scroll takes marks off, not on.
  const on = step >= STEPS.length ? Object.keys(ALL) : STEPS[Math.max(0, step - 1)] ?? STEPS[0]!;
  const layers = on === Object.keys(ALL) ? ALL : { ...NONE, ...Object.fromEntries(on.map((key) => [key, true])) };

  return (
    <div ref={ref} className="spb-lede" data-step={step}>
      <div className="spb-lede-pin">
        <p className="spb-lede-label">{STRINGS.ledeLayers[locale]}</p>
        <div className="spb-lede-score w-panel">
          <ScoreView paragraphs={[LEDE[locale]]} layers={layers as Record<Layer, boolean>} />
        </div>
        <ol className="spb-lede-legend" aria-hidden="true">
          {LABELS.map((label, i) => (
            <li key={label.en} data-on={i < on.length ? 'true' : undefined}>
              <span className="tnum">{String(i + 1).padStart(2, '0')}</span>
              {label[locale]}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { PROOF_ARC, screenLength } from '@/lib/ink';
import { runSpring } from '@/lib/motion';

/**
 * A word in the opening statement that carries its translation above it.
 *
 * Pointing at it or tapping it swaps the two readings: the word sinks to gloss
 * size above the line and the gloss rises into the word's place at display
 * size. It is the move the person whose site this is makes for a living, a
 * translator writing above the line and then choosing which reading is the
 * text. From the keyboard it is a toggle button.
 *
 * Four pieces of type, two slots, all inside one inline-block the size of the
 * word. The word at rest is the only piece in flow, so the line it sits in is
 * set exactly as if there were no gloss. The other three are placed against
 * that box: the gloss slot is centred over the whole word, the base slot is the
 * word's own place. The exchange is transform and opacity on elements that
 * never change size, so nothing reflows and the line's height never depends on
 * whether it carries a gloss: the statement's line height reserves the room.
 *
 * The heading the sentence belongs to is read from a plain-text copy, so this
 * control is named by `label` alone. With scripting off the word simply sits
 * under its gloss.
 */
export function GlossWord({
  /** The word as the statement reads it. */
  children,
  /** Its reading in the other language. */
  gloss,
  /** Identifies the word to the mark layer. */
  word,
  /** The control's accessible name. */
  label,
  /** Tells the statement which word is showing its other reading. */
  onSwap,
}: {
  children: string;
  gloss: string;
  word?: string;
  label: string;
  onSwap?: (word: string | undefined, on: boolean) => void;
}) {
  const [swapped, setSwapped] = useState(false);
  const [proven, setProven] = useState(false);
  const selfRef = useRef<HTMLSpanElement>(null);
  const restRef = useRef<HTMLSpanElement>(null);
  const turnRef = useRef<HTMLSpanElement>(null);
  /** The pointer that started the current press, read when its click lands. */
  const pointer = useRef<string | null>(null);

  /**
   * The gloss rises to display size, but never wider than the room the word
   * leaves. "people" in place of 人 at full size would run over the characters
   * either side; scaled to the word's own width it reads as the word's other
   * reading, which is the point. Measured from layout widths, which transforms
   * do not affect, once the fonts settle and whenever the word resizes.
   */
  useEffect(() => {
    const self = selfRef.current;
    const rest = restRef.current;
    const turn = turnRef.current;
    if (!self || !rest || !turn) return;

    const fit = () => {
      if (!turn.offsetWidth) return;
      const scale = Math.min(1, (rest.offsetWidth * 1.08) / turn.offsetWidth);
      self.style.setProperty('--fit', scale.toFixed(3));
    };

    fit();
    let live = true;
    document.fonts.ready.then(() => {
      if (live) fit();
    });
    const observer = new ResizeObserver(fit);
    observer.observe(rest);
    observer.observe(turn);
    return () => {
      live = false;
      observer.disconnect();
    };
  }, []);

  const set = (on: boolean) => {
    setSwapped(on);
    onSwap?.(word, on);
  };

  return (
    <span
      ref={selfRef}
      className="gloss-swap"
      data-swapped={swapped ? 'true' : 'false'}
      data-word={word}
      tabIndex={0}
      role="button"
      aria-pressed={swapped}
      aria-label={label}
      // Three inputs, one state each. A mouse swaps on enter and back on
      // leave, which is what makes it feel like holding the page up to the
      // light. A tap toggles once. A key toggles on Enter or Space, as any
      // button does. Focus alone never swaps: a tap focuses before it clicks,
      // and a swap on focus would be undone by the click that follows it.
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') {
          set(true);
          setProven(true);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') {
          set(false);
          setProven(false);
        }
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(':focus-visible')) setProven(true);
      }}
      onBlur={() => setProven(false)}
      onPointerDown={(event) => {
        pointer.current = event.pointerType;
      }}
      onClick={() => {
        // The pointer type is taken from the press rather than the click,
        // because Safari's click is a MouseEvent with no pointer type. A
        // mouse click lands while hover has already swapped the word, so it
        // does nothing. A click with no press before it comes from assistive
        // technology activating the button, and toggles like a tap.
        const type = pointer.current;
        pointer.current = null;
        if (type === 'mouse') return;
        set(!swapped);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          set(!swapped);
        }
      }}
    >
      {/* Resting: the word in the base slot, its gloss above. The base is an
          inline wrapper the mark layer measures, so its box is the word's own
          type box, and the inline-block inside it is what moves. */}
      <span data-word-base>
        <span ref={restRef} className="gloss-base gloss-base-rest" aria-hidden="true">
          {children}
        </span>
      </span>
      <span className="gloss-over gloss-over-rest" aria-hidden="true">
        {gloss}
      </span>

      {/* Swapped: the gloss at display size in the base slot, the word at
          gloss size above it. */}
      <span ref={turnRef} className="gloss-base gloss-base-turn" aria-hidden="true">
        {gloss}
      </span>
      <span className="gloss-over gloss-over-turn" aria-hidden="true">
        {children}
      </span>

      <ProofMark on={proven} />
    </span>
  );
}

/**
 * The proofreader's mark over a glossed word: a thin open caret that a light
 * spring draws on hover or keyboard focus and folds away when the reader
 * leaves. Its terminal frame is in the markup, so without scripting the CSS
 * shows the same mark on hover; under reduced motion the spring is skipped.
 */
function ProofMark({ on }: { on: boolean }) {
  const markRef = useRef<HTMLSpanElement>(null);
  const ref = useRef<SVGSVGElement>(null);
  const cancel = useRef<(() => void) | null>(null);
  const value = useRef(0);

  useEffect(() => {
    const mark = markRef.current;
    const svg = ref.current;
    const path = svg?.querySelector('path');
    if (!mark || !svg || !path) return;

    cancel.current?.();
    cancel.current = null;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      path.style.strokeDasharray = 'none';
      path.style.strokeDashoffset = '0';
      mark.style.opacity = on ? '1' : '0';
      return;
    }

    const length = screenLength(path);
    path.style.strokeDasharray = `${length} ${length + 14}`;
    const paint = (v: number) => {
      const c = Math.min(1, Math.max(0, v));
      value.current = c;
      path.style.strokeDashoffset = String(length * (1 - c));
      mark.style.opacity = String(Math.min(1, c * 1.8));
    };
    cancel.current = runSpring({
      from: value.current,
      to: on ? 1 : 0,
      stiffness: 260,
      damping: 25,
      mass: 0.75,
      onUpdate: paint,
      onDone: () => {
        paint(on ? 1 : 0);
        if (on) {
          path.style.strokeDasharray = 'none';
          path.style.strokeDashoffset = '0';
        }
      },
    });
    return () => {
      cancel.current?.();
      cancel.current = null;
    };
  }, [on]);

  return (
    <span ref={markRef} className="gloss-proof" aria-hidden="true">
      <svg ref={ref} viewBox={PROOF_ARC.viewBox} preserveAspectRatio="none" focusable="false">
        <path d={PROOF_ARC.main} vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}

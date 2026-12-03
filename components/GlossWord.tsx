'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { Locale } from '@/content/types';

/**
 * A word in the opening statement that carries its translation above it.
 *
 * Pointing at it, focusing it or tapping it swaps the two readings: the word
 * sinks to gloss size above the line and the gloss rises into the word's place
 * at display size. It is the move the person whose site this is makes for a
 * living, a translator writing above the line and then choosing which reading
 * is the text.
 *
 * Four pieces of type, two slots. The base slot holds the word at rest and the
 * gloss when swapped; the gloss slot above it holds the gloss at rest and the
 * word when swapped. The resting pair is a real <ruby>, which reserves the
 * word's width in the line and keeps the gloss over its own word through any
 * wrap. The swapped pair is laid over it and starts hidden. The exchange is
 * transform and opacity on four elements that never change size, so the line
 * the word sits in never reflows.
 *
 * Only the resting word is read by assistive technology: the heading already
 * says the sentence once, and "Translation 翻译" read aloud is a stutter. With
 * scripting off the word simply sits under its gloss.
 */
export function GlossWord({
  /** The word as the statement reads it. */
  children,
  /** Its reading in the other language. */
  gloss,
  /** Identifies the word to the mark layer. */
  word,
  locale,
  /** Tells the statement which word is showing its other reading. */
  onSwap,
}: {
  children: string;
  gloss: string;
  word?: string;
  locale: Locale;
  onSwap?: (word: string | undefined, on: boolean) => void;
}) {
  const [swapped, setSwapped] = useState(false);
  const id = useId();
  const selfRef = useRef<HTMLSpanElement>(null);
  const restRef = useRef<HTMLSpanElement>(null);
  const turnRef = useRef<HTMLSpanElement>(null);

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
      aria-describedby={id}
      // A pointer device swaps on enter and back on leave, which is what makes
      // it feel like holding the page up to the light. A touch screen has no
      // hover to leave, so a tap toggles and a second tap puts it back.
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') set(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') set(false);
      }}
      onFocus={() => set(true)}
      onBlur={() => set(false)}
      onClick={(event) => {
        // A mouse click lands while the word is already swapped by hover;
        // toggling then would flip it straight back.
        if ((event.nativeEvent as PointerEvent).pointerType === 'mouse') return;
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
      <ruby className="gloss">
        <span data-word-base>
          <span ref={restRef} className="gloss-base gloss-base-rest">
            {children}
          </span>
        </span>
        <rt aria-hidden="true">
          <span className="gloss-over gloss-over-rest">{gloss}</span>
        </rt>
      </ruby>

      {/* Swapped: laid over the base slot and the gloss slot, taking no room
          of its own. The gloss at display size, the word at gloss size. */}
      <span ref={turnRef} className="gloss-base gloss-base-turn" aria-hidden="true">
        {gloss}
      </span>
      <span className="gloss-over gloss-over-turn" aria-hidden="true">
        {children}
      </span>

      <span id={id} className="sr-only">
        {locale === 'en' ? `Show the Chinese reading: ${gloss}` : `显示英文原词：${gloss}`}
      </span>
    </span>
  );
}

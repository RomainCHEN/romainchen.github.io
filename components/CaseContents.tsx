'use client';

import { useEffect, useRef, useState } from 'react';
import { UI } from '@/content/site';
import type { Locale } from '@/content/types';

interface Entry {
  id: string | null;
  label: string;
}

/**
 * Which section the reader is in.
 *
 * A heading counts as current once it has passed the upper third of the
 * viewport; the last such heading wins. Read on scroll through one rAF, since
 * the contents list needs the answer at the rate the reader moves.
 */
function useCurrent(entries: Entry[]): number {
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    const targets = entries
      .map((e) => (e.id ? document.getElementById(e.id) : null))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.33;
      let active = -1;
      targets.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) active = i;
      });
      setCurrent(active);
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
  }, [entries]);

  return current;
}

/**
 * The case study's contents, in the margin on a wide screen.
 *
 * A short red pen rule beside the list slides to the section being read. It is
 * one element moved by transform, its offset and height taken from the entry's
 * own layout box, so the list never reflows as it follows the reader.
 */
export function CaseContents({ entries, label }: { entries: Entry[]; label: string }) {
  const current = useCurrent(entries);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const [rule, setRule] = useState<{ y: number; h: number } | null>(null);

  useEffect(() => {
    const node = items.current[current];
    setRule(node ? { y: node.offsetTop, h: node.offsetHeight } : null);
  }, [current]);

  return (
    <nav
      aria-label={label}
      className="sticky under-masthead max-h-[calc(100dvh-var(--masthead-h)-4rem)] max-w-[14rem] overflow-y-auto pb-2 no-scrollbar"
    >
      <ol className="relative border-l border-rule">
        <span
          aria-hidden="true"
          className="contents-rule absolute -left-px top-0 w-[2px] bg-mark-red"
          style={{
            height: rule ? `${rule.h}px` : 0,
            transform: `translateY(${rule?.y ?? 0}px)`,
            opacity: rule ? 1 : 0,
          }}
        />
        {entries.map((entry, i) => (
          <li
            key={entry.id ?? i}
            ref={(node) => {
              items.current[i] = node;
            }}
          >
            <a
              href={`#${entry.id}`}
              aria-current={i === current ? 'location' : undefined}
              className={`tint block py-1.5 pl-4 text-aux leading-snug ${
                i === current ? 'text-ink' : 'text-muted hover:text-ink-soft'
              }`}
            >
              {entry.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * The same contents on a narrow screen: one thin bar at the foot of the window
 * naming the current section, which opens into the full list.
 *
 * It appears only once the reader is inside the body, so it never covers the
 * case study's own header, and it is a native <details>, so it opens without
 * script and closes when a link in it is followed.
 */
export function CaseContentsBar({
  entries,
  label,
  locale,
}: {
  entries: Entry[];
  label: string;
  locale: Locale;
}) {
  const current = useCurrent(entries);
  const details = useRef<HTMLDetailsElement>(null);
  const name = current >= 0 ? entries[current].label : null;

  return (
    <div className="contents-bar fixed inset-x-0 bottom-0 z-30 lg:hidden" data-on={name ? 'true' : 'false'}>
      <details ref={details} className="border-t border-rule bg-ground">
        <summary className="canvas flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-2.5 [&::-webkit-details-marker]:hidden">
          <span className="min-w-0 truncate text-aux text-ink">
            <span className="sr-only">{UI.currentSection[locale]}: </span>
            {name ?? label}
          </span>
          <span aria-hidden="true" className="shrink-0 text-ink-soft">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 10l5-5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </summary>
        <nav aria-label={label} className="canvas max-h-[60dvh] overflow-y-auto pb-5">
          <ol className="border-l border-rule">
            {entries.map((entry, i) => (
              <li key={entry.id ?? i}>
                <a
                  href={`#${entry.id}`}
                  aria-current={i === current ? 'location' : undefined}
                  onClick={() => {
                    if (details.current) details.current.open = false;
                  }}
                  className={`block border-l-2 py-2 pl-4 text-aux leading-snug ${
                    i === current ? '-ml-px border-mark-red text-ink' : 'border-transparent text-ink-soft'
                  }`}
                >
                  {entry.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </details>
    </div>
  );
}

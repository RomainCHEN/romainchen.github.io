'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { UI } from '@/content/site';
import type { Locale } from '@/content/types';
import './case-nav.css';

interface Entry {
  id: string;
  label: string;
}

/**
 * Open every <details> that holds the element, so a link into a folded
 * section shows it rather than scrolling to a closed summary.
 */
export function revealTarget(id: string): HTMLElement | null {
  const target = document.getElementById(id);
  if (!target) return null;
  for (let node: HTMLElement | null = target; node; node = node.parentElement) {
    if (node instanceof HTMLDetailsElement && !node.open) node.open = true;
  }
  return target;
}

/** The section the reader is in: the last heading above the upper third of the viewport. */
function useCurrent(entries: Entry[]): number {
  const [current, setCurrent] = useState(-1);
  useEffect(() => {
    const targets = entries.map((e) => document.getElementById(e.id));
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.33;
      let active = -1;
      targets.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) active = i;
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
 * The case study's sections, in a capsule at the foot of the window.
 *
 * Each section is a link; a plate slides under the current one. It shows once
 * the reader is past the head, tucks away while they scroll down and comes
 * back when they scroll up, and stays while it holds focus. On a narrow screen
 * it names only the current section and opens into the full list.
 *
 * Following a link, or arriving with a hash, opens any fold that holds the
 * target before scrolling to it (I7), so the contents never point at a
 * closed section.
 */
export function CaseNav({ entries, locale }: { entries: Entry[]; locale: Locale }) {
  const current = useCurrent(entries);
  const [shown, setShown] = useState(false);
  const [tucked, setTucked] = useState(false);
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const list = useRef<HTMLOListElement>(null);
  const items = useRef<(HTMLAnchorElement | null)[]>([]);
  const [plate, setPlate] = useState<{ x: number; w: number } | null>(null);

  // Shown below the head; tucked while scrolling down.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const head = document.querySelector('[data-case-head]');
      const below = head ? head.getBoundingClientRect().bottom < window.innerHeight * 0.5 : y > 400;
      setShown(below);
      if (Math.abs(y - last) > 6) setTucked(y > last);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // A hash on arrival, or a change of hash, opens its fold and scrolls to it.
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const target = revealTarget(id);
      target?.scrollIntoView({ block: 'start' });
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, []);

  // The plate under the current entry, measured from its own box.
  useLayoutEffect(() => {
    const node = items.current[current];
    const ol = list.current;
    if (!node || !ol) {
      setPlate(null);
      return;
    }
    setPlate({ x: node.offsetLeft, w: node.offsetWidth });
    const left = node.offsetLeft - ol.clientWidth / 2 + node.offsetWidth / 2;
    ol.scrollTo({ left, behavior: 'smooth' });
  }, [current]);

  const follow = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = revealTarget(id);
    if (!target) return;
    event.preventDefault();
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    history.replaceState(null, '', `#${id}`);
    setOpen(false);
    // Move focus with the reader, so the next Tab continues from the section.
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  };

  const name = current >= 0 ? entries[current].label : UI.contents[locale];
  // Keyboard focus inside always shows it, so a link is never focused unseen.
  const visible = (shown && !tucked) || open || focused;

  return (
    <nav
      aria-label={UI.contents[locale]}
      className="case-nav"
      data-visible={visible ? 'true' : 'false'}
      data-open={open ? 'true' : 'false'}
      data-print="hide"
      data-chrome
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) setOpen(false);
      }}
    >
      <button
        type="button"
        className="case-nav-toggle"
        aria-expanded={open}
        aria-controls="case-nav-list"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="sr-only">{UI.currentSection[locale]}: </span>
        <span className="case-nav-name">{name}</span>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 10l5-5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ol ref={list} id="case-nav-list" className="case-nav-list">
        {plate ? (
          <span
            aria-hidden="true"
            className="case-nav-plate"
            style={{ transform: `translateX(${plate.x}px)`, width: `${plate.w}px` }}
          />
        ) : null}
        {entries.map((entry, i) => (
          <li key={entry.id}>
            <a
              ref={(node) => {
                items.current[i] = node;
              }}
              href={`#${entry.id}`}
              aria-current={i === current ? 'location' : undefined}
              onClick={(e) => follow(e, entry.id)}
            >
              {entry.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

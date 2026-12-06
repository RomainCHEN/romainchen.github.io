'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SITE, UI, otherLocale, path } from '@/content/site';
import type { Locale } from '@/content/types';
import { ThemeToggle } from './ThemeToggle';

/**
 * Whether the masthead is out of the way.
 *
 * Reading down a long page, the bar steps aside so only the text is left;
 * the moment the reader scrolls back up, returns to the top, or tabs into it,
 * it is back. A small dead band stops it flickering on the jitter of a
 * trackpad, and it never hides within its own height of the top, where it
 * would only uncover blank paper.
 */
function useTucked(): boolean {
  const [tucked, setTucked] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - last;
      // A pinned scene marks the document while it plays; the bar holds
      // still for it.
      const scene = document.documentElement.hasAttribute('data-scene');
      if (y < 96 || scene) setTucked(false);
      else if (delta > 6) setTucked(true);
      else if (delta < -6) setTucked(false);
      if (Math.abs(delta) > 6 || y < 96 || scene) last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return tucked;
}

/**
 * The world the masthead sits on, so the bar and the page under it read as
 * one sheet. A case study keeps the shell's own ground; its page has one of
 * its own. On the home page it is the world of the chapter whose ground is
 * under the bar: a thin
 * observer line at the bar's lower edge, and of the chapters crossing it, the
 * last in the document, since the stack lays each chapter over the one before.
 * The shelf is the last page and is plain paper, so over it the bar takes the
 * shell's own ground.
 */
function useWorld(pathname: string): string | undefined {
  const parts = pathname.split('/').filter(Boolean);
  const home = parts.length <= 1;
  const [chapterWorld, setChapterWorld] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!home) return;
    // In document order: the five chapters, then the shelf.
    const chapters = [...document.querySelectorAll<HTMLElement>('[data-chapter], .shelf')];
    if (chapters.length === 0) return;
    const crossing = new Set<HTMLElement>();
    let observer: IntersectionObserver | undefined;

    const watch = () => {
      observer?.disconnect();
      crossing.clear();
      // `||`, not `??`: a bar that is not laid out yet measures 0, and a
      // negative margin would throw.
      const bar = document.querySelector<HTMLElement>('.masthead')?.offsetHeight || 64;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) crossing.add(entry.target as HTMLElement);
            else crossing.delete(entry.target as HTMLElement);
          }
          const top = chapters.filter((c) => crossing.has(c)).at(-1);
          setChapterWorld(top?.classList.contains('shelf') ? undefined : top?.dataset.world);
        },
        { rootMargin: `-${Math.max(0, bar - 1)}px 0px -${Math.max(0, window.innerHeight - bar)}px 0px` },
      );
      chapters.forEach((c) => observer!.observe(c));
    };

    watch();
    window.addEventListener('resize', watch);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', watch);
    };
  }, [home]);

  return home ? chapterWorld : undefined;
}

/**
 * One line across the top: the name, three destinations, the language, the
 * theme. Nothing else, and no eyebrow labels: the page titles say where you
 * are and the nav marks which one is current with a red pen rule.
 */
export function Masthead({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? path(locale);
  const other = otherLocale(locale);
  const tucked = useTucked();
  const world = useWorld(pathname);
  const [focused, setFocused] = useState(false);

  const items = [
    { href: path(locale, 'work'), label: UI.nav.work[locale], seg: 'work' },
    { href: path(locale, 'about'), label: UI.nav.about[locale], seg: 'about' },
    { href: path(locale, 'cv'), label: UI.nav.cv[locale], seg: 'cv' },
  ];

  /** Swap only the locale segment so the visitor stays on the same page. */
  const counterpart = (() => {
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length === 0) return path(other);
    parts[0] = other;
    return `/${parts.join('/')}/`;
  })();

  const active = (seg: string) => pathname.split('/').filter(Boolean)[1] === seg;

  return (
    <header
      className="masthead sticky top-0 z-40 border-b border-rule"
      data-world={world}
      data-tucked={tucked && !focused ? 'true' : 'false'}
      // Keyboard focus inside the bar always brings it back, whatever the
      // scroll direction was.
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      {/* Below sm the wordmark and the controls each get their own row: a name
          should not be truncated to make room for a nav. */}
      <div className="canvas flex h-[var(--masthead-h)] flex-col justify-center gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex items-center justify-between gap-4">
          <Link href={path(locale)} className="flex items-baseline gap-2.5 whitespace-nowrap">
            <span className="font-display text-lg font-light tracking-tight text-ink">
              Zeming Chen
            </span>
            <span className="font-han text-aux text-ink-soft" aria-hidden="true">
              {SITE.nameZh}
            </span>
          </Link>

          <div className="flex items-center gap-1.5 sm:hidden">
            <LocaleSwitch href={counterpart} locale={locale} other={other} />
            <ThemeToggle locale={locale} />
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav
            aria-label={UI.menu[locale]}
            className="no-scrollbar -mx-2.5 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-2.5 sm:mx-0 sm:flex-none sm:px-0"
          >
            {items.map((item) => (
              <Link
                key={item.seg}
                href={item.href}
                aria-current={active(item.seg) ? 'page' : undefined}
                className="tint relative whitespace-nowrap px-2.5 py-1.5 text-aux text-ink-soft hover:text-ink aria-[current=page]:text-ink"
              >
                {item.label}
                {active(item.seg) ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2.5 -bottom-px h-[1.5px] bg-mark-red"
                  />
                ) : null}
              </Link>
            ))}
          </nav>

          <span aria-hidden="true" className="mx-1 hidden h-4 w-px bg-rule sm:block" />

          <div className="hidden items-center gap-1.5 sm:flex">
            <LocaleSwitch href={counterpart} locale={locale} other={other} />
            <ThemeToggle locale={locale} />
          </div>
        </div>
      </div>
    </header>
  );
}

/**
 * The language switch, which is also one of the two places the site allows
 * itself a joke: the label is written in the language you are going to, so the
 * control is already a small act of translation. Its accessible name opens
 * with that label, so it can be spoken as it is seen.
 */
function LocaleSwitch({
  href,
  locale,
  other,
}: {
  href: string;
  locale: Locale;
  other: Locale;
}) {
  return (
    <Link
      href={href}
      hrefLang={other}
      aria-label={`${UI.switchLang[locale]} · ${UI.switchLangLabel[locale]}`}
      className="tint group relative px-2 py-1.5 text-aux text-ink-soft hover:text-ink"
    >
      <span className="link-draw">{UI.switchLang[locale]}</span>
    </Link>
  );
}

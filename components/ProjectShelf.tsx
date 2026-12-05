'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { lineEm } from './Chapter';
import { ChapterStage } from './ChapterStage';
import { PROJECTS } from '@/content/projects';
import { UI, path } from '@/content/site';
import { inline } from '@/lib/inline';
import { WORLD_FONTS } from '@/lib/fonts';
import { projectTitle } from '@/lib/locale';
import { natureAndRole } from '@/lib/project-meta';
import { worldOf } from '@/lib/worlds';
import type { Locale, Project } from '@/content/types';

/**
 * The shelf: all five projects side by side after their chapters, so a
 * reader who has been through them can see the whole set and go straight to
 * one without scrolling back.
 *
 * Each card is one link, on its project's own ground: the project's stage as
 * a thumbnail, its name, its role and its figure. Pointing at a card or
 * tabbing to it plays its stage again and opens the card downward onto the
 * project's line and the way in. Below 1024px the cards are a list, with the
 * line showing and no stage.
 *
 * On the home page the shelf is the last page of the stack, and it gathers
 * the chapter before it: as the shelf comes up, that chapter's copy shrinks
 * onto the fifth card and fades, the fifth card fades in, and the other four
 * slide out from behind it. CSS drives all of it from the shelf page's view
 * timeline (see "Pages" in worlds.css); this component only measures, once,
 * where the copy starts and where the card is.
 */
export function ProjectShelf({ locale, collapse = false }: { locale: Locale; collapse?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const last = PROJECTS[PROJECTS.length - 1];
  const lastTitle = projectTitle(last, locale);

  useEffect(() => {
    const shelf = root.current;
    if (!shelf || !collapse) return;
    const slot = shelf.parentElement;
    const pages = shelf.closest('.pages');
    const chapters = pages ? [...pages.querySelectorAll<HTMLElement>('[data-chapter]')] : [];
    const chapter = chapters[chapters.length - 1];
    const copy = chapter?.querySelector<HTMLElement>('.chapter-copy');
    const cards = [...shelf.querySelectorAll<HTMLElement>('.shelf-card')];
    const fifth = cards[cards.length - 1];
    const fourth = cards[cards.length - 2];
    const name = fifth?.querySelector<HTMLElement>('.shelf-name');
    if (!slot || !chapter || !copy || !fifth || !fourth || !name) return;

    const measure = () => {
      // The chapter sticks with its foot at the bottom of the screen; the
      // shelf starts one screen below that, so the copy starts one screen
      // above the shelf's own top.
      const stuck = Math.min(0, window.innerHeight - chapter.offsetHeight);
      const from = offsetFrom(copy, slot);
      const to = offsetFrom(name, slot);
      slot.style.setProperty('--card-step', `${fifth.offsetLeft - fourth.offsetLeft}px`);
      slot.style.setProperty('--ghost-w', `${copy.offsetWidth}px`);
      slot.style.setProperty('--ghost-x0', `${from.x}px`);
      slot.style.setProperty('--ghost-y0', `${stuck + from.y - window.innerHeight}px`);
      slot.style.setProperty('--ghost-x1', `${to.x}px`);
      slot.style.setProperty('--ghost-y1', `${to.y}px`);
      slot.style.setProperty('--ghost-k', (name.offsetWidth / copy.offsetWidth).toFixed(4));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(copy);
    observer.observe(fifth);
    observer.observe(shelf);
    window.addEventListener('resize', measure);
    document.fonts.ready.then(measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [collapse]);

  return (
    <>
      <section ref={root} className="shelf" aria-labelledby="shelf-title">
        <div className="canvas">
          <h2 id="shelf-title" className="shelf-title">
            {UI.shelf[locale]}
          </h2>
          <div className="shelf-body">
            <ul className="shelf-row">
              {PROJECTS.map((project, index) => (
                <ShelfCard key={project.slug} project={project} locale={locale} index={index} />
              ))}
            </ul>
          </div>
        </div>
      </section>
      {collapse ? (
        <div className="shelf-ghost" aria-hidden="true">
          <div className={`chapter-copy ${WORLD_FONTS[last.slug] ?? ''}`.trim()} data-world={worldOf(last.slug)}>
            <p className="chapter-title" data-long={lastTitle.length > 24 ? 'true' : 'false'}>
              {lastTitle}
            </p>
            <p
              className="chapter-line"
              style={{ '--line-em': lineEm(last.chapter.line[locale], last.slug).toFixed(2) } as React.CSSProperties}
            >
              {inline(last.chapter.line[locale])}
            </p>
            <p className="chapter-role">{natureAndRole(last, locale)}</p>
            <p className="chapter-figure">
              <b>{last.chapter.figure}</b>
              <span>{last.chapter.fact[locale]}</span>
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}

/** An element's offset from an ancestor, through the offset parents between them. */
function offsetFrom(el: HTMLElement, ancestor: HTMLElement): { x: number; y: number } {
  let x = 0;
  let y = 0;
  for (let node: HTMLElement | null = el; node && node !== ancestor; node = node.offsetParent as HTMLElement | null) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y };
}

function ShelfCard({ project, locale, index }: { project: Project; locale: Locale; index: number }) {
  const [replay, setReplay] = useState(0);
  const title = projectTitle(project, locale);
  return (
    <li className="shelf-item" style={{ '--i': index + 1 } as React.CSSProperties}>
      <Link
        href={path(locale, 'work', project.slug)}
        className={`shelf-card ${WORLD_FONTS[project.slug] ?? ''}`.trim()}
        data-world={worldOf(project.slug)}
        onPointerEnter={(event) => {
          // Pointing at the card plays its stage again. The stage is remounted
          // rather than told to replay, because it is inert to the pointer
          // here and plays again whenever it is first seen.
          if (event.pointerType === 'mouse') setReplay((n) => n + 1);
        }}
      >
        <ShelfStage project={project} locale={locale} replay={replay} />
        <h3 className="shelf-name" data-long={title.length > 24 ? 'true' : 'false'}>
          {title}
        </h3>
        <span className="shelf-role">{natureAndRole(project, locale)}</span>
        <span className="shelf-figure">
          <b>{project.chapter.figure}</b>
          <span data-truncate title={project.chapter.fact[locale]}>
            {project.chapter.fact[locale]}
          </span>
        </span>
        <span className="shelf-more">
          <span className="shelf-more-in">
            <span className="shelf-line">{inline(project.chapter.line[locale])}</span>
            <span className="shelf-go">
              {UI.readCase[locale]}
              <span aria-hidden="true"> →</span>
            </span>
          </span>
        </span>
      </Link>
    </li>
  );
}

/** A project's stage as a card's thumbnail: its natural width scaled to the card's. */
function ShelfStage({ project, locale, replay }: { project: Project; locale: Locale; replay: number }) {
  const slot = useRef<HTMLSpanElement>(null);
  const stage = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const slotEl = slot.current;
    const stageEl = stage.current;
    if (!slotEl || !stageEl) return;
    const place = () => {
      stageEl.style.zoom = '';
      const natural = stageEl.offsetWidth;
      if (natural) stageEl.style.zoom = (slotEl.clientWidth / natural).toFixed(4);
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(slotEl);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={slot} className="shelf-stage" aria-hidden="true">
      <span ref={stage} className="shelf-stage-fit" key={replay}>
        <ChapterStage project={project} locale={locale} operable={false} />
      </span>
    </span>
  );
}

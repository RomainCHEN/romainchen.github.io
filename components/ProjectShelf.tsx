'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ChapterStage } from './ChapterStage';
import { PROJECTS } from '@/content/projects';
import { UI, path } from '@/content/site';
import { inline } from '@/lib/inline';
import { WORLD_FONTS } from '@/lib/fonts';
import { projectTitle } from '@/lib/locale';
import { listingLine, natureAndRole } from '@/lib/project-meta';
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
 * the chapter before it: as the shelf comes up, that chapter's copy lets go,
 * the fifth card fades in, and the other four slide out from behind it. CSS
 * drives all of it from the shelf page's view timeline (see "Pages" in
 * worlds.css); nothing here measures anything for it.
 */
export function ProjectShelf({ locale }: { locale: Locale }) {
  return (
    <section className="shelf" aria-labelledby="shelf-title">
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
  );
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
          <span>{project.chapter.fact[locale]}</span>
        </span>
        <span className="shelf-more">
          <span className="shelf-more-in">
            <span className="shelf-line">{inline(listingLine(project, locale))}</span>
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
    // Each replay mounts a new stage, and the new one has to be scaled too.
  }, [replay]);

  return (
    <span ref={slot} className="shelf-stage" aria-hidden="true">
      <span ref={stage} className="shelf-stage-fit" key={replay}>
        <ChapterStage project={project} locale={locale} operable={false} />
      </span>
    </span>
  );
}

import Link from 'next/link';
import { StageFit } from './StageFit';
import { StageZoom } from './ChapterStage';
import { inline } from '@/lib/inline';
import { WORLD_FONTS } from '@/lib/fonts';
import { worldOf } from '@/lib/worlds';
import { projectTitle } from '@/lib/locale';
import { listingLine, natureAndRole } from '@/lib/project-meta';
import { UI, path } from '@/content/site';
import type { Locale, Project } from '@/content/types';

/**
 * How wide a chapter's line is, in em, estimated from its characters so that
 * CSS can set it to fit two lines before any font has loaded. A Han character
 * or full-width mark is one em; Latin is an average for the world's display
 * face, narrower in Spokely's. Calibrated against the rendered lines, and it
 * errs wide, so a line it overestimates sets a little smaller than it could.
 */
export function lineEm(text: string, slug: string): number {
  const latin = slug === 'spokely' ? 0.36 : 0.48;
  let em = 0;
  for (const ch of text) em += /[　-〿一-鿿＀-￯]/.test(ch) ? 1 : latin;
  return em;
}

/**
 * One project's chapter on the home page: its world, its name in its own
 * face, the one sentence that says where the person decides, the figure that
 * backs it, the way in, and its stage.
 *
 * The chapter declares its world on itself, so the project's tokens and faces
 * apply inside it and nowhere else. Its ground fills the whole chapter and
 * meets the next one's at a hard edge (see .chapter in worlds.css).
 * Its copy enters with the shared grammar: each line rises a few pixels out
 * of a fade as the chapter scrolls in, driven by the scroll position where
 * the browser can, so scrolling back reverses it.
 *
 * On a narrow screen, and under reduced motion, the copy comes first and the
 * stage follows at full width; nothing is left out.
 */
export function Chapter({
  project,
  locale,
  stage,
  /** Heading level: h2 on the home page, where chapters are its sections. */
  as: Heading = 'h2',
}: {
  project: Project;
  locale: Locale;
  stage: React.ReactNode;
  as?: 'h2' | 'h3';
}) {
  const href = path(locale, 'work', project.slug);
  const id = `chapter-${project.slug}`;
  const title = projectTitle(project, locale);
  const line = listingLine(project, locale);
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-world={worldOf(project.slug)}
      data-chapter
      className={`chapter ${WORLD_FONTS[project.slug] ?? ''}`.trim()}
    >
      <div className="canvas">
        <div className="chapter-grid">
          <div className="chapter-copy" data-enter>
            <Heading
              id={`${id}-title`}
              className="chapter-title"
              data-long={title.length > 24 ? 'true' : 'false'}
            >
              {title}
            </Heading>
            <p
              className="chapter-line"
              style={{ '--line-em': lineEm(line, project.slug).toFixed(2) } as React.CSSProperties}
            >
              {inline(line)}
            </p>
            <p className="chapter-role">{natureAndRole(project, locale)}</p>
            <p className="chapter-figure">
              <b>{project.chapter.figure}</b>
              <span>{project.chapter.fact[locale]}</span>
            </p>
            <Link href={href} className="chapter-link">
              {UI.readCase[locale]}
              <span className="sr-only">: {title}</span>
            </Link>
          </div>
          <StageZoom>
            <StageFit>{stage}</StageFit>
          </StageZoom>
        </div>
      </div>
    </section>
  );
}

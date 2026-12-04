import Link from 'next/link';
import { inline } from '@/lib/inline';
import { WORLD_FONTS } from '@/lib/fonts';
import { worldOf } from '@/lib/worlds';
import { UI, path } from '@/content/site';
import type { Locale, Project } from '@/content/types';

/**
 * One project's chapter on the home page: its world, its name in its own
 * face, one sentence, one fact, the way in, and its stage.
 *
 * The chapter declares its world on itself, so the project's tokens and faces
 * apply inside it and nowhere else. Its ground meets the one before it in a
 * band at its head (see .chapter::before in worlds.css), so the page's ground
 * changes as the reader scrolls between chapters, and back as they scroll up.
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
  previous,
  last = false,
  /** Heading level: h2 on the home page, where chapters are its sections. */
  as: Heading = 'h2',
}: {
  project: Project;
  locale: Locale;
  stage: React.ReactNode;
  /** The chapter before this one, whose ground this one's crossing starts from; paper if none. */
  previous?: Project;
  /** The last chapter crosses back to paper at its foot. */
  last?: boolean;
  as?: 'h2' | 'h3';
}) {
  const href = path(locale, 'work', project.slug);
  const id = `chapter-${project.slug}`;
  const from = previous ? `var(--g-${worldOf(previous.slug)})` : 'var(--ground)';
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-world={worldOf(project.slug)}
      data-chapter
      data-last={last ? 'true' : undefined}
      className={`chapter ${WORLD_FONTS[project.slug] ?? ''}`.trim()}
      style={{ '--w-prev': from } as React.CSSProperties}
    >
      <div className="canvas">
        <div className="chapter-grid">
          <div className="chapter-copy" data-enter>
            <Heading
              id={`${id}-title`}
              className="chapter-title"
              data-long={project.title.length > 24 ? 'true' : 'false'}
            >
              {project.title}
            </Heading>
            <p className="chapter-line">{inline(project.blurb[locale])}</p>
            <p className="chapter-fact">
              <b>{project.chapter.figure}</b> {project.chapter.fact[locale]}
            </p>
            <Link href={href} className="chapter-link">
              {UI.readCase[locale]}
              <span className="sr-only">: {project.title}</span>
            </Link>
          </div>
          <div className="chapter-stage">{stage}</div>
        </div>
      </div>
    </section>
  );
}

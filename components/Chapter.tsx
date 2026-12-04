import Link from 'next/link';
import { StageFit } from './StageFit';
import { inline } from '@/lib/inline';
import { WORLD_FONTS } from '@/lib/fonts';
import { worldOf } from '@/lib/worlds';
import { projectTitle } from '@/lib/locale';
import { natureAndRole } from '@/lib/project-meta';
import { UI, path } from '@/content/site';
import type { Locale, Project } from '@/content/types';

/**
 * One project's chapter on the home page: its world, its name in its own
 * face, one sentence, one fact, the way in, and its stage.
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
            <p className="chapter-line">{inline(project.blurb[locale])}</p>
            <p className="mt-6 font-[family-name:var(--w-ui)] text-[17px] leading-normal text-[var(--w-ink-soft)]">
              {natureAndRole(project, locale)}
            </p>
            <p className="chapter-fact">
              <b>{project.chapter.figure}</b> {project.chapter.fact[locale]}
            </p>
            <Link href={href} className="chapter-link">
              {UI.readCase[locale]}
              <span className="sr-only">: {title}</span>
            </Link>
          </div>
          <StageFit>{stage}</StageFit>
        </div>
      </div>
    </section>
  );
}

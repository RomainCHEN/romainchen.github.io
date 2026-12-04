import Link from 'next/link';
import { PROJECTS } from '@/content/projects';
import { path } from '@/content/site';
import { natureAndRole } from '@/lib/project-meta';
import type { Locale, Project } from '@/content/types';
import { projectTitle } from '@/lib/locale';

/** The first year in the project's period, as written. */
function year(project: Project): string {
  return project.period.en.match(/\d{4}/)?.[0] ?? '';
}

/**
 * The index of work: year and name, one project a row. A plain list, so it
 * reads as one at every width: on a wide screen the year hangs in a column of
 * its own, on a narrow one it sits above the name.
 */
export function WorkIndex({ locale, headingId }: { locale: Locale; headingId: string }) {
  return (
    <ol aria-labelledby={headingId} className="border-t border-rule">
      {PROJECTS.map((project) => (
        <li key={project.slug} className="border-b border-rule">
          <Link
            href={path(locale, 'work', project.slug)}
            className="group grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[5rem_minmax(0,1fr)] sm:items-baseline"
          >
            <span className="font-mono text-data text-muted tnum">{year(project)}</span>
            <span className="font-display text-lg text-ink">
              <span className="link-draw">{projectTitle(project, locale)}</span>
              <span className="mt-1 block font-sans text-[17px] leading-normal text-ink-soft">
                {natureAndRole(project, locale)}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

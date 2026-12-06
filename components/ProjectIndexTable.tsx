import Link from 'next/link';
import { PROJECTS } from '@/content/projects';
import { UI, path } from '@/content/site';
import { inline } from '@/lib/inline';
import { WORLD_FONTS } from '@/lib/fonts';
import { worldOf } from '@/lib/worlds';
import type { Evidence, Locale } from '@/content/types';
import { projectTitle } from '@/lib/locale';
import './project-index.css';

/**
 * One row per project, for the reader who wants to compare the five before
 * reading any one of them. Every cell is already on the case study: the role
 * and period from its head, one figure from its chapter, and an evidence
 * state from its ledger.
 *
 * The state is the furthest stage the project's own evidence section has
 * completed, not a new judgement:
 *   PaperCraft         the live authoring workspace (shipped item)
 *   Grounded Trans.    corpus screening and recall probes (piloted item)
 *   Spokely            the hosted studio (shipped item)
 *   Transcreation      the coding manual and its stress test (instrumented
 *                      item); full coding has not produced data yet
 *   IELTS Coach        the skill and demo are built; the project carries no
 *                      evidence section and no evaluation data
 */
const STATUS: Record<string, Evidence> = {
  papercraft: 'shipped',
  'grounded-transcreation': 'piloted',
  spokely: 'shipped',
  transcreation: 'instrumented',
  'ielts-coach': 'instrumented',
};

const HEAD = {
  project: { en: 'Project', zh: '项目' },
  figure: { en: 'One figure', zh: '一个数字' },
} as const;

/**
 * A figure's two numbers read as one: the spaces around the slash are narrow
 * no-break spaces (U+202F), so "360 / 373" is a single quantity rather than
 * three words set apart by the monospace figure's wide space.
 */
function figure(text: string): string {
  return text.replace(/ \/ /g, ' / ');
}

export function ProjectIndexTable({ locale }: { locale: Locale }) {
  return (
    <section className="canvas project-index-section">
      <table className="project-index">
        <caption className="sr-only">{UI.facts[locale]}</caption>
        <thead>
          <tr>
            <th scope="col">{HEAD.project[locale]}</th>
            <th scope="col">{UI.role[locale]}</th>
            <th scope="col">{UI.evidence[locale]}</th>
            <th scope="col">{UI.period[locale]}</th>
            <th scope="col">{HEAD.figure[locale]}</th>
          </tr>
        </thead>
        <tbody>
          {PROJECTS.map((project, i) => {
            const state = STATUS[project.slug];
            if (!state) throw new Error(`No index status for project "${project.slug}"`);
            const title = projectTitle(project, locale);
            return (
              <tr
                key={project.slug}
                data-world={worldOf(project.slug)}
                className={WORLD_FONTS[project.slug] ?? ''}
              >
                <td data-label={HEAD.project[locale]}>
                  <Link href={path(locale, 'work', project.slug)}>
                    {/* The project's own ground as a swatch, with its place in the
                        list on it; the title is set in the project's display face. */}
                    <span className="pi-no" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="pi-main">
                      <span className="pi-title">
                        {title}
                        <span className="sr-only">: {UI.readCase[locale]}</span>
                      </span>
                      <span className="pi-line">{inline(project.chapter.line[locale])}</span>
                    </span>
                  </Link>
                </td>
                <td data-label={UI.role[locale]}>{project.role[locale]}</td>
                <td data-label={UI.evidence[locale]}>
                  <span className="pi-state" data-state={state}>
                    {UI.evidenceStates[state][locale]}
                  </span>
                </td>
                <td data-label={UI.period[locale]} className="pi-period">
                  {project.period[locale]}
                </td>
                <td data-label={HEAD.figure[locale]} className="pi-figure tnum">
                  {figure(project.chapter.figure)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

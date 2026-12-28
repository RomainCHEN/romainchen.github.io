import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS } from '@/content/projects';
import { UI, path } from '@/content/site';
import { inline } from '@/lib/inline';
import { WORLD_FONTS } from '@/lib/fonts';
import { worldOf } from '@/lib/worlds';
import type { Evidence, Locale } from '@/content/types';
import { projectTitle } from '@/lib/locale';
import { listingLine } from '@/lib/project-meta';
import './project-index.css';

/**
 * One row per project, for the reader who wants to compare the five before
 * reading any one of them. Every cell is already on the case study: the role
 * and period from its head, one figure from its chapter, and an evidence
 * state from its ledger. The thumbnail is the project's own cover, so the
 * index is visual before a case is opened.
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
      <ol className="work-list">
        {PROJECTS.map((project, i) => {
          const state = STATUS[project.slug];
          if (!state) throw new Error(`No index status for project "${project.slug}"`);
          const title = projectTitle(project, locale);
          const thumb = project.hero?.thumb ?? project.hero;
          return (
            <li
              key={project.slug}
              className={`work-list-item ${WORLD_FONTS[project.slug] ?? ''}`.trim()}
              data-world={worldOf(project.slug)}
            >
              <Link href={path(locale, 'work', project.slug)} className="work-list-link">
                <span className="wl-no" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {thumb ? (
                  <span className="wl-thumb" aria-hidden="true">
                    <Image
                      src={thumb.src}
                      alt=""
                      width={thumb.w ?? 1248}
                      height={thumb.h ?? 936}
                      sizes="(min-width: 900px) 150px, 72px"
                    />
                  </span>
                ) : null}
                <span className="wl-main">
                  <span className="wl-title">
                    {title}
                    <span className="sr-only">: {UI.readCase[locale]}</span>
                  </span>
                  <span className="wl-line">{inline(listingLine(project, locale))}</span>
                </span>
                <span className="wl-meta">
                  <span>{project.role[locale]}</span>
                  <span className="wl-when">{project.period[locale]}</span>
                </span>
                <span className="wl-state">
                  <span className="pi-state" data-state={state}>
                    {UI.evidenceStates[state][locale]}
                  </span>
                </span>
                <span className="wl-figure tnum">{figure(project.chapter.figure)}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

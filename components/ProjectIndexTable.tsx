import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS } from '@/content/projects';
import { UI, path } from '@/content/site';
import { inline } from '@/lib/inline';
import { WORLD_FONTS } from '@/lib/fonts';
import { worldOf } from '@/lib/worlds';
import type { Evidence, L, Locale } from '@/content/types';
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

/** The two filter groups: research and papers, or shipped open-source tools. */
const KIND: Record<string, 'research' | 'tool'> = {
  papercraft: 'research',
  'grounded-transcreation': 'research',
  spokely: 'tool',
  transcreation: 'research',
  'ielts-coach': 'tool',
};

/**
 * Every row's period in one format per language, taken from the periods the
 * projects report: `Mon YYYY – Mon YYYY` / `Mon YYYY – present` in English,
 * `YYYY.MM – YYYY.MM` / `YYYY.MM – 至今` in Chinese.
 */
const PERIOD: Record<string, L> = {
  papercraft: { en: 'May 2026 – Nov 2026', zh: '2026.05 – 2026.11' },
  'grounded-transcreation': { en: 'Oct 2026 – Apr 2027', zh: '2026.10 – 2027.04' },
  spokely: { en: 'Nov 2026 – Dec 2026', zh: '2026.11 – 2026.12' },
  transcreation: { en: 'Oct 2025 – present', zh: '2025.10 – 至今' },
  'ielts-coach': { en: 'Jul 2026 – Sep 2026', zh: '2026.07 – 2026.09' },
};

const FILTER = {
  label: { en: 'Filter projects', zh: '筛选项目' },
  all: { en: 'All 5', zh: '全部 5' },
  research: { en: 'Research 3', zh: '研究与论文 3' },
  tool: { en: 'Shipped tools 2', zh: '开源系统 2' },
} satisfies Record<string, L>;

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
      <fieldset className="work-filter">
        <legend className="sr-only">{FILTER.label[locale]}</legend>
        {(['all', 'research', 'tool'] as const).map((kind) => (
          <label key={kind} className="work-filter-option">
            <input
              type="radio"
              name="work-kind"
              id={`work-kind-${kind}`}
              value={kind}
              defaultChecked={kind === 'all'}
              className="work-filter-input"
            />
            <span>{FILTER[kind][locale]}</span>
          </label>
        ))}
      </fieldset>
      <ol className="work-list">
        {PROJECTS.map((project, i) => {
          const state = STATUS[project.slug];
          if (!state) throw new Error(`No index status for project "${project.slug}"`);
          const kind = KIND[project.slug];
          if (!kind) throw new Error(`No index kind for project "${project.slug}"`);
          const period = PERIOD[project.slug];
          if (!period) throw new Error(`No index period for project "${project.slug}"`);
          const title = projectTitle(project, locale);
          const thumb = project.hero?.thumb ?? project.hero;
          return (
            <li
              key={project.slug}
              className={`work-list-item ${WORLD_FONTS[project.slug] ?? ''}`.trim()}
              data-world={worldOf(project.slug)}
              data-kind={kind}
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
                  <span className="wl-when">{period[locale]}</span>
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
